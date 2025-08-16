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
        Schema::create('events', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade')->comment('ユーザーID');
            $table->foreignId('company_id')->nullable()->constrained()->onDelete('set null')->comment('企業ID');
            $table->foreignId('user_company_id')->nullable()->constrained('user_companies')->onDelete('set null')->comment('ユーザー企業管理ID');
            $table->enum('type', [
                'company_info',        // 企業説明会
                'internship',          // インターンシップ
                'interview',           // 面接
                'group_discussion',    // グループディスカッション
                'aptitude_test',       // 適性検査
                'es_deadline',         // ES締切
                'result_announcement', // 結果発表
                'other'                // その他
            ])->comment('イベント種別');
            $table->string('title')->comment('タイトル');
            $table->text('description')->nullable()->comment('詳細説明');
            $table->timestamp('start_datetime')->comment('開始日時');
            $table->timestamp('end_datetime')->nullable()->comment('終了日時');
            $table->string('location')->nullable()->comment('場所');
            $table->boolean('is_online')->default(false)->comment('オンライン開催フラグ');
            $table->string('meeting_url')->nullable()->comment('オンライン会議URL');
            $table->json('reminder_settings')->nullable()->comment('リマインダー設定');
            $table->enum('status', ['scheduled', 'completed', 'cancelled'])->default('scheduled')->comment('ステータス');
            $table->enum('result', ['passed', 'failed', 'pending', 'not_applicable'])->nullable()->comment('結果');
            $table->text('notes')->nullable()->comment('メモ・振り返り');
            $table->timestamps();

            // インデックス
            $table->index('user_id');
            $table->index('company_id');
            $table->index('user_company_id');
            $table->index('type');
            $table->index('start_datetime');
            $table->index('status');
            $table->index(['user_id', 'start_datetime']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('events');
    }
};