<?php

use Illuminate\Support\Facades\Broadcast;

Broadcast::channel('order.{id}', function ($user, $id) {
    return true;
});