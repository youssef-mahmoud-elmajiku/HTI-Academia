<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // 1. Graduation Projects Table
        if (!Schema::hasTable('graduation_projects')) {
            Schema::create('graduation_projects', function (Blueprint $table) {
                $table->id();
                $table->string('project_code')->unique();
                $table->string('title');
                $table->foreignId('department_id')->nullable()->constrained('departments')->onDelete('set null');
                $table->string('department_name')->default('نظم وشبكات الحاسبات');
                $table->string('supervisor_name');
                $table->string('team_name')->default('فريق التخرج');
                $table->string('leader_name');
                $table->string('academic_year')->default('2026 - 2027');
                $table->string('status')->default('معتمد ومقبول'); // معتمد ومقبول، تعديلات مطلوبة، قيد المراجعة، تم التقديم
                $table->integer('progress')->default(10);
                $table->text('abstract')->nullable();
                $table->text('problem_statement')->nullable();
                $table->json('tags')->nullable();
                $table->integer('grade')->nullable();
                $table->timestamps();
            });
        }

        // 2. Project Tasks (Kanban)
        if (!Schema::hasTable('project_tasks')) {
            Schema::create('project_tasks', function (Blueprint $table) {
                $table->id();
                $table->foreignId('project_id')->constrained('graduation_projects')->onDelete('cascade');
                $table->string('title');
                $table->string('column')->default('todo'); // todo, in_progress, done
                $table->string('assigned_to')->nullable();
                $table->string('due_date')->nullable();
                $table->string('priority')->default('متوسطة'); // عادية، متوسطة، عالية، عاجلة
                $table->timestamps();
            });
        }

        // 3. Project Deliverables & Files
        if (!Schema::hasTable('project_deliverables')) {
            Schema::create('project_deliverables', function (Blueprint $table) {
                $table->id();
                $table->foreignId('project_id')->constrained('graduation_projects')->onDelete('cascade');
                $table->string('title');
                $table->string('version')->default('V1.0');
                $table->string('file_path')->nullable();
                $table->string('file_size')->default('2.5 MB');
                $table->string('status')->default('بانتظار مراجعة المشرف');
                $table->timestamp('submitted_at')->nullable();
                $table->timestamps();
            });
        }

        // 4. Project Chat Messages
        if (!Schema::hasTable('project_messages')) {
            Schema::create('project_messages', function (Blueprint $table) {
                $table->id();
                $table->foreignId('project_id')->constrained('graduation_projects')->onDelete('cascade');
                $table->string('sender_name');
                $table->string('sender_role')->default('طالب');
                $table->text('message');
                $table->boolean('is_supervisor')->default(false);
                $table->timestamps();
            });
        }

        // 5. Library Books & Digital Courseware Repository
        if (!Schema::hasTable('library_books')) {
            Schema::create('library_books', function (Blueprint $table) {
                $table->id();
                $table->string('title');
                $table->string('author');
                $table->foreignId('department_id')->nullable()->constrained('departments')->onDelete('set null');
                $table->string('department_name')->default('عام');
                $table->string('category')->default('مقررات دراسية'); // مقررات دراسية، مذكرات، رسائل تخرج، أبحاث علمية
                $table->string('academic_year')->nullable();
                $table->string('file_size')->default('5.2 MB');
                $table->integer('downloads_count')->default(0);
                $table->text('summary')->nullable();
                $table->string('cover_image')->nullable();
                $table->string('download_url')->nullable();
                $table->boolean('is_featured')->default(false);
                $table->timestamps();
            });
        }

        // 6. Official Document Verification Registry
        if (!Schema::hasTable('official_verifications')) {
            Schema::create('official_verifications', function (Blueprint $table) {
                $table->id();
                $table->string('verification_code')->unique();
                $table->string('student_code');
                $table->string('student_name');
                $table->string('national_id')->nullable();
                $table->string('department_name');
                $table->string('academic_year')->default('الفرقة الثالثة');
                $table->string('doc_type');
                $table->date('issue_date');
                $table->date('valid_until')->nullable();
                $table->string('status')->default('معتمد وسارٍ');
                $table->string('dean_name')->default('أ.د. حسام الشيمي');
                $table->timestamps();
            });
        }

        // 7. Treasury Receipts & Transactions
        if (!Schema::hasTable('treasury_transactions')) {
            Schema::create('treasury_transactions', function (Blueprint $table) {
                $table->id();
                $table->string('receipt_no')->unique();
                $table->string('student_code');
                $table->string('student_name');
                $table->decimal('amount', 10, 2);
                $table->string('payment_for');
                $table->string('payment_method')->default('نقدي بخزينة المعهد');
                $table->string('date');
                $table->string('status')->default('مكتمل ومؤكد');
                $table->string('collected_by')->default('أميرة عادل سليمان');
                $table->timestamps();
            });
        }

        // 8. Lab IT Maintenance Tickets
        if (!Schema::hasTable('lab_tickets')) {
            Schema::create('lab_tickets', function (Blueprint $table) {
                $table->id();
                $table->string('ticket_no')->unique();
                $table->string('lab_name');
                $table->string('title');
                $table->text('description')->nullable();
                $table->string('reporter')->default('عضو هيئة تدريس');
                $table->string('priority')->default('متوسطة'); // عادية، متوسطة، عالية، عاجلة
                $table->string('status')->default('قيد العمل'); // قيد العمل، تم الحل، بانتظار قطع غيار
                $table->timestamps();
            });
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('lab_tickets');
        Schema::dropIfExists('treasury_transactions');
        Schema::dropIfExists('official_verifications');
        Schema::dropIfExists('library_books');
        Schema::dropIfExists('project_messages');
        Schema::dropIfExists('project_deliverables');
        Schema::dropIfExists('project_tasks');
        Schema::dropIfExists('graduation_projects');
    }
};

