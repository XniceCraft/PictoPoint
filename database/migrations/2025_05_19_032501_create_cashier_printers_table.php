<?php

use App\Models\User;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('cashier_printers', function (Blueprint $table) {
            $table->id();
            $table->foreignIdFor(User::class, 'cashier_id')->constrained()->cascadeOnDelete();
            $table->unsignedInteger('printer_id')->unique();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('cashier_printers');
    }
};
