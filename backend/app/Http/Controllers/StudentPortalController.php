<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Student;
use App\Models\Grade;
use App\Models\Schedule;
use App\Models\StudentFee;
use App\Models\DocumentRequest;

class StudentPortalController extends Controller
{
    /**
     * Resolve the current authenticated student
     */
    private function resolveStudent(Request $request)
    {
        $user = $request->user();
        if (!$user) {
            return null;
        }

        if ($user->role === 'student' && $user->student) {
            return $user->student;
        }

        // Fallback for demo: return first student if admin or staff viewing
        return Student::first();
    }

    /**
     * Student Dashboard Summary
     */
    public function getDashboard(Request $request)
    {
        $student = $this->resolveStudent($request);

        if (!$student) {
            return response()->json([
                'success' => false,
                'message' => 'لم يتم العثور على سجل الطالب المرتبط بهذا الحساب.',
            ], 404);
        }

        $student->load('department');

        // Recent grades
        $recentGrades = Grade::where('student_id', $student->id)
            ->latest()
            ->take(4)
            ->get();

        // Weekly schedule
        $schedule = Schedule::where('department_id', $student->department_id)
            ->where('academic_year', $student->academic_year)
            ->get();

        // Fees summary
        $fees = StudentFee::where('student_id', $student->id)->get();
        $totalFees = $fees->sum('total_amount');
        $paidFees = $fees->sum('paid_amount');
        $remainingFees = $fees->sum('remaining_amount');

        // Document requests
        $documentRequests = DocumentRequest::where('student_id', $student->id)
            ->latest()
            ->take(5)
            ->get();

        return response()->json([
            'success' => true,
            'student' => $student,
            'metrics' => [
                'gpa' => (float) $student->gpa,
                'total_credit_hours' => $student->total_credit_hours,
                'academic_year' => $student->academic_year,
                'academic_phase' => $student->academic_phase,
                'status' => $student->status,
                'fees_paid_percent' => $totalFees > 0 ? round(($paidFees / $totalFees) * 100) : 100,
                'total_fees' => $totalFees,
                'paid_fees' => $paidFees,
                'remaining_fees' => $remainingFees,
            ],
            'recent_grades' => $recentGrades,
            'weekly_schedule' => $schedule,
            'document_requests' => $documentRequests,
        ]);
    }

    /**
     * Complete Academic Transcript & Grades
     */
    public function getGrades(Request $request)
    {
        $student = $this->resolveStudent($request);

        if (!$student) {
            return response()->json(['success' => false, 'message' => 'سجل الطالب غير موجود'], 404);
        }

        $grades = Grade::where('student_id', $student->id)
            ->orderBy('academic_year', 'desc')
            ->orderBy('semester', 'desc')
            ->get();

        // Group by semester
        $grouped = $grades->groupBy(function ($item) {
            return $item->academic_year . ' - ' . $item->semester;
        });

        return response()->json([
            'success' => true,
            'student_name' => $student->full_name,
            'student_code' => $student->student_code,
            'department' => $student->department->name ?? '',
            'gpa' => (float) $student->gpa,
            'total_credit_hours' => $student->total_credit_hours,
            'grades' => $grades,
            'grouped_by_semester' => $grouped,
        ]);
    }

    /**
     * Weekly Timetable
     */
    public function getSchedule(Request $request)
    {
        $student = $this->resolveStudent($request);

        if (!$student) {
            return response()->json(['success' => false, 'message' => 'سجل الطالب غير موجود'], 404);
        }

        $schedules = Schedule::where('department_id', $student->department_id)
            ->where('academic_year', $student->academic_year)
            ->get();

        return response()->json([
            'success' => true,
            'department' => $student->department->name ?? '',
            'academic_year' => $student->academic_year,
            'schedules' => $schedules,
        ]);
    }

    /**
     * Financial & Tuition Fees
     */
    public function getFees(Request $request)
    {
        $student = $this->resolveStudent($request);

        if (!$student) {
            return response()->json(['success' => false, 'message' => 'سجل الطالب غير موجود'], 404);
        }

        $fees = StudentFee::where('student_id', $student->id)
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'total_amount' => $fees->sum('total_amount'),
            'paid_amount' => $fees->sum('paid_amount'),
            'remaining_amount' => $fees->sum('remaining_amount'),
            'fees' => $fees,
        ]);
    }

    /**
     * Document Requests (Proof of enrollment, military deferment, etc.)
     */
    public function getDocumentRequests(Request $request)
    {
        $student = $this->resolveStudent($request);

        if (!$student) {
            return response()->json(['success' => false, 'message' => 'سجل الطالب غير موجود'], 404);
        }

        $requests = DocumentRequest::where('student_id', $student->id)
            ->latest()
            ->get();

        return response()->json([
            'success' => true,
            'requests' => $requests,
        ]);
    }

    /**
     * Submit a new Document Request
     */
    public function requestDocument(Request $request)
    {
        $student = $this->resolveStudent($request);

        if (!$student) {
            return response()->json(['success' => false, 'message' => 'سجل الطالب غير موجود'], 404);
        }

        $validated = $request->validate([
            'request_type' => 'required|string',
            'notes' => 'nullable|string',
        ]);

        $doc = DocumentRequest::create([
            'student_id' => $student->id,
            'request_type' => $validated['request_type'],
            'notes' => $validated['notes'] ?? '',
            'status' => 'قيد المراجعة',
        ]);

        return response()->json([
            'success' => true,
            'message' => 'تم تقديم طلبك بنجاح وسيتولى قسم شؤون الطلاب مراجعته وإخطارك بموعد الاستلام.',
            'data' => $doc,
        ], 201);
    }
}

