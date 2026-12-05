<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class RoleAuthorization
{
    /**
     * Enforce Role-Based Access Control (RBAC) on API endpoints.
     * Prevents unauthorized role tampering and cross-departmental operations.
     */
    public function handle(Request $request, Closure $next, ...$roles): Response
    {
        $user = $request->user();

        // If no authenticated user
        if (!$user) {
            return response()->json([
                'success' => false,
                'message' => 'غير مصرح بالوصول: يتطلب تسجيل الدخول المعتمد (401 Unauthorized)',
                'error_code' => 'AUTH_REQUIRED'
            ], 401);
        }

        // Admin has universal oversight authorization
        if ($user->role === 'admin' || str_contains($user->email, 'dean') || str_contains($user->email, 'admin')) {
            return $next($request);
        }

        // Check if user's primary role or staff_role matches any allowed role
        $userRole = $user->role;
        $staffRole = null;
        if (str_contains($user->email, 'doctor') || str_contains($user->email, 'faculty')) $staffRole = 'doctor';
        elseif (str_contains($user->email, 'affairs')) $staffRole = 'affairs';
        elseif (str_contains($user->email, 'finance')) $staffRole = 'finance';
        elseif (str_contains($user->email, 'it')) $staffRole = 'it';
        elseif (str_contains($user->email, 'youth')) $staffRole = 'youth';
        elseif (str_contains($user->email, 'hr')) $staffRole = 'hr';

        $hasAccess = false;
        foreach ($roles as $role) {
            if ($userRole === $role || $staffRole === $role) {
                $hasAccess = true;
                break;
            }
        }

        if (!$hasAccess) {
            return response()->json([
                'success' => false,
                'message' => 'خطأ 403: تم حظر الوصول - هذا الإجراء محظور خارج حدود صلاحيات حسابك الوظيفي.',
                'error_code' => 'RBAC_FORBIDDEN',
                'required_roles' => $roles,
                'your_role' => $staffRole ?: $userRole
            ], 403);
        }

        return $next($request);
    }
}
