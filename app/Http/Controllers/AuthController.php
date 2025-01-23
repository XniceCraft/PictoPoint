<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AuthController extends Controller
{
    public function showLogin() {
        return view("pages.auth.login");
    }

    public function login(Request $request) {
        $credentials = $request->validate(
            [
                "username" => "required|string",
                "password" => "required|string"
            ]
        );
        if (Auth::attempt($credentials, $request->has("remember"))) {
            $request->session()->regenerate();
            return redirect()->route(Auth::user()->role === "admin" ? "admin.dashboard" : "cashier.dashboard");
        }
        
        return back()->withErrors([
            'auth' => 'Kredensial tidak valid',
        ]);
    }

    public function logout(Request $request) {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();
        return redirect()->route("login");
    }
}
