<?php

namespace App\Http\Controllers\Web\Cashier;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\UserActivity;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class AuthController extends Controller
{
    public function showLogin()
    {
        return Inertia::render('Cashier/Auth/Login');
    }

    public function login(Request $request)
    {
        $fields = $request->validate([
            'username' => 'required|string',
            'password' => 'required|string'
        ]);

        $user = User::where('username', $fields['username'])->first();
        if (!$user || $user->role !== 'cashier')
            return back()->withErrors(['username' => 'Username yang anda masukkan salah']);

        if (!Auth::attempt($fields, $request->has('remember')))
            return back()->withErrors(['username' => 'Kata sandi yang anda masukkan salah']);

        UserActivity::info($user, "Login");

        return to_route('cashier.index');
    }

    public function logout(Request $request)
    {
        UserActivity::info($request->user(), "Logout");

        Auth::logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return to_route('cashier.login');
    }
}
