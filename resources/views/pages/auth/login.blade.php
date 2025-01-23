@extends('layout.auth')
@section('title', 'Login - ' . env('APP_NAME'))

@section('content')
    <main class="max-w-96 mx-auto mt-20 bg-white rounded-lg border-t-2 border-green-600 shadow-sm">
        <h1 class="text-gray-600 font-medium text-lg p-6 border-b border-gray-100">Login</h1>
        <form action="{{ route("auth.login") }}" method="POST" class="p-6">
            @if ($errors->any())
                <p class="p-4 bg-red-300 text-red-500 mb-5">{{ $errors->first() }}</p>
            @endif
            @csrf
            @method('POST')
            <x-forms.input type="text" label="Username" name="username" required=true />
            <x-forms.input type="password" label="Password" name="password" required=true />
            <div class="mb-5">
                <input type="checkbox" name="remember" id="remember-me" class="align-middle w-4 h-4 border border-gray-300 rounded bg-gray-50 focus:ring-3 focus:ring-blue-300">
                <label for="remember-me" class="text-sm ms-2 font-medium align-middle text-gray-700">Remember me</label>
            </div>
            <button class="block w-full rounded-lg bg-green-500 text-center text-white p-2.5 font-medium">Login</button>
        </form>
    </main>
@endsection