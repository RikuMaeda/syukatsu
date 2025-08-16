<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\CompanyStoreRequest;
use App\Http\Requests\CompanyUpdateRequest;
use App\Http\Resources\CompanyResource;
use App\Models\Company;
use Illuminate\Http\Request;
use Illuminate\Http\Response;

class CompanyController extends Controller
{
    /**
     * 企業一覧取得
     */
    public function index(Request $request)
    {
        $query = Company::query();

        // 検索
        if ($request->filled('search')) {
            $query->search($request->search);
        }

        // 業界フィルタ
        if ($request->filled('industry')) {
            $query->byIndustry($request->industry);
        }

        // 従業員数フィルタ
        if ($request->filled('employee_count')) {
            $query->byEmployeeCount($request->employee_count);
        }

        // 地域フィルタ
        if ($request->filled('location')) {
            $query->byLocation($request->location);
        }

        // ソート
        $sortBy = $request->get('sort_by', 'name');
        $sortOrder = $request->get('sort_order', 'asc');
        $query->orderBy($sortBy, $sortOrder);

        // ページネーション
        $perPage = $request->get('per_page', 20);
        $companies = $query->paginate($perPage);

        return CompanyResource::collection($companies);
    }

    /**
     * 企業詳細取得
     */
    public function show(Company $company)
    {
        return new CompanyResource($company);
    }

    /**
     * 企業作成
     */
    public function store(CompanyStoreRequest $request)
    {
        $company = Company::create($request->validated());

        return response()->json([
            'success' => true,
            'data' => new CompanyResource($company),
            'message' => '企業を作成しました。',
        ], Response::HTTP_CREATED);
    }

    /**
     * 企業更新
     */
    public function update(CompanyUpdateRequest $request, Company $company)
    {
        $company->update($request->validated());

        return response()->json([
            'success' => true,
            'data' => new CompanyResource($company),
            'message' => '企業情報を更新しました。',
        ]);
    }

    /**
     * 企業削除
     */
    public function destroy(Company $company)
    {
        $company->delete();

        return response()->json([
            'success' => true,
            'message' => '企業を削除しました。',
        ]);
    }

    /**
     * 業界一覧取得
     */
    public function industries()
    {
        $industries = Company::whereNotNull('industry')
            ->distinct()
            ->pluck('industry')
            ->sort()
            ->values();

        return response()->json([
            'success' => true,
            'data' => $industries,
        ]);
    }

    /**
     * 従業員数一覧取得
     */
    public function employeeCounts()
    {
        $employeeCounts = Company::whereNotNull('employee_count')
            ->distinct()
            ->pluck('employee_count')
            ->sort()
            ->values();

        return response()->json([
            'success' => true,
            'data' => $employeeCounts,
        ]);
    }
}