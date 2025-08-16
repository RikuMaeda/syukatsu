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
        Schema::create('es_templates', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade')->comment('ユーザーID');
            $table->enum('type', [
                'motivation',     // 志望動機
                'self_pr',        // 自己PR
                'student_life',   // 学生時代頑張ったこと（ガクチカ）
                'career_plan',    // キャリアプラン
                'strength',       // 強み・長所
                'weakness',       // 弱み・短所
                'reason_choice',  // 選択理由
                'other'           // その他
            ])->comment('テンプレート種別');
            $table->string('title')->comment('タイトル');
            $table->text('content')->comment('内容');
            $table->unsignedInteger('character_count')->default(0)->comment('文字数');
            $table->boolean('is_default')->default(false)->comment('デフォルトテンプレートフラグ');
            $table->timestamps();

            // インデックス
            $table->index('user_id');
            $table->index('type');
            $table->index(['user_id', 'type']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('es_templates');
    }
};