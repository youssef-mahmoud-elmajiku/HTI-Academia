<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\PublicController;
use App\Http\Controllers\StudentPortalController;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\ProjectsController;
use App\Http\Controllers\LibraryController;
use App\Http\Controllers\VerificationController;
use App\Http\Controllers\FinanceController;
use App\Http\Controllers\LabController;
use App\Http\Controllers\AttendanceController;
use App\Http\Controllers\LeavesController;

/*
|--------------------------------------------------------------------------
| Public Routes (Institute Website, Departments, Admissions, News)
|--------------------------------------------------------------------------
*/
Route::prefix('v1')->group(function () {
    // Institute General Information & Live Stats
    Route::get('/institute-info', [PublicController::class, 'getInstituteInfo']);
    
    // Departments
    Route::get('/departments', [PublicController::class, 'getDepartments']);
    Route::get('/departments/{slug}', [PublicController::class, 'getDepartment']);
    
    // Courses (Academic & Training Unit)
    Route::get('/courses', [PublicController::class, 'getCourses']);
    
    // News & Announcements
    Route::get('/news', [PublicController::class, 'getNews']);
    Route::get('/news/{slug}', [PublicController::class, 'getNewsItem']);
    
    // Careers / Job Openings
    Route::get('/careers', [PublicController::class, 'getCareers']);
    
    // Online Admission & Eligibility (Rate-limited against spamming)
    Route::post('/admission/check-eligibility', [PublicController::class, 'checkEligibility'])->middleware('throttle:30,1');
    Route::post('/admission/apply', [PublicController::class, 'submitAdmission'])->middleware('throttle:10,1');
    
    // Contact & Inquiries (Rate-limited against mail flooding)
    Route::post('/contact', [PublicController::class, 'submitContact'])->middleware('throttle:10,1');

    // Authentication (Rate-limited against brute-force attacks)
    Route::post('/auth/login', [AuthController::class, 'login'])->middleware('throttle:6,1');

    // Official Document Verification (Public Verification Portal)
    Route::get('/verify/{code}', [VerificationController::class, 'verify'])->middleware('throttle:60,1');

    // Digital E-Library & Academic Courseware
    Route::get('/library/books', [LibraryController::class, 'index']);
    Route::get('/library/books/{id}', [LibraryController::class, 'show']);

    // Graduation & Applied Innovation Projects
    Route::get('/projects', [ProjectsController::class, 'index']);
    Route::get('/projects/{id}', [ProjectsController::class, 'show']);
    Route::post('/projects/proposals', [ProjectsController::class, 'storeProposal']);
    Route::post('/projects/{id}/tasks', [ProjectsController::class, 'storeTask']);
    Route::put('/projects/{id}/tasks/{taskId}', [ProjectsController::class, 'updateTask']);
    Route::post('/projects/{id}/messages', [ProjectsController::class, 'sendMessage']);

    // Treasury & Finance (Collections & Receipts)
    Route::get('/finance/transactions', [FinanceController::class, 'getTransactions']);
    Route::post('/finance/payments', [FinanceController::class, 'recordPayment']);

    // Labs & IT Tickets
    Route::get('/labs/tickets', [LabController::class, 'getTickets']);
    Route::post('/labs/tickets', [LabController::class, 'storeTicket']);
    Route::put('/labs/tickets/{id}/status', [LabController::class, 'updateStatus']);

    // ===============================================================
    // Smart Attendance & Leaves Management (QR Code + Geofencing)
    // ===============================================================
    Route::get('/attendance/stats', [AttendanceController::class, 'getDashboardStats']);
    Route::get('/attendance/sessions', [AttendanceController::class, 'getSessions']);
    Route::post('/attendance/sessions', [AttendanceController::class, 'createSession']);
    Route::get('/attendance/sessions/{id}/refresh-qr', [AttendanceController::class, 'refreshDynamicQr']);
    Route::post('/attendance/student/scan', [AttendanceController::class, 'scanStudentAttendance'])->middleware('throttle:30,1');
    Route::get('/attendance/student/logs/{studentCode?}', [AttendanceController::class, 'getStudentAttendanceLogs']);
    Route::post('/attendance/staff/scan', [AttendanceController::class, 'scanStaffAttendance'])->middleware('throttle:30,1');
    Route::get('/attendance/staff/logs', [AttendanceController::class, 'getStaffAttendanceLogs']);

    // Leaves & Permissions Management
    Route::get('/leaves', [LeavesController::class, 'index']);
    Route::post('/leaves', [LeavesController::class, 'store']);
    Route::put('/leaves/{id}/status', [LeavesController::class, 'updateStatus']);
    Route::get('/leaves/employees', [LeavesController::class, 'getEmployees']);

    /*
    |--------------------------------------------------------------------------
    | Student Portal Routes (Authenticated or demo-accessible)
    |--------------------------------------------------------------------------
    */
    Route::prefix('student')->group(function () {
        Route::get('/dashboard', [StudentPortalController::class, 'getDashboard']);
        Route::get('/grades', [StudentPortalController::class, 'getGrades']);
        Route::get('/schedule', [StudentPortalController::class, 'getSchedule']);
        Route::get('/fees', [StudentPortalController::class, 'getFees']);
        Route::get('/document-requests', [StudentPortalController::class, 'getDocumentRequests']);
        Route::post('/document-requests', [StudentPortalController::class, 'requestDocument']);
    });

    /*
    |--------------------------------------------------------------------------
    | Admin Management Routes
    |--------------------------------------------------------------------------
    */
    Route::prefix('admin')->group(function () {
        Route::get('/overview', [AdminController::class, 'getOverview']);
        Route::get('/students', [AdminController::class, 'getStudents']);
        Route::post('/students', [AdminController::class, 'storeStudent']);
        Route::get('/admissions', [AdminController::class, 'getAdmissions']);
        Route::put('/admissions/{id}', [AdminController::class, 'updateAdmissionStatus']);
        Route::post('/news', [AdminController::class, 'storeNews']);
        Route::delete('/news/{id}', [AdminController::class, 'deleteNews']);
        Route::get('/messages', [AdminController::class, 'getMessages']);
        Route::post('/messages/{id}/reply', [AdminController::class, 'replyMessage']);
        Route::get('/document-requests', [AdminController::class, 'getDocumentRequests']);
        Route::put('/document-requests/{id}', [AdminController::class, 'updateDocumentRequest']);
    });

    /*
    |--------------------------------------------------------------------------
    | Authenticated User Routes (Sanctum)
    |--------------------------------------------------------------------------
    */
    Route::middleware('auth:sanctum')->group(function () {
        Route::get('/auth/me', [AuthController::class, 'me']);
        Route::post('/auth/logout', [AuthController::class, 'logout']);
    });
});
