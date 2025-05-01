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
            $table->string('customer_name');
            $table->unsignedBigInteger('total_price')->default(0);
            $table->enum('order_status', ['waiting', 'preparing', 'ready', 'completed', 'canceled'])->default('waiting');
            $table->enum('payment_status', ['pending', 'paid', 'canceled'])->default('pending');
            $table->timestamp('compeleted_at')->nullable()->default(null);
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
