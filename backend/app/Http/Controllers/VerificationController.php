<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\OfficialVerification;

class VerificationController extends Controller
{
    public function verify($code)
    {
        // Clean code string
        $cleanCode = trim($code);

        $doc = OfficialVerification::where('verification_code', $cleanCode)
            ->orWhere('student_code', $cleanCode)
            ->first();

        if (!$doc) {
            return response()->json([
                'success' => false,
                'valid' => false,
                'message' => 'لم يتم العثور على وثيقة رسمية مطابقة بهذا الكود في السجلات المركزية للمعهد.',
                'code_queried' => $cleanCode,
            ], 404);
        }

        return response()->json([
            'success' => true,
            'valid' => true,
            'message' => 'وثيقة رسمية معتمدة ومسجلة في السجلات الأكاديمية للمعهد التكنولوجي العالي ببني سويف.',
            'document' => $doc,
            'institute' => [
                'name' => 'المعهد التكنولوجي العالي ببني سويف',
                'ministerial_decree' => 'قرار وزاري رقم 1964 لسنة 2020',
                'supervision' => 'وزارة التعليم العالي والبحث العلمي والمجلس الأعلى للجامعات',
                'dean' => $doc->dean_name,
            ]
        ]);
    }
}

