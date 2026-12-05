<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\LibraryBook;

class LibraryController extends Controller
{
    public function index(Request $request)
    {
        $query = LibraryBook::latest();

        if ($request->has('category') && $request->category !== 'all') {
            $query->where('category', $request->category);
        }

        if ($request->has('department') && $request->department !== 'all') {
            $query->where('department_name', 'like', '%' . $request->department . '%');
        }

        if ($request->has('search') && !empty($request->search)) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('author', 'like', "%{$search}%")
                  ->orWhere('summary', 'like', "%{$search}%");
            });
        }

        $books = $query->get();

        return response()->json([
            'success' => true,
            'count' => $books->count(),
            'books' => $books,
        ]);
    }

    public function show($id)
    {
        $book = LibraryBook::find($id);

        if (!$book) {
            return response()->json(['success' => false, 'message' => 'المرجع غير موجود'], 404);
        }

        $book->increment('downloads_count');

        return response()->json([
            'success' => true,
            'book' => $book,
        ]);
    }
}

