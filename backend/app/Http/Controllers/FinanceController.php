<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\TreasuryTransaction;

class FinanceController extends Controller
{
    public function getTransactions(Request $request)
    {
        $transactions = TreasuryTransaction::latest()->get();

        return response()->json([
            'success' => true,
            'total_collected' => $transactions->sum('amount'),
            'count' => $transactions->count(),
            'transactions' => $transactions,
        ]);
    }

    public function recordPayment(Request $request)
    {
        $user = $request->user();
        if (!$user || ($user->role !== 'admin' && !str_contains($user->email, 'finance') && !str_contains($user->email, 'cashier'))) {
            return response()->json([
                'success' => false,
                'message' => 'غير مصرح: تسجيل المعاملات المالية وإصدار الإيصالات محصور بإدارة الخزينة والمالية فقط (403 Forbidden).'
            ], 403);
        }

        $validated = $request->validate([
            'student_code' => 'required|string',
            'student_name' => 'required|string',
            'amount' => 'required|numeric|min:1',
            'payment_for' => 'required|string',
            'payment_method' => 'nullable|string',
        ]);

        $receiptNo = 'REC-2026-' . rand(1000, 9999);

        $tx = TreasuryTransaction::create([
            'receipt_no' => $receiptNo,
            'student_code' => $validated['student_code'],
            'student_name' => $validated['student_name'],
            'amount' => $validated['amount'],
            'payment_for' => $validated['payment_for'],
            'payment_method' => $validated['payment_method'] ?? 'توريد نقدي بخزينة المعهد',
            'date' => now()->toDateString(),
            'status' => 'مكتمل ومؤكد',
            'collected_by' => $user ? $user->name : 'أميرة عادل سليمان',
        ]);

        return response()->json([
            'success' => true,
            'message' => 'تم تسجيل السداد وإصدار إيصال التوريد بنجاح',
            'receipt' => $tx,
        ], 201);
    }
}

