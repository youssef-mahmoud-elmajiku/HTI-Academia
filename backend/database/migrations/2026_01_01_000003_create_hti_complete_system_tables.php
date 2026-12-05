<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Add role & avatar to users if not exists
        Schema::table('users', function (Blueprint $table) {
            $table->string('role')->default('student')->after('email'); // admin, student, instructor, staff
            $table->string('phone')->nullable()->after('role');
            $table->string('avatar')->nullable()->after('phone');
        });

        // 1. Departments
        Schema::create('departments', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('name_en')->nullable();
            $table->string('code')->unique();
            $table->string('slug')->unique();
            $table->text('description');
            $table->string('study_system')->default('4 سنوات (2 + 2) مرحلة أولى دبلوم تكنولوجي ثم بكالوريوس تكنولوجي');
            $table->text('career_fields')->nullable();
            $table->string('degree')->default('درجة البكالوريوس التكنولوجي في التخصص');
            $table->string('icon')->nullable();
            $table->string('image')->nullable();
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        // 2. Courses & Training Programs
        Schema::create('courses', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('title_en')->nullable();
            $table->string('code')->nullable();
            $table->foreignId('department_id')->nullable()->constrained('departments')->onDelete('cascade');
            $table->enum('type', ['academic', 'training_unit'])->default('academic');
            $table->tinyInteger('academic_year')->nullable(); // 1, 2, 3, 4
            $table->tinyInteger('semester')->nullable(); // 1, 2
            $table->integer('credit_hours')->default(3);
            $table->integer('duration_hours')->nullable();
            $table->string('instructor_name')->nullable();
            $table->text('description')->nullable();
            $table->json('topics')->nullable();
            $table->string('image')->nullable();
            $table->decimal('price', 8, 2)->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        // 3. Students
        Schema::create('students', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->nullable()->constrained('users')->onDelete('set null');
            $table->string('student_code')->unique();
            $table->string('national_id', 14)->unique();
            $table->string('full_name');
            $table->string('phone');
            $table->string('parent_phone')->nullable();
            $table->string('email')->nullable();
            $table->enum('gender', ['ذكر', 'أنثى'])->default('ذكر');
            $table->foreignId('department_id')->constrained('departments')->onDelete('cascade');
            $table->tinyInteger('academic_year')->default(1);
            $table->string('academic_phase')->default('الدبلوم التكنولوجي');
            $table->decimal('gpa', 3, 2)->default(3.00);
            $table->integer('total_credit_hours')->default(32);
            $table->string('status')->default('منتظم');
            $table->string('address')->nullable();
            $table->string('avatar')->nullable();
            $table->timestamps();
        });

        // 4. Grades
        Schema::create('grades', function (Blueprint $table) {
            $table->id();
            $table->foreignId('student_id')->constrained('students')->onDelete('cascade');
            $table->foreignId('course_id')->nullable()->constrained('courses')->onDelete('set null');
            $table->string('course_name');
            $table->string('course_code')->nullable();
            $table->string('semester')->default('الفصل الدراسي الأول');
            $table->string('academic_year')->default('2026/2027');
            $table->integer('credit_hours')->default(3);
            $table->decimal('midterm_grade', 5, 2)->default(0);
            $table->decimal('practical_grade', 5, 2)->default(0);
            $table->decimal('final_grade', 5, 2)->default(0);
            $table->decimal('total_score', 5, 2)->default(0);
            $table->string('letter_grade', 3)->default('B');
            $table->decimal('gpa_points', 3, 2)->default(3.00);
            $table->string('status')->default('ناجح');
            $table->timestamps();
        });

        // 5. Schedules (Timetables)
        Schema::create('schedules', function (Blueprint $table) {
            $table->id();
            $table->foreignId('department_id')->constrained('departments')->onDelete('cascade');
            $table->tinyInteger('academic_year')->default(1);
            $table->string('day_of_week'); // السبت، الأحد...
            $table->string('time_slot'); // 09:00 - 11:00
            $table->string('subject_name');
            $table->string('type')->default('محاضرة نظرية');
            $table->string('instructor_name');
            $table->string('hall_or_lab');
            $table->timestamps();
        });

        // 6. Admissions (Applications)
        Schema::create('admissions', function (Blueprint $table) {
            $table->id();
            $table->string('application_no')->unique();
            $table->string('full_name');
            $table->string('national_id', 14);
            $table->string('phone');
            $table->string('parent_phone');
            $table->string('email')->nullable();
            $table->string('qualification');
            $table->decimal('total_score', 5, 2);
            $table->decimal('percentage', 5, 2);
            $table->foreignId('first_choice_dept_id')->constrained('departments');
            $table->foreignId('second_choice_dept_id')->nullable()->constrained('departments');
            $table->string('address');
            $table->string('status')->default('قيد المراجعة');
            $table->text('review_notes')->nullable();
            $table->timestamps();
        });

        // 7. News & Announcements
        Schema::create('news', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('slug')->unique();
            $table->text('summary')->nullable();
            $table->longText('content');
            $table->string('category')->default('أخبار المعهد');
            $table->string('image')->nullable();
            $table->integer('views')->default(0);
            $table->boolean('is_pinned')->default(false);
            $table->timestamp('published_at')->nullable();
            $table->timestamps();
        });

        // 8. Careers / Jobs
        Schema::create('careers', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('department')->nullable();
            $table->string('job_type')->default('دوام كامل');
            $table->string('category')->default('هيئة تدريس');
            $table->text('description')->nullable();
            $table->text('requirements');
            $table->integer('vacancies_count')->default(1);
            $table->boolean('is_open')->default(true);
            $table->date('deadline')->nullable();
            $table->timestamps();
        });

        // 9. Contact Messages
        Schema::create('contact_messages', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('email');
            $table->string('phone');
            $table->string('subject');
            $table->text('message');
            $table->boolean('is_read')->default(false);
            $table->text('reply')->nullable();
            $table->timestamps();
        });

        // 10. Student Fees
        Schema::create('student_fees', function (Blueprint $table) {
            $table->id();
            $table->foreignId('student_id')->constrained('students')->onDelete('cascade');
            $table->string('title');
            $table->string('academic_year');
            $table->string('semester');
            $table->decimal('total_amount', 10, 2);
            $table->decimal('paid_amount', 10, 2)->default(0);
            $table->decimal('remaining_amount', 10, 2);
            $table->string('status')->default('مستحق'); // مدفوع بالكامل، مدفوع جزئياً، مستحق
            $table->date('due_date')->nullable();
            $table->string('payment_reference')->nullable();
            $table->timestamps();
        });

        // 11. Document Requests
        Schema::create('document_requests', function (Blueprint $table) {
            $table->id();
            $table->foreignId('student_id')->constrained('students')->onDelete('cascade');
            $table->string('request_type');
            $table->text('notes')->nullable();
            $table->string('status')->default('قيد المراجعة');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('document_requests');
        Schema::dropIfExists('student_fees');
        Schema::dropIfExists('contact_messages');
        Schema::dropIfExists('careers');
        Schema::dropIfExists('news');
        Schema::dropIfExists('admissions');
        Schema::dropIfExists('schedules');
        Schema::dropIfExists('grades');
        Schema::dropIfExists('students');
        Schema::dropIfExists('courses');
        Schema::dropIfExists('departments');
        
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['role', 'phone', 'avatar']);
        });
    }
};

