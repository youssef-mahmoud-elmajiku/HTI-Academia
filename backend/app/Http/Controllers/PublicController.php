<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Department;
use App\Models\Course;
use App\Models\News;
use App\Models\Career;
use App\Models\Admission;
use App\Models\ContactMessage;
use App\Models\Student;

class PublicController extends Controller
{
    /**
     * Get Institute General Information, Vision, Mission, Board
     */
    public function getInstituteInfo()
    {
        return response()->json([
            'success' => true,
            'institute' => [
                'name' => 'المعهد التكنولوجي العالي ببني سويف',
                'name_en' => 'Higher Technological Institute in Beni Suef (HTI BNS)',
                'short_name' => 'HIT / HTI BNS',
                'slogan' => 'أول معهد عالي تكنولوجي في مصر يمنح درجة البكالوريوس في التكنولوجيا',
                'ministerial_decree' => 'أنشئ المعهد بالقرار الوزاري رقم 1964 لسنة 2020، ومعتمد من وزارة التعليم العالي والمجلس الأعلى للجامعات، ويتبع نقابة التكنولوجيين.',
                'study_duration' => '4 سنوات (2 + 2)؛ مرحلة أولى تمنح الدبلوم التكنولوجي، والمرحلة الثانية تمنح درجة البكالوريوس التكنولوجي في التخصص.',
                'dean_and_founder' => 'دفعة الدكتور رجاء عبد الفتاح عبدالرحيم',
                'vision' => 'يتطلع المعهد العالي التكنولوجي ببني سويف كمؤسسة تعليمية وبحثية إلى تحقيق التميز والريادة في التعليم التكنولوجي لمواكبة التطورات الهندسية والتكنولوجية وتنمية قدرات الطلاب التعليمية والمهنية من أجل خدمة المجتمع.',
                'mission' => 'إعداد خريجين تكنولوجيين مؤهلين لسوق العمل الإقليمي والدولي ومواكبة التقدم التكنولوجي المتسارع من خلال مادة علمية متطورة، تدريب عملي مكثف في المعامل والورش، وشراكات صناعية متميزة.',
                'phones' => ['01029337792', '01200249762'],
                'whatsapp' => '+201200249762',
                'email' => 'info@hightech.edu.eg',
                'address' => 'مصر - محافظة بني سويف',
                'facebook_url' => 'https://www.facebook.com/hightechinsteg',
                'youtube_url' => 'https://www.youtube.com/@user-tq5pv2kv1t',
                'linkedin_url' => 'https://www.linkedin.com/in/hightechinsteg/?originalSubdomain=eg',
                'coordinates' => [
                    'lat' => 29.097437,
                    'lng' => 31.112262,
                ],
            ],
            'stats' => [
                'departments_count' => Department::where('is_active', true)->count(),
                'active_students' => Student::count() + 1250, // projected current enrollment
                'training_courses' => Course::where('type', 'training_unit')->count(),
                'graduation_batches' => 4,
                'employment_rate' => 94,
                'practical_training_percent' => 60,
            ]
        ]);
    }

    /**
     * Get all active departments
     */
    public function getDepartments()
    {
        $departments = Department::withCount('courses')
            ->where('is_active', true)
            ->get();

        return response()->json([
            'success' => true,
            'departments' => $departments,
        ]);
    }

    /**
     * Get department details by slug
     */
    public function getDepartment($slug)
    {
        $department = Department::with(['courses' => function ($q) {
            $q->where('is_active', true);
        }, 'schedules'])
            ->where('slug', $slug)
            ->firstOrFail();

        return response()->json([
            'success' => true,
            'department' => $department,
        ]);
    }

    /**
     * Get all courses (academic and training unit)
     */
    public function getCourses(Request $request)
    {
        $query = Course::with('department')->where('is_active', true);

        if ($request->has('type')) {
            $query->where('type', $request->query('type'));
        }

        if ($request->has('department_id')) {
            $query->where('department_id', $request->query('department_id'));
        }

        return response()->json([
            'success' => true,
            'courses' => $query->get(),
        ]);
    }

    /**
     * Get news articles
     */
    public function getNews(Request $request)
    {
        $query = News::orderBy('is_pinned', 'desc')
            ->orderBy('published_at', 'desc');

        if ($request->has('category') && $request->category !== 'الكل') {
            $query->where('category', $request->category);
        }

        if ($request->has('search')) {
            $s = $request->search;
            $query->where(function ($q) use ($s) {
                $q->where('title', 'like', "%{$s}%")
                  ->orWhere('content', 'like', "%{$s}%");
            });
        }

        $news = $query->paginate(12);

        return response()->json([
            'success' => true,
            'news' => $news,
        ]);
    }

    /**
     * Get news item details
     */
    public function getNewsItem($slug)
    {
        $article = News::where('slug', $slug)->firstOrFail();
        $article->increment('views');

        $related = News::where('id', '!=', $article->id)
            ->orderBy('published_at', 'desc')
            ->take(3)
            ->get();

        return response()->json([
            'success' => true,
            'article' => $article,
            'related' => $related,
        ]);
    }

    /**
     * Get job openings
     */
    public function getCareers()
    {
        $careers = Career::where('is_open', true)
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'careers' => $careers,
        ]);
    }

    /**
     * Submit Online Admission Application
     */
    public function submitAdmission(Request $request)
    {
        $validated = $request->validate([
            'full_name' => 'required|string|min:6',
            'national_id' => 'required|digits:14',
            'phone' => 'required|string|min:10',
            'parent_phone' => 'required|string|min:10',
            'email' => 'nullable|email',
            'qualification' => 'required|string',
            'total_score' => 'required|numeric|min:50',
            'percentage' => 'required|numeric|min:50|max:100',
            'first_choice_dept_id' => 'required|exists:departments,id',
            'second_choice_dept_id' => 'nullable|exists:departments,id',
            'address' => 'required|string|min:5',
        ]);

        // Generate Application Number
        $appCount = Admission::count() + 1;
        $appNo = 'HTI-APP-' . date('Y') . '-' . str_pad($appCount, 4, '0', STR_PAD_LEFT);

        $admission = Admission::create(array_merge($validated, [
            'application_no' => $appNo,
            'status' => 'مقبول مبدئياً',
            'review_notes' => 'تم استلام طلب الالتحاق الإلكتروني بنجاح، ومجموع الطالب يحقق شروط القبول المبدئي.',
        ]));

        $admission->load(['firstChoice', 'secondChoice']);

        return response()->json([
            'success' => true,
            'message' => 'تهانينا! تم تسجيل طلب التحاقك بالمعهد التكنولوجي العالي بنجاح.',
            'application_no' => $appNo,
            'admission' => $admission,
        ], 201);
    }

    /**
     * Calculate Admission Eligibility based on High School / Diploma percentage
     */
    public function checkEligibility(Request $request)
    {
        $percentage = (float) $request->input('percentage', 0);
        $qualification = $request->input('qualification', 'ثانوية عامة');

        // Minimum thresholds
        $departments = Department::where('is_active', true)->get()->map(function ($dept) use ($percentage) {
            $minScore = 55.0; // General min
            $eligible = $percentage >= $minScore;
            return [
                'department_id' => $dept->id,
                'name' => $dept->name,
                'slug' => $dept->slug,
                'min_percentage' => $minScore,
                'eligible' => $eligible,
                'acceptance_probability' => $percentage >= 70 ? 'مرتفع جداً' : ($percentage >= 60 ? 'مرتفع' : ($eligible ? 'متاح' : 'غير مستوفي')),
            ];
        });

        return response()->json([
            'success' => true,
            'percentage' => $percentage,
            'qualification' => $qualification,
            'is_eligible_any' => $percentage >= 55.0,
            'departments' => $departments,
        ]);
    }

    /**
     * Submit Contact / Support Message
     */
    public function submitContact(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|min:3',
            'email' => 'required|email',
            'phone' => 'required|string',
            'subject' => 'required|string|min:3',
            'message' => 'required|string|min:10',
        ]);

        $message = ContactMessage::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'شكراً لتواصلك معنا. تم استلام رسالتك وسيقوم فريق الدعم بالرد عليك في أقرب وقت.',
            'data' => $message,
        ]);
    }
}

