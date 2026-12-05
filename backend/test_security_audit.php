<?php
require __DIR__ . '/vendor/autoload.php';
$app = require_once __DIR__ . '/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Http\Kernel::class);

use Illuminate\Http\Request;

echo "========================================================\n";
echo "🛡️ HTI ACADEMIA - COMPREHENSIVE SECURITY AUDIT & TESTING\n";
echo "========================================================\n\n";

$passCount = 0;
$totalTests = 0;

function runTest($name, $callback) {
    global $passCount, $totalTests;
    $totalTests++;
    echo "[TEST #{$totalTests}] {$name} ... ";
    try {
        $result = $callback();
        if ($result === true) {
            echo "✅ PASSED\n";
            $passCount++;
        } else {
            echo "❌ FAILED: {$result}\n";
        }
    } catch (\Throwable $e) {
        echo "❌ EXCEPTION: " . $e->getMessage() . "\n";
    }
}

// 1. Test Security Headers Middleware
runTest("HTTP Security Headers (Anti-Clickjacking, Anti-Sniffing, Anti-XSS)", function() use ($kernel) {
    $request = Request::create('/api/v1/institute-info', 'GET');
    $response = $kernel->handle($request);
    
    $headers = $response->headers;
    $hasNosniff = $headers->get('X-Content-Type-Options') === 'nosniff';
    $hasFrameOptions = $headers->get('X-Frame-Options') === 'SAMEORIGIN';
    $hasXss = $headers->get('X-XSS-Protection') === '1; mode=block';
    $hasReferrer = $headers->get('Referrer-Policy') === 'strict-origin-when-cross-origin';

    if ($hasNosniff && $hasFrameOptions && $hasXss && $hasReferrer) {
        return true;
    }
    return "Missing headers: nosniff=" . ($hasNosniff?'Y':'N') . " frame=" . ($hasFrameOptions?'Y':'N');
});

// 2. Test SQL Injection Resistance (Eloquent Parameterized Queries)
runTest("SQL Injection Resistance on Department / Student Search", function() use ($kernel) {
    $maliciousPayload = "programming' OR '1'='1";
    $request = Request::create('/api/v1/departments/' . urlencode($maliciousPayload), 'GET');
    $response = $kernel->handle($request);
    
    if ($response->getStatusCode() === 404) {
        return true;
    }
    return "Status: " . $response->getStatusCode();
});

// 3. Test Unauthorized Administrative Mutation Protection
runTest("Unauthorized Access to Admin Student Creation (403 Forbidden)", function() use ($kernel) {
    $request = Request::create('/api/v1/admin/students', 'POST', [
        'full_name' => 'Fake Hacker Student',
        'national_id' => '99999999999999',
        'phone' => '01000000000',
        'department_id' => 1,
        'academic_year' => 1,
        'academic_phase' => 'بكالوريوس',
        'status' => 'مقيد',
    ]);
    $response = $kernel->handle($request);
    
    if ($response->getStatusCode() === 403) {
        return true;
    }
    return "Expected 403 Forbidden, got: " . $response->getStatusCode();
});

// 4. Test Unauthorized Leave Status Approval Protection
runTest("Unauthorized Leave Approval Interception", function() use ($kernel) {
    $request = Request::create('/api/v1/leaves/1/status', 'PUT', [
        'status' => 'موافق عليه'
    ]);
    $studentUser = App\Models\User::where('role', 'student')->first();
    if ($studentUser) {
        $request->setUserResolver(function() use ($studentUser) { return $studentUser; });
    }
    $response = $kernel->handle($request);
    
    if ($response->getStatusCode() === 403) {
        return true;
    }
    return "Expected 403, got: " . $response->getStatusCode();
});

// 5. Test Unauthorized Finance Payment Recording Protection
runTest("Unauthorized Payment Recording Interception", function() use ($kernel) {
    $request = Request::create('/api/v1/finance/payments', 'POST', [
        'student_code' => '202410101',
        'student_name' => 'أحمد محمود',
        'amount' => 5000,
        'payment_for' => 'مصروفات دراسية',
    ]);
    $studentUser = App\Models\User::where('role', 'student')->first();
    if ($studentUser) {
        $request->setUserResolver(function() use ($studentUser) { return $studentUser; });
    }
    $response = $kernel->handle($request);
    
    if ($response->getStatusCode() === 403) {
        return true;
    }
    return "Expected 403, got: " . $response->getStatusCode();
});

// 6. Test Password Hashing Compliance (Bcrypt cost factor)
runTest("Password Storage Security (BCrypt rounds >= 12)", function() {
    $user = App\Models\User::first();
    if (!$user) return "No user found";
    $info = password_get_info($user->password);
    if ($info['algoName'] === 'bcrypt' && $info['options']['cost'] >= 12) {
        return true;
    }
    return "Algo: " . $info['algoName'] . ", cost: " . ($info['options']['cost'] ?? 'N/A');
});

// 7. Test Mass Assignment Protection on Sensitive Attributes
runTest("Model Mass Assignment Protection (User Model)", function() {
    $user = new App\Models\User([
        'name' => 'Test User',
        'is_admin' => true,
        'remember_token' => 'hacked_token',
    ]);
    
    $attributes = $user->getAttributes();
    if (!isset($attributes['is_admin']) && !isset($attributes['remember_token'])) {
        return true;
    }
    return "Mass assignment vulnerability detected! Leaked keys: " . json_encode(array_keys($attributes));
});

// 8. Test Rate Limiter Middleware on Login Endpoint
runTest("Authentication Brute-Force Rate Limiting (Throttle Middleware)", function() use ($app) {
    // Check if throttle middleware is registered on auth/login route
    $routes = $app['router']->getRoutes();
    $loginRoute = $routes->getByName('login') ?: null;
    foreach ($routes as $route) {
        if ($route->uri() === 'api/v1/auth/login' && in_array('POST', $route->methods())) {
            $middleware = $route->gatherMiddleware();
            $hasThrottle = false;
            foreach ($middleware as $m) {
                if (str_contains($m, 'throttle:')) {
                    $hasThrottle = true;
                    break;
                }
            }
            if ($hasThrottle) return true;
            return "Route exists but lacks throttle middleware: " . json_encode($middleware);
        }
    }
    return "Route api/v1/auth/login not found";
});

// 9. Test Rate Limiter on Online Admissions & Contact Endpoints
runTest("Anti-Spam & Flooding Protection on Admissions and Contact", function() use ($app) {
    $routes = $app['router']->getRoutes();
    $foundAdmission = false;
    $foundContact = false;
    foreach ($routes as $route) {
        if ($route->uri() === 'api/v1/admission/apply') {
            foreach ($route->gatherMiddleware() as $m) {
                if (str_contains($m, 'throttle:')) $foundAdmission = true;
            }
        }
        if ($route->uri() === 'api/v1/contact') {
            foreach ($route->gatherMiddleware() as $m) {
                if (str_contains($m, 'throttle:')) $foundContact = true;
            }
        }
    }
    if ($foundAdmission && $foundContact) return true;
    return "Admission throttle: " . ($foundAdmission?'Y':'N') . ", Contact throttle: " . ($foundContact?'Y':'N');
});

// 10. Test Sensitive Information Leakage in Headers (X-Powered-By suppression)
runTest("Server Banner & Version Information Leakage Prevention", function() use ($kernel) {
    $request = Request::create('/api/v1/institute-info', 'GET');
    $response = $kernel->handle($request);
    
    if (!$response->headers->has('X-Powered-By')) {
        return true;
    }
    return "X-Powered-By header is exposed: " . $response->headers->get('X-Powered-By');
});

echo "\n--------------------------------------------------------\n";
echo "SUMMARY: {$passCount} / {$totalTests} Security Tests Passed Successfully!\n";
echo "--------------------------------------------------------\n";
