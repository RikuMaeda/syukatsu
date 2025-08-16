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
        Schema::create('companies', function (Blueprint $table) {
            $table->id();
            $table->string('name')->comment('企業名');
            $table->string('industry', 100)->nullable()->comment('業界');
            $table->string('website')->nullable()->comment('企業Webサイト');
            $table->text('description')->nullable()->comment('企業説明');
            $table->string('logo_url')->nullable()->comment('ロゴ画像URL');
            $table->string('employee_count', 50)->nullable()->comment('従業員数');
            $table->string('location')->nullable()->comment('本社所在地');
            $table->timestamps();

            // インデックス
            $table->index('name');
            $table->index('industry');
            
            // 全文検索インデックス（注意：MySQLの場合）
            $table->fullText(['name', 'description']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('companies');
    }
};