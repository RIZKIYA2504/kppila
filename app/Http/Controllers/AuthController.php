<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;

class AuthController extends Controller
{
    // Tampilkan halaman login
    public function showLogin()
    {
        return Inertia::render('Auth/Login');
    }

    // Proses login
    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        if (Auth::attempt($request->only('email', 'password'))) {
            return redirect()->route('dashboard');
        }

        return back()->withErrors([
            'email' => 'Email atau password salah!',
        ]);
    }

    // Tampilkan halaman register
    public function showRegister()
    {
        return Inertia::render('Auth/Register');
    }

    // Proses register
   public function register(Request $request)
{
    $request->validate([
        'name' => 'required',
        'email' => 'required|email|unique:users',
        'password' => 'required|min:6|confirmed',
        'role' => 'required|in:admin,user', // ← tambahkan ini
    ]);

    User::create([
        'name' => $request->name,
        'email' => $request->email,
        'password' => Hash::make($request->password),
        'role' => $request->role, // ← tambahkan ini
    ]);

    Auth::attempt($request->only('email', 'password'));
    return redirect()->route('dashboard');
}

    // Logout
    public function logout()
    {
        Auth::logout();
        return redirect()->route('login');
    }
    // Ganti password
public function updatePassword(Request $request)
{
    $request->validate([
        'current_password' => 'required',
        'password' => 'required|min:6|confirmed',
    ]);

    if (!Hash::check($request->current_password, auth()->user()->password)) {
        return back()->withErrors([
            'current_password' => 'Password lama tidak sesuai!',
        ]);
    }

    auth()->user()->update([
        'password' => Hash::make($request->password),
    ]);

    return back();
}
// Update profile
public function updateProfile(Request $request)
{
    $request->validate([
        'name' => 'required',
        'email' => 'required|email|unique:users,email,' . auth()->id(),
    ]);

    auth()->user()->update([
        'name' => $request->name,
        'email' => $request->email,
    ]);

    return back();
}
}