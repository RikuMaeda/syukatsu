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
        Schema::create('user_newsletters', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade')->comment('ユーザーID');
            $table->foreignId('newsletter_id')->constrained()->onDelete('cascade')->comment('メールマガジンID');
            $table->timestamp('sent_at')->comment('送信日時');
            $table->timestamp('opened_at')->nullable()->comment('開封日時');
            $table->timestamp('clicked_at')->nullable()->comment('クリック日時');
            $table->timestamps();

            // インデックス
            $table->unique(['user_id', 'newsletter_id']);
            $table->index('user_id');
            $table->index('newsletter_id');
            $table->index('sent_at');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('user_newsletters');
    }
};