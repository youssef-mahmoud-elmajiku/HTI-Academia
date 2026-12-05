<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use App\Models\User;
use App\Models\Department;
use App\Models\Course;
use App\Models\Student;
use App\Models\Grade;
use App\Models\Schedule;
use App\Models\Admission;
use App\Models\News;
use App\Models\Career;
use App\Models\StudentFee;
use App\Models\DocumentRequest;
use App\Models\ContactMessage;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Create Admin User
        $admin = User::create([
            'name' => 'إدارة المعهد التكنولوجي العالي',
            'email' => 'admin@hightech.edu.eg',
            'role' => 'admin',
            'phone' => '01200249762',
            'password' => Hash::make('admin123456'),
        ]);

        // 2. Create Student User
        $studentUser = User::create([
            'name' => 'أحمد محمود حسن إبراهيم',
            'email' => 'student@hightech.edu.eg',
            'role' => 'student',
            'phone' => '01029337792',
            'password' => Hash::make('student123456'),
        ]);

        // 3. Departments
        $deptProg = Department::create([
            'name' => 'نظم وشبكات الحاسبات - تخصص برمجة',
            'name_en' => 'Computer Systems & Networks - Software Engineering',
            'code' => 'CS-PROG',
            'slug' => 'programming',
            'description' => 'يهدف التخصص إلى إعداد مهندسين تكنولوجيين ومطورين قادرين على تحليل وتصميم وبرمجة الأنظمة الذكية وتطبيقات الويب والموبايل والأنظمة السحابية والذكاء الاصطناعي لتلبية متطلبات كبرى شركات التكنولوجيا العالمية.',
            'study_system' => '4 سنوات بنظام (2 + 2)؛ مرحلة أولى دبلوم تكنولوجي متقدم، ومرحلة ثانية بكالوريوس تكنولوجي معتمد من وزارة التعليم العالي والمجلس الأعلى للجامعات ويتبع نقابة التكنولوجيين.',
            'career_fields' => 'مطور برمجيات متكامل (Full Stack Developer)، مهندس برمجيات، مهندس ذكاء اصطناعي، مطور تطبيقات الهواتف الذكية، مهندس قواعد بيانات وحوسبة سحابية.',
            'degree' => 'درجة البكالوريوس في التكنولوجيا - تخصص برمجة الحاسبات',
            'icon' => 'Code2',
            'image' => '/assets/images/dept_programming.png',
            'is_active' => true,
        ]);

        $deptNet = Department::create([
            'name' => 'نظم وشبكات الحاسبات - تخصص شبكات',
            'name_en' => 'Computer Systems & Networks - Networking & Cybersecurity',
            'code' => 'CS-NET',
            'slug' => 'networks',
            'description' => 'يركز التخصص على تأهيل الطلاب لإدارة البنية التحتية للشبكات المتقدمة، تأمين البيانات والأنظمة السيبرانية، بناء مراكز البيانات وإدارة خوادم السحابة وحماية الشبكات المؤسسية من التهديدات والاختراقات.',
            'study_system' => '4 سنوات بنظام (2 + 2)؛ مرحلة أولى دبلوم تكنولوجي، ومرحلة ثانية بكالوريوس تكنولوجي.',
            'career_fields' => 'مهندس شبكات وبنية تحتية (Network Engineer)، محلل أمن سيبراني (SOC Analyst)، مهندس حوسبة سحابية (Cloud Architect)، مدير خوادم ونظم (SysAdmin).',
            'degree' => 'درجة البكالوريوس في التكنولوجيا - تخصص نظم وشبكات',
            'icon' => 'Network',
            'image' => '/assets/images/dept_networking.png',
            'is_active' => true,
        ]);

        $deptRenew = Department::create([
            'name' => 'طاقة جديدة ومتجددة «الطاقة الشمسية وطاقة الرياح»',
            'name_en' => 'Renewable Energy - Solar & Wind Technologies',
            'code' => 'ENG-RENEW',
            'slug' => 'renewable-energy',
            'description' => 'تخصص المستقبل الذي يلبي التحول العالمي نحو الطاقة النظيفة والمستدامة. يتعلم الطالب تصميم وتركيب وتشغيل وصيانة محطات الطاقة الشمسية ومزارع توربينات الرياح وأنظمة تخزين الطاقة الذكية.',
            'study_system' => '4 سنوات بنظام (2 + 2)؛ مرحلة أولى دبلوم تكنولوجي، ومرحلة ثانية بكالوريوس تكنولوجي.',
            'career_fields' => 'مهندس محطات طاقة شمسية، مهندس أنظمة توربينات الرياح، استشاري كفاءة الطاقة، مهندس تشغيل وصيانة شبكات الطاقة المستدامة.',
            'degree' => 'درجة البكالوريوس في التكنولوجيا - تخصص طاقة جديدة ومتجددة',
            'icon' => 'SunMedium',
            'image' => '/assets/images/dept_renewable.png',
            'is_active' => true,
        ]);

        $deptMech = Department::create([
            'name' => 'الميكاترونكس',
            'name_en' => 'Mechatronics & Industrial Automation',
            'code' => 'ENG-MECH',
            'slug' => 'mechatronics',
            'description' => 'مزيج فريد يجمع بين الهندسة الميكانيكية والإلكترونيات وأنظمة التحكم الآلي المبرمج (PLC) والذكاء الاصطناعي والروبوتات الصناعية، لتطوير أحدث خطوط الإنتاج والأنظمة الذاتية.',
            'study_system' => '4 سنوات بنظام (2 + 2)؛ مرحلة أولى دبلوم تكنولوجي، ومرحلة ثانية بكالوريوس تكنولوجي.',
            'career_fields' => 'مهندس أتمتة صناعية وروبوتات، مهندس تحكم آلي (PLC & SCADA)، مهندس تصميم وتصنيع ذكي، مهندس صيانة أنظمة كهروميكانيكية متطورة.',
            'degree' => 'درجة البكالوريوس في التكنولوجيا - تخصص الميكاترونكس',
            'icon' => 'Cpu',
            'image' => '/assets/images/dept_mechatronics.png',
            'is_active' => true,
        ]);

        // 4. Training Courses from the Training Unit
        Course::create([
            'title' => 'تصميم وبرمجة تطبيقات الويب المتكاملة',
            'title_en' => 'Full-Stack Web Development',
            'code' => 'TRN-WEB-01',
            'department_id' => $deptProg->id,
            'type' => 'training_unit',
            'duration_hours' => 60,
            'instructor_name' => 'م. إسلام أحمد',
            'description' => 'دورة شاملة تغطي بناء واجهات المستخدم التفاعلية باستخدام React، وبناء الواجهات الخلفية وقواعد البيانات وإدارة الـ API واحتراف معايير الأمان والنشر على السحابة.',
            'topics' => ['HTML5 / CSS3 / Tailwind', 'Modern JavaScript (ES6+)', 'React 19 & Component Architecture', 'RESTful APIs & Authentication', 'Database Design & Deployment'],
            'image' => '/assets/courses/web_course.jpg',
            'price' => 1800.00,
            'is_active' => true,
        ]);

        Course::create([
            'title' => 'الذكاء الاصطناعي وتعلم الآلة',
            'title_en' => 'Artificial Intelligence & Machine Learning',
            'code' => 'TRN-AI-02',
            'department_id' => $deptProg->id,
            'type' => 'training_unit',
            'duration_hours' => 50,
            'instructor_name' => 'د. محمود السيد',
            'description' => 'تطبيقات عملية على خوارزميات الذكاء الاصطناعي، الشبكات العصبية العميقة، معالجة اللغات الطبيعية ورؤية الحاسوب وبناء نماذج الذكاء الاصطناعي التوليدي.',
            'topics' => ['Python for Data Science', 'Supervised & Unsupervised Learning', 'Deep Neural Networks (TensorFlow/PyTorch)', 'Computer Vision & NLP', 'Deploying AI Models'],
            'image' => '/assets/courses/ai_course.jpg',
            'price' => 2200.00,
            'is_active' => true,
        ]);

        Course::create([
            'title' => 'البرمجة بلغة بايثون من الصفر للاحتراف',
            'title_en' => 'Python Programming Masterclass',
            'code' => 'TRN-PY-03',
            'department_id' => $deptProg->id,
            'type' => 'training_unit',
            'duration_hours' => 45,
            'instructor_name' => 'م. طارق علي',
            'description' => 'تأسيس برمجي قوي بأساليب البرمجة كائنية التوجه (OOP)، والتعامل مع البيانات والملفات والـ Web Scraping وأتمتة المهام المكتبية والهندسية.',
            'topics' => ['Python Basics & Data Structures', 'Object-Oriented Programming (OOP)', 'Working with Files & APIs', 'Web Scraping & Automation', 'Final Practical Projects'],
            'image' => '/assets/courses/python_course.jpg',
            'price' => 1400.00,
            'is_active' => true,
        ]);

        Course::create([
            'title' => 'الرخصة الدولية لقيادة الحاسب الآلي (ICDL)',
            'title_en' => 'International Computer Driving License (ICDL)',
            'code' => 'TRN-ICDL-04',
            'department_id' => null,
            'type' => 'training_unit',
            'duration_hours' => 36,
            'instructor_name' => 'أ. هبة مصطفى',
            'description' => 'التأهيل الكامل لاجتياز الاختبارات الدولية المعتمدة لبرامج الأوفيس ونظم التشغيل والتعامل الآمن مع الإنترنت والأمن السيبراني للأفراد.',
            'topics' => ['Computer & Online Essentials', 'Word Processing (Word)', 'Spreadsheets (Excel)', 'Presentations (PowerPoint)', 'Cyber Safety'],
            'image' => '/assets/courses/icdl.jpg',
            'price' => 950.00,
            'is_active' => true,
        ]);

        // Academic Courses for Semester
        $acadProg1 = Course::create([
            'title' => 'هندسة البرمجيات وتصميم النظم',
            'code' => 'CS-301',
            'department_id' => $deptProg->id,
            'type' => 'academic',
            'academic_year' => 3,
            'semester' => 1,
            'credit_hours' => 3,
            'instructor_name' => 'د. خالد رضوان',
            'description' => 'مفاهيم دورة حياة تطوير البرمجيات، النماذج الرشيقة (Agile/Scrum)، وتصميم معمارية البرمجيات الحديثة.',
            'is_active' => true,
        ]);

        $acadProg2 = Course::create([
            'title' => 'تطوير تطبيقات الويب والسحابية',
            'code' => 'CS-303',
            'department_id' => $deptProg->id,
            'type' => 'academic',
            'academic_year' => 3,
            'semester' => 1,
            'credit_hours' => 4,
            'instructor_name' => 'د. حسام الدين عبد الرحيم',
            'description' => 'بناء وتطوير تطبيقات الويب السحابية واستخدام الحاويات المتقدمة والخدمات المصغرة.',
            'is_active' => true,
        ]);

        $acadProg3 = Course::create([
            'title' => 'قواعد البيانات المتقدمة وإدارتها',
            'code' => 'CS-305',
            'department_id' => $deptProg->id,
            'type' => 'academic',
            'academic_year' => 3,
            'semester' => 1,
            'credit_hours' => 3,
            'instructor_name' => 'د. رانيا فهمي',
            'description' => 'تصميم وبناء قواعد البيانات العلائقية وغير العلائقية وتحسين أداء الاستعلامات والأمان.',
            'is_active' => true,
        ]);

        // 5. Students
        $student = Student::create([
            'user_id' => $studentUser->id,
            'student_code' => '202410101',
            'national_id' => '30305142201948',
            'full_name' => 'أحمد محمود حسن إبراهيم',
            'phone' => '01029337792',
            'parent_phone' => '01223456789',
            'email' => 'student@hightech.edu.eg',
            'gender' => 'ذكر',
            'department_id' => $deptProg->id,
            'academic_year' => 3,
            'academic_phase' => 'البكالوريوس التكنولوجي',
            'gpa' => 3.78,
            'total_credit_hours' => 74,
            'status' => 'منتظم',
            'address' => 'بني سويف - شارع عبد السلام عارف',
        ]);

        // Student 2
        Student::create([
            'user_id' => null,
            'student_code' => '202410102',
            'national_id' => '30308222201412',
            'full_name' => 'سارة كمال مصطفى أحمد',
            'phone' => '01145678901',
            'parent_phone' => '01098765432',
            'email' => 'sara.kamal@hightech.edu.eg',
            'gender' => 'أنثى',
            'department_id' => $deptNet->id,
            'academic_year' => 2,
            'academic_phase' => 'الدبلوم التكنولوجي',
            'gpa' => 3.92,
            'total_credit_hours' => 48,
            'status' => 'منتظم',
            'address' => 'بني سويف - ببا',
        ]);

        // Student 3
        Student::create([
            'user_id' => null,
            'student_code' => '202410103',
            'national_id' => '30301152203387',
            'full_name' => 'يوسف محمد عبد الفتاح سالم',
            'phone' => '01551234567',
            'parent_phone' => '01234567812',
            'email' => 'youssef.mohamed@hightech.edu.eg',
            'gender' => 'ذكر',
            'department_id' => $deptMech->id,
            'academic_year' => 4,
            'academic_phase' => 'البكالوريوس التكنولوجي',
            'gpa' => 3.65,
            'total_credit_hours' => 112,
            'status' => 'منتظم',
            'address' => 'بني سويف - الفشن',
        ]);

        // 6. Grades for student
        Grade::create([
            'student_id' => $student->id,
            'course_id' => $acadProg1->id,
            'course_name' => 'هندسة البرمجيات وتصميم النظم',
            'course_code' => 'CS-301',
            'semester' => 'الفصل الدراسي الأول',
            'academic_year' => '2026/2027',
            'credit_hours' => 3,
            'midterm_grade' => 19.00,
            'practical_grade' => 28.50,
            'final_grade' => 47.00,
            'total_score' => 94.50,
            'letter_grade' => 'A',
            'gpa_points' => 3.85,
            'status' => 'ناجح (ممتاز)',
        ]);

        Grade::create([
            'student_id' => $student->id,
            'course_id' => $acadProg2->id,
            'course_name' => 'تطوير تطبيقات الويب والسحابية',
            'course_code' => 'CS-303',
            'semester' => 'الفصل الدراسي الأول',
            'academic_year' => '2026/2027',
            'credit_hours' => 4,
            'midterm_grade' => 20.00,
            'practical_grade' => 29.00,
            'final_grade' => 49.00,
            'total_score' => 98.00,
            'letter_grade' => 'A+',
            'gpa_points' => 4.00,
            'status' => 'ناجح (امتياز مع مرتبة الشرف)',
        ]);

        Grade::create([
            'student_id' => $student->id,
            'course_id' => $acadProg3->id,
            'course_name' => 'قواعد البيانات المتقدمة وإدارتها',
            'course_code' => 'CS-305',
            'semester' => 'الفصل الدراسي الأول',
            'academic_year' => '2026/2027',
            'credit_hours' => 3,
            'midterm_grade' => 18.00,
            'practical_grade' => 27.00,
            'final_grade' => 44.00,
            'total_score' => 89.00,
            'letter_grade' => 'A-',
            'gpa_points' => 3.70,
            'status' => 'ناجح (جيد جداً مرتفع)',
        ]);

        Grade::create([
            'student_id' => $student->id,
            'course_id' => null,
            'course_name' => 'الذكاء الاصطناعي وشبكات الأعصاب',
            'course_code' => 'CS-307',
            'semester' => 'الفصل الدراسي الأول',
            'academic_year' => '2026/2027',
            'credit_hours' => 3,
            'midterm_grade' => 17.50,
            'practical_grade' => 28.00,
            'final_grade' => 46.00,
            'total_score' => 91.50,
            'letter_grade' => 'A',
            'gpa_points' => 3.85,
            'status' => 'ناجح (ممتاز)',
        ]);

        // 7. Timetable / Schedules
        $days = ['السبت', 'الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء'];
        Schedule::create([
            'department_id' => $deptProg->id,
            'academic_year' => 3,
            'day_of_week' => 'السبت',
            'time_slot' => '09:00 ص - 11:00 ص',
            'subject_name' => 'هندسة البرمجيات وتصميم النظم',
            'type' => 'محاضرة نظرية',
            'instructor_name' => 'د. خالد رضوان',
            'hall_or_lab' => 'مدرج الدكتور رجاء عبد الفتاح (1)',
        ]);

        Schedule::create([
            'department_id' => $deptProg->id,
            'academic_year' => 3,
            'day_of_week' => 'السبت',
            'time_slot' => '11:30 ص - 01:30 م',
            'subject_name' => 'تطوير تطبيقات الويب والسحابية',
            'type' => 'معمل عملي تطبيقي',
            'instructor_name' => 'د. حسام الدين / م. إسلام',
            'hall_or_lab' => 'معمل حاسبات متقدم (3)',
        ]);

        Schedule::create([
            'department_id' => $deptProg->id,
            'academic_year' => 3,
            'day_of_week' => 'الأحد',
            'time_slot' => '10:00 ص - 12:00 م',
            'subject_name' => 'قواعد البيانات وإدارتها السحابية',
            'type' => 'محاضرة نظرية',
            'instructor_name' => 'د. رانيا فهمي',
            'hall_or_lab' => 'قاعة المؤتمرات (ب)',
        ]);

        Schedule::create([
            'department_id' => $deptProg->id,
            'academic_year' => 3,
            'day_of_week' => 'الإثنين',
            'time_slot' => '09:00 ص - 12:00 م',
            'subject_name' => 'مشروع التخرج التكنولوجي التطبيقي',
            'type' => 'ورشة عمل وتطبيق عملي',
            'instructor_name' => 'لجنة الإشراف الأكاديمي',
            'hall_or_lab' => 'مركز الابتكار وريادة الأعمال',
        ]);

        // 8. Authentic News from hightech.edu.eg
        News::create([
            'title' => 'سوق العمل مش مستنيك بعد التخرج… إحنا بنجهزك له من أول يوم 🎯',
            'slug' => 'career-readiness-hti',
            'summary' => 'برامج تدريبية متطورة وشراكات مع كبرى الشركات التكنولوجية لتأهيل طلاب المعهد التكنولوجي العالي لسوق العمل المحلي والإقليمي.',
            'content' => 'يعد المعهد التكنولوجي العالي في محافظة بني سويف، من المعاهد العليا الخاصة المعتمدة من وزارة التعليم العالي والمجلس الأعلى للجامعات بالقرار الوزاري رقم 1964 لسنة 2020. يضم المعهد 4 تخصصات تكنولوجية متقدمة تواكب الثورة الصناعية الرابعة (برمجة، شبكات، ميكاترونكس، طاقة شمسية ورياح). نركز على التعليم التكنولوجي التطبيقي بنسبة 60% عملي في المعامل والورش المتطورة مع تدريب صيفي ميداني في كبريات الشركات الصناعية والتكنولوجية بمصر.',
            'category' => 'أخبار المعهد',
            'image' => '/assets/news/news1.jpg',
            'views' => 1420,
            'is_pinned' => true,
            'published_at' => now()->subDays(2),
        ]);

        News::create([
            'title' => '🎓✨ من أجمل لحظات التخرج… دفعة الدكتور رجاء عبد الفتاح!',
            'slug' => 'graduation-ceremony-2026',
            'summary' => 'احتفالية كبرى بتخريج دفعة جديدة من حملة البكالوريوس التكنولوجي في البرمجة والشبكات والميكاترونكس والطاقة المتجددة.',
            'content' => 'شهد المعهد التكنولوجي العالي ببني سويف احتفالاً بهيجاً بتخرج دفعة الدكتور رجاء عبد الفتاح، بحضور قيادات التعليم العالي والمجلس الأعلى للجامعات ونقابة التكنولوجيين ونخبة من رجال الصناعة وأولياء أمور الطلاب المتفوقين. تم تكريم أوائل الخريجين وتقديم فرص توظيف ومنح تدريبية مباشرة من الشركات الراعية لملتقى التوظيف السنوي.',
            'category' => 'التخرج والتوظيف',
            'image' => '/assets/news/news2.jpg',
            'views' => 2850,
            'is_pinned' => true,
            'published_at' => now()->subDays(6),
        ]);

        News::create([
            'title' => '🏆 انطلاق الموسم الجديد من مسابقة "انطلاقة" لدعم الابتكار والبحث العلمي',
            'slug' => 'entlaqa-competition-innovation',
            'summary' => 'وحدة الابتكار والبحث العلمي تعلن فتح باب التقدم لمشروعات الطلاب الابتكارية بجوائز مالية ودعم لتسجيل براءات الاختراع.',
            'content' => 'أعلنت وحدة الابتكار والبحث العلمي بالمعهد التكنولوجي العالي ببني سويف عن إطلاق الموسم الرابع من مسابقة "انطلاقة"، بهدف دعم الابتكار وتمكين الشباب من تحويل أفكارهم البحثية إلى مشروعات حقيقية تخدم المجتمع وتدعم خطة الدولة للتنمية المستدامة ورؤية مصر 2030، بمشاركة مشاريع في مجالات الطاقة النظيفة والروبوتات والذكاء الاصطناعي.',
            'category' => 'ابتكار ومسابقات',
            'image' => '/assets/news/news3.jpg',
            'views' => 980,
            'is_pinned' => false,
            'published_at' => now()->subDays(12),
        ]);

        // 9. Careers / Jobs
        Career::create([
            'title' => 'أعضاء هيئة تدريس - دكتوراه هندسة قسم ميكاترونكس',
            'department' => 'الميكاترونكس',
            'job_type' => 'دوام كامل',
            'category' => 'هيئة تدريس',
            'description' => 'مطلوب عدد (2) عضو هيئة تدريس حاصل على درجة الدكتوراه في الهندسة الميكانيكية أو الميكاترونكس أو التحكم الآلي من إحدى الجامعات المصرية أو المعادلة.',
            'requirements' => "1. الحصول على درجة الدكتوراه في التخصص.\n2. نشر أبحاث علمية في مجلات محكمة دولياً.\n3. خبرة في التدريس الجامعي وتجهيز المعامل.\n4. إجادة اللغة الإنجليزية والحاسب الآلي.",
            'vacancies_count' => 2,
            'is_open' => true,
            'deadline' => now()->addMonths(2),
        ]);

        Career::create([
            'title' => 'مدرس مساعد / معيد - تخصص نظم وشبكات وبرمجة الحاسبات',
            'department' => 'نظم وشبكات الحاسبات',
            'job_type' => 'دوام كامل',
            'category' => 'هيئة معاونة',
            'description' => 'مطلوب أعضاء هيئة معاونة حاصلين على بكالوريوس هندسة الحاسبات أو علوم الحاسب بتقدير عام جيد جداً على الأقل.',
            'requirements' => "1. تقدير تراكمي لا يقل عن جيد جداً.\n2. إتقان لغات البرمجة (Python, Java, C++, JavaScript) وأطر العمل الحديثة.\n3. شهادات مهنية في الشبكات (CCNA/CCNP) أو الأمن السيبراني تعتبر ميزة إضافية.",
            'vacancies_count' => 3,
            'is_open' => true,
            'deadline' => now()->addMonths(1),
        ]);

        // 10. Admissions sample applications
        Admission::create([
            'application_no' => 'HTI-APP-2026-001',
            'full_name' => 'محمد حسام عبد العزيز علي',
            'national_id' => '30401122209841',
            'phone' => '01011223344',
            'parent_phone' => '01222334455',
            'email' => 'mohamed.hossam@gmail.com',
            'qualification' => 'ثانوية عامة - علمي رياضة',
            'total_score' => 324.50,
            'percentage' => 79.15,
            'first_choice_dept_id' => $deptProg->id,
            'second_choice_dept_id' => $deptNet->id,
            'address' => 'بني سويف - شارع الجمهورية',
            'status' => 'مقبول مبدئياً',
            'review_notes' => 'المجموع مستوفي للحد الأدنى، تم إرسال رسالة القبول المبدئي وتحديد موعد المقابلة الشخصية.',
        ]);

        // 11. Student Fees
        StudentFee::create([
            'student_id' => $student->id,
            'title' => 'مصروفات الفصل الدراسي الأول 2026/2027',
            'academic_year' => '2026/2027',
            'semester' => 'الفصل الدراسي الأول',
            'total_amount' => 8500.00,
            'paid_amount' => 8500.00,
            'remaining_amount' => 0.00,
            'status' => 'مدفوع بالكامل',
            'due_date' => now()->subMonth(),
            'payment_reference' => 'FEE-PAY-2026-8812',
        ]);

        StudentFee::create([
            'student_id' => $student->id,
            'title' => 'مصروفات الفصل الدراسي الثاني 2026/2027',
            'academic_year' => '2026/2027',
            'semester' => 'الفصل الدراسي الثاني',
            'total_amount' => 8500.00,
            'paid_amount' => 4250.00,
            'remaining_amount' => 4250.00,
            'status' => 'مدفوع جزئياً',
            'due_date' => now()->addMonths(2),
            'payment_reference' => 'FEE-PAY-2027-1049',
        ]);

        // 12. Document Requests
        DocumentRequest::create([
            'student_id' => $student->id,
            'request_type' => 'إفادة قيد موجهة إلى منطقة التجنيد',
            'notes' => 'مطلوبة للتأجيل العسكري السنوي لعام 2026',
            'status' => 'جاهز للاستلام من شؤون الطلاب',
        ]);

        // 13. Contact message
        ContactMessage::create([
            'name' => 'سامح إبراهيم الجمال',
            'email' => 'sameh.gamal@gmail.com',
            'phone' => '01066778899',
            'subject' => 'استفسار عن قبول التحويلات من المعاهد الفنية الصناعية',
            'message' => 'السلام عليكم، أنا خريج معهد فني صناعي تخصص شبكات بتقدير جيد جدا، هل يمكنني التحويل للمعهد التكنولوجي العالي واستكمال دراسة البكالوريوس؟ وما هي الأوراق المطلوبة؟',
            'is_read' => true,
            'reply' => 'وعليكم السلام ورحمة الله وبركاته، نعم يقبل المعهد خريجي المعاهد الفنية الصناعية للالتحاق بالمرحلة الثانية للحصول على درجة البكالوريوس التكنولوجي بعد إجراء المقاصة العلمية. يرجى إحضار بيان الدرجات والمحتوى العلمي والشهادة إلى مقر شؤون الطلاب ببني سويف.',
        ]);
    }
}
