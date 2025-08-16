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
        Schema::create('tasks', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade')->comment('ユーザーID');
            $table->foreignId('company_id')->nullable()->constrained()->onDelete('set null')->comment('企業ID');
            $table->foreignId('user_company_id')->nullable()->constrained('user_companies')->onDelete('set null')->comment('ユーザー企業管理ID');
            $table->string('title')->comment('タスク名');
            $table->text('description')->nullable()->comment('詳細説明');
            $table->enum('priority', ['high', 'medium', 'low'])->default('medium')->comment('優先度');
            $table->enum('status', ['pending', 'in_progress', 'completed', 'cancelled'])->default('pending')->comment('ステータス');
            $table->timestamp('due_date')->nullable()->comment('期限');
            $table->timestamp('completed_at')->nullable()->comment('完了日時');
            $table->timestamps();

            // インデックス
            $table->index('user_id');
            $table->index('company_id');
            $table->index('user_company_id');
            $table->index('priority');
            $table->index('status');
            $table->index('due_date');
            $table->index(['user_id', 'priority', 'due_date']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('tasks');
    }
};