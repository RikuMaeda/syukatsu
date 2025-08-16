<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CompanyController;
use App\Http\Controllers\Api\UserCompanyController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

// 認証不要のルート
Route::prefix('auth')->group(function () {
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login', [AuthController::class, 'login']);
});

// 認証必要のルート
Route::middleware('auth:sanctum')->group(function () {
    // 認証関連
    Route::prefix('auth')->group(function () {
        Route::get('/user', [AuthController::class, 'user']);
        Route::post('/logout', [AuthController::class, 'logout']);
        Route::post('/logout-all', [AuthController::class, 'logoutAll']);
    });

    // 企業管理 API
    Route::apiResource('companies', CompanyController::class);
    Route::get('companies-industries', [CompanyController::class, 'industries']);
    Route::get('companies-employee-counts', [CompanyController::class, 'employeeCounts']);
    
    // ユーザー企業管理 API
    Route::apiResource('user-companies', UserCompanyController::class);
    Route::get('user-companies-stats', [UserCompanyController::class, 'stats']);
    
    // イベント・スケジュール API（今後実装）
    Route::apiResource('events', EventController::class);
    
    // タスク管理 API（今後実装）
    Route::apiResource('tasks', TaskController::class);
    
    // ESテンプレート API（今後実装）
    Route::apiResource('es-templates', EsTemplateController::class);
    
    // ES提出管理 API（今後実装）
    Route::apiResource('es-submissions', EsSubmissionController::class);
});

// ヘルスチェック
Route::get('/health', function () {
    return response()->json([
        'success' => true,
        'message' => 'API is running',
        'timestamp' => now(),
    ]);
});