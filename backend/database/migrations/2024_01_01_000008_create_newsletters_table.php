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
        Schema::create('newsletters', function (Blueprint $table) {
            $table->id();
            $table->string('title')->comment('タイトル');
            $table->text('content')->comment('内容');
            $table->enum('type', ['general', 'reminder', 'tips', 'announcement'])->default('general')->comment('種別');
            $table->json('target_users')->nullable()->comment('配信対象ユーザー条件');
            $table->timestamp('scheduled_at')->nullable()->comment('配信予定日時');
            $table->timestamp('sent_at')->nullable()->comment('配信日時');
            $table->timestamps();

            // インデックス
            $table->index('type');
            $table->index('scheduled_at');
            $table->index('sent_at');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('newsletters');
    }
};