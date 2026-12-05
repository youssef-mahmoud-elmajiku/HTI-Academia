<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\GraduationProject;
use App\Models\ProjectTask;
use App\Models\ProjectDeliverable;
use App\Models\ProjectMessage;

class ProjectsController extends Controller
{
    public function index(Request $request)
    {
        $query = GraduationProject::with(['tasks', 'deliverables'])->latest();

        if ($request->has('department') && $request->department !== 'all') {
            $query->where('department_name', 'like', '%' . $request->department . '%');
        }

        if ($request->has('search') && !empty($request->search)) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('supervisor_name', 'like', "%{$search}%")
                  ->orWhere('abstract', 'like', "%{$search}%")
                  ->orWhere('project_code', 'like', "%{$search}%");
            });
        }

        $projects = $query->get();

        return response()->json([
            'success' => true,
            'count' => $projects->count(),
            'projects' => $projects,
        ]);
    }

    public function show($id)
    {
        $project = GraduationProject::with(['tasks', 'deliverables', 'messages'])->find($id);

        if (!$project) {
            $project = GraduationProject::with(['tasks', 'deliverables', 'messages'])
                ->where('project_code', $id)
                ->first();
        }

        if (!$project) {
            return response()->json(['success' => false, 'message' => 'المشروع غير موجود'], 404);
        }

        return response()->json([
            'success' => true,
            'project' => $project,
        ]);
    }

    public function storeProposal(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'department_name' => 'required|string',
            'supervisor_name' => 'required|string',
            'team_name' => 'nullable|string',
            'leader_name' => 'required|string',
            'abstract' => 'nullable|string',
            'problem_statement' => 'nullable|string',
            'tags' => 'nullable|array',
        ]);

        $projectCode = 'GP-0' . rand(50, 99);

        $project = GraduationProject::create([
            'project_code' => $projectCode,
            'title' => $validated['title'],
            'department_name' => $validated['department_name'],
            'supervisor_name' => $validated['supervisor_name'],
            'team_name' => $validated['team_name'] ?? 'فريق المبتكرين',
            'leader_name' => $validated['leader_name'],
            'academic_year' => '2026 - 2027',
            'status' => 'تم التقديم (بانتظار موافقة المشرف)',
            'progress' => 10,
            'abstract' => $validated['abstract'] ?? null,
            'problem_statement' => $validated['problem_statement'] ?? null,
            'tags' => $validated['tags'] ?? ['ابتكار تطبيقي', '2026-2027'],
        ]);

        return response()->json([
            'success' => true,
            'message' => 'تم تسجيل مقترح المشروع بنجاح وإرساله للمشرف الأكاديمي!',
            'project' => $project,
        ], 201);
    }

    public function storeTask(Request $request, $id)
    {
        $validated = $request->validate([
            'title' => 'required|string',
            'column' => 'nullable|string|in:todo,in_progress,done',
            'assigned_to' => 'nullable|string',
            'due_date' => 'nullable|string',
            'priority' => 'nullable|string',
        ]);

        $task = ProjectTask::create([
            'project_id' => $id,
            'title' => $validated['title'],
            'column' => $validated['column'] ?? 'todo',
            'assigned_to' => $validated['assigned_to'] ?? 'عضو بالفريق',
            'due_date' => $validated['due_date'] ?? '25 أكتوبر',
            'priority' => $validated['priority'] ?? 'متوسطة',
        ]);

        return response()->json([
            'success' => true,
            'message' => 'تمت إضافة المهمة بنجاح',
            'task' => $task,
        ]);
    }

    public function updateTask(Request $request, $id, $taskId)
    {
        $task = ProjectTask::where('project_id', $id)->find($taskId);

        if (!$task) {
            return response()->json(['success' => false, 'message' => 'المهمة غير موجودة'], 404);
        }

        $task->update($request->only(['title', 'column', 'assigned_to', 'due_date', 'priority']));

        return response()->json([
            'success' => true,
            'message' => 'تم تحديث المهمة بنجاح',
            'task' => $task,
        ]);
    }

    public function sendMessage(Request $request, $id)
    {
        $validated = $request->validate([
            'sender_name' => 'required|string',
            'sender_role' => 'nullable|string',
            'message' => 'required|string',
            'is_supervisor' => 'nullable|boolean',
        ]);

        $msg = ProjectMessage::create([
            'project_id' => $id,
            'sender_name' => $validated['sender_name'],
            'sender_role' => $validated['sender_role'] ?? 'طالب',
            'message' => $validated['message'],
            'is_supervisor' => $validated['is_supervisor'] ?? false,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'تم إرسال الرسالة بنجاح',
            'chat_message' => $msg,
        ]);
    }
}

