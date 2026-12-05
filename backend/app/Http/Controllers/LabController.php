<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\LabTicket;

class LabController extends Controller
{
    public function getTickets()
    {
        $tickets = LabTicket::latest()->get();

        return response()->json([
            'success' => true,
            'count' => $tickets->count(),
            'tickets' => $tickets,
        ]);
    }

    public function storeTicket(Request $request)
    {
        $validated = $request->validate([
            'lab_name' => 'required|string',
            'title' => 'required|string',
            'description' => 'nullable|string',
            'priority' => 'nullable|string',
            'reporter' => 'nullable|string',
        ]);

        $ticketNo = 'TKT-' . rand(110, 999);

        $ticket = LabTicket::create([
            'ticket_no' => $ticketNo,
            'lab_name' => $validated['lab_name'],
            'title' => $validated['title'],
            'description' => $validated['description'] ?? null,
            'reporter' => $validated['reporter'] ?? 'عضو هيئة تدريس',
            'priority' => $validated['priority'] ?? 'متوسطة',
            'status' => 'قيد العمل',
        ]);

        return response()->json([
            'success' => true,
            'message' => 'تم فتح تذكرة الصيانة بنجاح',
            'ticket' => $ticket,
        ], 201);
    }

    public function updateStatus(Request $request, $id)
    {
        $ticket = LabTicket::find($id);
        if (!$ticket) {
            return response()->json(['success' => false, 'message' => 'التذكرة غير موجودة'], 404);
        }

        $ticket->update(['status' => $request->input('status', 'تم الحل')]);

        return response()->json([
            'success' => true,
            'message' => 'تم تحديث حالة التذكرة',
            'ticket' => $ticket,
        ]);
    }
}

