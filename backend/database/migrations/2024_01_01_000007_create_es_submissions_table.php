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
        Schema::create('es_submissions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade')->comment('ユーザーID');
            $table->foreignId('company_id')->constrained()->onDelete('cascade')->comment('企業ID');
            $table->foreignId('user_company_id')->constrained('user_companies')->onDelete('cascade')->comment('ユーザー企業管理ID');
            $table->foreignId('template_id')->nullable()->constrained('es_templates')->onDelete('set null')->comment('使用テンプレートID');
            $table->string('title')->comment('ES項目名');
            $table->text('content')->comment('ES内容');
            $table->unsignedInteger('character_count')->default(0)->comment('文字数');
            $table->enum('status', ['draft', 'submitted', 'passed', 'failed'])->default('draft')->comment('ステータス');
            $table->timestamp('submitted_at')->nullable()->comment('提出日時');
            $table->timestamp('deadline')->nullable()->comment('締切日時');
            $table->timestamps();

            // インデックス
            $table->index('user_id');
            $table->index('company_id');
            $table->index('user_company_id');
            $table->index('template_id');
            $table->index('status');
            $table->index('deadline');
            $table->index(['user_id', 'deadline']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('es_submissions');
    }
};