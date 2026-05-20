<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\AuthController;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

// Halaman Login
Route::get('/login', [AuthController::class, 'showLogin'])->name('login');
Route::post('/login', [AuthController::class, 'login']);

// Halaman Register
Route::get('/register', [AuthController::class, 'showRegister'])->name('register');
Route::post('/register', [AuthController::class, 'register']);

// Logout
Route::post('/logout', [AuthController::class, 'logout'])->name('logout');

// Dashboard (harus login dulu)
Route::get('/', function () {
    $usersByRole = \App\Models\User::selectRaw('role, count(*) as total')
        ->groupBy('role')
        ->get();

    return Inertia::render('Dashboard', [
        'auth' => [
            'user' => Auth::user()
        ],
        'usersByRole' => $usersByRole,
    ]);

})->name('dashboard')->middleware('auth');

// Route::get('/profile', function () {
//     return Inertia::render('Profile', [
//         'auth' => [
//             'user' => auth()->user()
//         ]
//     ]);
// })->middleware('auth')->name('profile');

Route::post('/profile/password', [AuthController::class, 'updatePassword'])->middleware('auth');
Route::post('/profile/update', [AuthController::class, 'updateProfile'])->middleware('auth');
Route::get('/', function () {
    return Inertia::render('Dashboard', [
        'auth' => [
            'user' => Auth::user()
        ],
        'totalUsers' => \App\Models\User::count(),
        'usersByRole' => \App\Models\User::select('role', DB::raw('count(*) as total'))
            ->groupBy('role')
            ->get(),
    ]);
})->name('dashboard')->middleware('auth');