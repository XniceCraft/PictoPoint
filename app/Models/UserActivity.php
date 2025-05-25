<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class UserActivity extends Model
{
    protected $fillable = ['message'];

    public static function info(User $user, $message) {
        self::create([
            'message' => "[{$user->name}] - $message"
        ]);
    }
}
