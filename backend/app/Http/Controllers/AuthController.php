<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use App\Models\User;
use App\Models\Student;

class AuthController extends Controller
{
    /**
     * Handle Login for Admin, Staff, and Students
     * Supports login via email or student_code
     */
    public function login(Request $request)
    {
        $request->validate([
            'login' => 'required|string',
            'password' => 'required|string',
        ]);

        $login = trim($request->input('login'));
        $password = $request->input('password');

        // Check if login is student_code
        $user = null;
        $student = Student::where('student_code', $login)
            ->orWhere('national_id', $login)
            ->first();

        if ($student && $student->user) {
            $user = $student->user;
        } else {
            // Check by email
            $user = User::where('email', $login)->first();
        }

        if (!$user || !Hash::check($password, $user->password)) {
            return response()->json([
                'success' => false,
                'message' => 'بيانات الدخول غير صحيحة. يرجى التأكد من البريد أو كود الطالب وكلمة المرور.',
            ], 401);
        }

        // Create Sanctum Token
        $token = $user->createToken('auth-token')->plainTextToken;

        // Load student profile if applicable
        $studentProfile = null;
        if ($user->role === 'student' || $student) {
            $studentProfile = $user->student ?: $student;
            if ($studentProfile) {
                $studentProfile->load('department');
            }
        }

        // Resolve employee profile & strict RBAC staff role if applicable
        $employeeProfile = null;
        $staffRole = null;
        if ($user->role === 'staff' || $user->role === 'admin') {
            if (class_exists(\App\Models\EmployeeProfile::class)) {
                $employeeProfile = \App\Models\EmployeeProfile::where('user_id', $user->id)
                    ->orWhere('email', $user->email)
                    ->first();
            }

            if (str_contains($user->email, 'doctor') || str_contains($user->email, 'faculty')) {
                $staffRole = 'doctor';
            } elseif (str_contains($user->email, 'affairs')) {
                $staffRole = 'affairs';
            } elseif (str_contains($user->email, 'finance')) {
                $staffRole = 'finance';
            } elseif (str_contains($user->email, 'it')) {
                $staffRole = 'it';
            } elseif (str_contains($user->email, 'youth')) {
                $staffRole = 'youth';
            } elseif (str_contains($user->email, 'hr')) {
                $staffRole = 'hr';
            } elseif ($user->role === 'admin' || str_contains($user->email, 'dean')) {
                $staffRole = 'admin';
            } else {
                $staffRole = 'doctor';
            }
        }

        return response()->json([
            'success' => true,
            'message' => 'تم تسجيل الدخول بنجاح. مرحباً بك في بوابة المعهد التكنولوجي العالي.',
            'token' => $token,
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->role,
                'staff_role' => $staffRole,
                'phone' => $user->phone,
                'avatar' => $user->avatar,
            ],
            'student' => $studentProfile,
            'employee' => $employeeProfile,
        ]);
    }

    /**
     * Get currently authenticated user and profile
     */
    public function me(Request $request)
    {
        $user = $request->user();
        if (!$user) {
            return response()->json(['success' => false, 'message' => 'غير مصرح'], 401);
        }

        $studentProfile = null;
        if ($user->role === 'student') {
            $studentProfile = $user->student;
            if ($studentProfile) {
                $studentProfile->load('department');
            }
        }

        $employeeProfile = null;
        $staffRole = null;
        if ($user->role === 'staff' || $user->role === 'admin') {
            if (class_exists(\App\Models\EmployeeProfile::class)) {
                $employeeProfile = \App\Models\EmployeeProfile::where('user_id', $user->id)
                    ->orWhere('email', $user->email)
                    ->first();
            }

            if (str_contains($user->email, 'doctor') || str_contains($user->email, 'faculty')) {
                $staffRole = 'doctor';
            } elseif (str_contains($user->email, 'affairs')) {
                $staffRole = 'affairs';
            } elseif (str_contains($user->email, 'finance')) {
                $staffRole = 'finance';
            } elseif (str_contains($user->email, 'it')) {
                $staffRole = 'it';
            } elseif (str_contains($user->email, 'youth')) {
                $staffRole = 'youth';
            } elseif (str_contains($user->email, 'hr')) {
                $staffRole = 'hr';
            } elseif ($user->role === 'admin' || str_contains($user->email, 'dean')) {
                $staffRole = 'admin';
            } else {
                $staffRole = 'doctor';
            }
        }

        $userData = $user->toArray();
        $userData['staff_role'] = $staffRole;

        return response()->json([
            'success' => true,
            'user' => $userData,
            'student' => $studentProfile,
            'employee' => $employeeProfile,
        ]);
    }

    /**
     * Logout
     */
    public function logout(Request $request)
    {
        if ($request->user()) {
            $request->user()->currentAccessToken()->delete();
        }

        return response()->json([
            'success' => true,
            'message' => 'تم تسجيل الخروج بنجاح.',
        ]);
    }
}

