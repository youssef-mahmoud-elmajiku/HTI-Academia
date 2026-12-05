<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // 1. Employee Profiles (HR & Academic Staff Records with Leave Balances)
        Schema::create('employee_profiles', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->nullable()->constrained('users')->onDelete('set null');
            $table->string('employee_code')->unique();
            $table->string('full_name');
            $table->string('national_id', 14)->nullable();
            $table->string('phone')->nullable();
            $table->string('email')->nullable();
            $table->string('job_title');
            $table->foreignId('department_id')->nullable()->constrained('departments')->onDelete('set null');
            $table->string('department_name');
            $table->enum('role_category', ['faculty', 'staff', 'admin', 'engineer', 'technician'])->default('staff');
            $table->date('hire_date')->nullable();
            $table->integer('annual_leave_balance')->default(21);
            $table->integer('casual_leave_balance')->default(7);
            $table->integer('sick_leave_balance')->default(30);
            $table->integer('hourly_permissions_balance')->default(4); // 4 permissions per month
            $table->string('qr_token')->unique();
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        // 2. Attendance Sessions (Lectures, Labs, Training Units with Dynamic QR)
        Schema::create('attendance_sessions', function (Blueprint $table) {
            $table->id();
            $table->string('session_code')->unique();
            $table->foreignId('course_id')->nullable()->constrained('courses')->onDelete('set null');
            $table->string('course_title');
            $table->string('department_name');
            $table->string('academic_year')->default('2026/2027');
            $table->string('instructor_name');
            $table->string('hall_or_lab');
            $table->date('date');
            $table->string('time_slot'); // 09:00 - 11:00
            $table->string('dynamic_qr_token');
            $table->timestamp('qr_expires_at')->nullable();
            $table->decimal('geofence_lat', 10, 7)->default(29.0744120);
            $table->decimal('geofence_lng', 10, 7)->default(31.1098450);
            $table->integer('geofence_radius_meters')->default(400);
            $table->enum('status', ['active', 'closed', 'scheduled'])->default('active');
            $table->timestamps();
        });

        // 3. Student Attendances (Lecture / Lab Check-ins via QR)
        Schema::create('student_attendances', function (Blueprint $table) {
            $table->id();
            $table->foreignId('session_id')->constrained('attendance_sessions')->onDelete('cascade');
            $table->foreignId('student_id')->nullable()->constrained('students')->onDelete('set null');
            $table->string('student_code');
            $table->string('student_name');
            $table->string('department_name');
            $table->timestamp('scanned_at');
            $table->string('verification_method')->default('dynamic_qr'); // dynamic_qr, student_card_scan, manual_entry
            $table->enum('status', ['حاضر', 'متأخر', 'غائب', 'عذر مقبول'])->default('حاضر');
            $table->string('device_info')->nullable();
            $table->boolean('location_verified')->default(true);
            $table->text('notes')->nullable();
            $table->timestamps();
        });

        // 4. Staff Attendances (Daily Clock-in / Clock-out via Gate or Kiosk QR)
        Schema::create('staff_attendances', function (Blueprint $table) {
            $table->id();
            $table->foreignId('employee_id')->constrained('employee_profiles')->onDelete('cascade');
            $table->string('employee_code');
            $table->string('employee_name');
            $table->string('department_name');
            $table->date('date');
            $table->time('clock_in')->nullable();
            $table->time('clock_out')->nullable();
            $table->integer('total_work_minutes')->default(0);
            $table->integer('tardiness_minutes')->default(0);
            $table->integer('early_departure_minutes')->default(0);
            $table->enum('status', [
                'حاضر في الموعد',
                'حاضر متأخر',
                'انصراف مبكر',
                'غياب بدون إذن',
                'إجازة رسمية',
                'إذن ساعي',
                'مأمورية عمل'
            ])->default('حاضر في الموعد');
            $table->string('clock_in_method')->default('qr_gate_kiosk');
            $table->string('clock_out_method')->nullable();
            $table->string('verified_ip')->nullable();
            $table->boolean('location_verified')->default(true);
            $table->text('notes')->nullable();
            $table->timestamps();
        });

        // 5. Leave & Permission Requests
        Schema::create('leave_requests', function (Blueprint $table) {
            $table->id();
            $table->string('request_no')->unique();
            $table->foreignId('employee_id')->constrained('employee_profiles')->onDelete('cascade');
            $table->string('employee_code');
            $table->string('employee_name');
            $table->string('department_name');
            $table->enum('type', [
                'إجازة اعتيادية',
                'إجازة عارضة',
                'إجازة مرضية',
                'إذن خروج ساعي',
                'مأمورية عمل رسمية',
                'بدل راحة'
            ]);
            $table->date('start_date');
            $table->date('end_date');
            $table->integer('days_count')->default(1);
            $table->decimal('hours_count', 4, 2)->nullable();
            $table->text('reason');
            $table->string('substitute_employee')->nullable();
            $table->string('attachment_url')->nullable();
            $table->enum('status', ['معلق', 'موافق عليه', 'مرفوض', 'ملغي'])->default('معلق');
            $table->string('reviewed_by')->nullable();
            $table->text('reviewer_notes')->nullable();
            $table->timestamp('action_date')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('leave_requests');
        Schema::dropIfExists('staff_attendances');
        Schema::dropIfExists('student_attendances');
        Schema::dropIfExists('attendance_sessions');
        Schema::dropIfExists('employee_profiles');
    }
};
