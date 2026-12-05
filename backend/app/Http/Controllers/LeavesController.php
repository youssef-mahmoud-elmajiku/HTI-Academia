<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\LeaveRequest;
use App\Models\EmployeeProfile;
use App\Models\StaffAttendance;
use Carbon\Carbon;

class LeavesController extends Controller
{
    public function index(Request $request)
    {
        $query = LeaveRequest::with('employee');

        if ($request->has('status') && $request->status !== 'all') {
            $query->where('status', $request->status);
        }

        if ($request->has('type') && $request->type !== 'all') {
            $query->where('type', $request->type);
        }

        if ($request->has('department') && $request->department !== 'all') {
            $query->where('department_name', $request->department);
        }

        $requests = $query->orderBy('id', 'desc')->get();

        return response()->json([
            'success' => true,
            'count' => $requests->count(),
            'leaves' => $requests
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'employee_code' => 'required|string',
            'type' => 'required|string',
            'start_date' => 'required|date',
            'end_date' => 'required|date',
            'days_count' => 'nullable|integer',
            'hours_count' => 'nullable|numeric',
            'reason' => 'required|string',
            'substitute_employee' => 'nullable|string',
        ]);

        $employee = EmployeeProfile::where('employee_code', $validated['employee_code'])->first();
        if (!$employee) {
            $employee = EmployeeProfile::first();
        }

        $startDate = Carbon::parse($validated['start_date']);
        $endDate = Carbon::parse($validated['end_date']);
        $daysCount = $validated['days_count'] ?? max(1, $endDate->diffInDays($startDate) + 1);
        $hoursCount = $validated['hours_count'] ?? null;

        // Check balances
        if ($validated['type'] === 'إجازة اعتيادية' && $employee->annual_leave_balance < $daysCount) {
            return response()->json([
                'success' => false,
                'message' => "رصيد الإجازات الاعتيادية المتبقي ({$employee->annual_leave_balance} يوم) لا يكفي لطلب {$daysCount} أيام."
            ], 422);
        }

        if ($validated['type'] === 'إجازة عارضة' && $employee->casual_leave_balance < $daysCount) {
            return response()->json([
                'success' => false,
                'message' => "رصيد الإجازات العارضة المتبقي ({$employee->casual_leave_balance} يوم) لا يكفي لطلب {$daysCount} أيام."
            ], 422);
        }

        if ($validated['type'] === 'إذن خروج ساعي' && $employee->hourly_permissions_balance < 1) {
            return response()->json([
                'success' => false,
                'message' => "لقد استنفذت الحد الأقصى للأذونات الساعية المسموحة هذا الشهر (4 أذونات)."
            ], 422);
        }

        $requestNo = 'LR-' . date('Y') . '-' . str_pad(LeaveRequest::count() + 1, 4, '0', STR_PAD_LEFT);

        $leave = LeaveRequest::create([
            'request_no' => $requestNo,
            'employee_id' => $employee->id,
            'employee_code' => $employee->employee_code,
            'employee_name' => $employee->full_name,
            'department_name' => $employee->department_name,
            'type' => $validated['type'],
            'start_date' => $validated['start_date'],
            'end_date' => $validated['end_date'],
            'days_count' => $daysCount,
            'hours_count' => $hoursCount,
            'reason' => $validated['reason'],
            'substitute_employee' => $validated['substitute_employee'] ?? 'تم التنسيق مع رئيس القسم',
            'status' => 'معلق',
        ]);

        return response()->json([
            'success' => true,
            'message' => 'تم تقديم طلب الإجازة بنجاح، وهو قيد مراجعة الموارد البشرية والعمادة.',
            'leave' => $leave
        ], 201);
    }

    public function updateStatus(Request $request, $id)
    {
        $user = $request->user();
        if (!$user || ($user->role !== 'admin' && !str_contains($user->email, 'hr') && !str_contains($user->email, 'dean'))) {
            return response()->json([
                'success' => false,
                'message' => 'غير مصرح: اعتماد أو رفض الإجازات محصور بإدارة الموارد البشرية (HR) وعمادة المعهد فقط (403 Forbidden).'
            ], 403);
        }

        $validated = $request->validate([
            'status' => 'required|in:موافق عليه,مرفوض,ملغي',
            'reviewer_notes' => 'nullable|string',
            'reviewed_by' => 'nullable|string',
        ]);

        $leave = LeaveRequest::with('employee')->findOrFail($id);
        $employee = $leave->employee;

        $previousStatus = $leave->status;
        $newStatus = $validated['status'];

        $leave->update([
            'status' => $newStatus,
            'reviewed_by' => $validated['reviewed_by'] ?? 'أ.د. حسام الشيمي (عميد المعهد)',
            'reviewer_notes' => $validated['reviewer_notes'] ?? ($newStatus === 'موافق عليه' ? 'معتمد وفقاً للوائح ونصاب القسم' : 'مرفوض لتعارض مع مواعيد الامتحانات والمحاضرات'),
            'action_date' => Carbon::now(),
        ]);

        // If approved and was previously pending, deduct from leave balance
        if ($newStatus === 'موافق عليه' && $previousStatus !== 'موافق عليه' && $employee) {
            if ($leave->type === 'إجازة اعتيادية') {
                $employee->decrement('annual_leave_balance', $leave->days_count);
            } elseif ($leave->type === 'إجازة عارضة') {
                $employee->decrement('casual_leave_balance', $leave->days_count);
            } elseif ($leave->type === 'إذن خروج ساعي') {
                $employee->decrement('hourly_permissions_balance', 1);
            }

            // If the leave starts today, update today's staff attendance record
            $today = Carbon::today()->format('Y-m-d');
            if ($leave->start_date <= $today && $leave->end_date >= $today) {
                StaffAttendance::updateOrCreate(
                    [
                        'employee_id' => $employee->id,
                        'date' => $today
                    ],
                    [
                        'employee_code' => $employee->employee_code,
                        'employee_name' => $employee->full_name,
                        'department_name' => $employee->department_name,
                        'status' => $leave->type === 'إذن خروج ساعي' ? 'إذن ساعي' : ($leave->type === 'مأمورية عمل رسمية' ? 'مأمورية عمل' : 'إجازة رسمية'),
                        'notes' => 'طلب إجازة معتمد برقم (' . $leave->request_no . '): ' . $leave->reason,
                    ]
                );
            }
        }

        return response()->json([
            'success' => true,
            'message' => 'تم تحديث حالة طلب الإجازة إلى: ' . $newStatus,
            'leave' => $leave->fresh()
        ]);
    }

    public function getEmployees(Request $request)
    {
        $employees = EmployeeProfile::where('is_active', true)
            ->withCount(['leaveRequests', 'attendances'])
            ->get();

        return response()->json([
            'success' => true,
            'count' => $employees->count(),
            'employees' => $employees
        ]);
    }
}
