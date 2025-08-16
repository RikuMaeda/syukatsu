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
        Schema::create('user_companies', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade')->comment('ユーザーID');
            $table->foreignId('company_id')->constrained()->onDelete('cascade')->comment('企業ID');
            $table->enum('rank', ['S', 'A', 'B', 'C'])->default('C')->comment('志望度ランク');
            $table->enum('status', [
                'interested',      // 興味あり
                'entry_planned',   // エントリー予定
                'entry_completed', // エントリー済み
                'document_review', // 書類選考中
                'interview_1st',   // 一次面接
                'interview_2nd',   // 二次面接
                'interview_final', // 最終面接
                'offer_received',  // 内定
                'offer_accepted',  // 内定承諾
                'rejected',        // 不合格
                'withdrawn'        // 辞退
            ])->default('interested')->comment('選考状況');
            $table->json('tags')->nullable()->comment('タグ（第一志望, 練習企業, 滑り止めなど）');
            $table->string('mypage_url')->nullable()->comment('採用マイページURL');
            $table->string('mypage_id')->nullable()->comment('マイページID');
            $table->string('mypage_password')->nullable()->comment('マイページパスワード（暗号化）');
            $table->text('notes')->nullable()->comment('メモ');
            $table->timestamp('applied_at')->nullable()->comment('エントリー日時');
            $table->timestamps();

            // インデックス
            $table->unique(['user_id', 'company_id']);
            $table->index('user_id');
            $table->index('company_id');
            $table->index('rank');
            $table->index('status');
            $table->index('applied_at');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('user_companies');
    }
};