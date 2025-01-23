<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no">
        <title>@yield('title')</title>
        <link rel="stylesheet" href="/assets/css/style.css">
        @vite(["resources/css/app.css", "resources/js/app.js"])
        @stack('styles')
    </head>
    <body class="antialiased font-outfit bg-gray-50">
        @yield('content')
        @stack('scripts')
    </body>
</html>