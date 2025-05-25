<?php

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
        Schema::create('orders', function (Blueprint $table) {
            $table->id();
            $table->string('order_code', 50)->unique();
            $table->unsignedBigInteger('subtotal');
            $table->unsignedBigInteger('total');
            $table->enum('order_status', ['waiting_payment', 'waiting_confirm', 'preparing', 'ready', 'completed', 'canceled'])->default('waiting_payment');
            $table->enum('payment_status', ['pending', 'paid', 'canceled'])->default('pending');
            $table->string('notes', 255)->nullable()->default(null);
            $table->timestamp('expired_at')->nullable()->default(null);
            $table->timestamp('completed_at')->nullable()->default(null);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('orders');
    }
};
