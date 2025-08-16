<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\UserCompanyStoreRequest;
use App\Http\Requests\UserCompanyUpdateRequest;
use App\Http\Resources\UserCompanyResource;
use App\Models\UserCompany;
use Illuminate\Http\Request;
use Illuminate\Http\Response;

class UserCompanyController extends Controller
{
    /**
     * ユーザー企業管理一覧取得
     */
    public function index(Request $request)
    {
        $query = UserCompany::with(['company'])
            ->forUser($request->user()->id);

        // 志望度ランクフィルタ
        if ($request->filled('rank')) {
            $query->byRank($request->rank);
        }

        // 選考状況フィルタ
        if ($request->filled('status')) {
            $query->byStatus($request->status);
        }

        // タグフィルタ
        if ($request->filled('tag')) {
            $query->byTag($request->tag);
        }

        // 企業名検索
        if ($request->filled('search')) {
            $query->whereHas('company', function ($q) use ($request) {
                $q->search($request->search);
            });
        }

        // ソート
        $sortBy = $request->get('sort_by', 'created_at');
        $sortOrder = $request->get('sort_order', 'desc');
        
        if ($sortBy === 'company_name') {
            $query->join('companies', 'user_companies.company_id', '=', 'companies.id')
                  ->orderBy('companies.name', $sortOrder)
                  ->select('user_companies.*');
        } else {
            $query->orderBy($sortBy, $sortOrder);
        }

        // ページネーション
        $perPage = $request->get('per_page', 20);
        $userCompanies = $query->paginate($perPage);

        return UserCompanyResource::collection($userCompanies);
    }

    /**
     * ユーザー企業管理詳細取得
     */
    public function show(UserCompany $userCompany)
    {
        $this->authorize('view', $userCompany);

        $userCompany->load(['company']);

        return new UserCompanyResource($userCompany);
    }

    /**
     * ユーザー企業管理作成
     */
    public function store(UserCompanyStoreRequest $request)
    {
        $userCompany = UserCompany::create([
            'user_id' => $request->user()->id,
            ...$request->validated(),
        ]);

        $userCompany->load(['company']);

        return response()->json([
            'success' => true,
            'data' => new UserCompanyResource($userCompany),
            'message' => '企業を追加しました。',
        ], Response::HTTP_CREATED);
    }

    /**
     * ユーザー企業管理更新
     */
    public function update(UserCompanyUpdateRequest $request, UserCompany $userCompany)
    {
        $this->authorize('update', $userCompany);

        $userCompany->update($request->validated());
        $userCompany->load(['company']);

        return response()->json([
            'success' => true,
            'data' => new UserCompanyResource($userCompany),
            'message' => '企業情報を更新しました。',
        ]);
    }

    /**
     * ユーザー企業管理削除
     */
    public function destroy(UserCompany $userCompany)
    {
        $this->authorize('delete', $userCompany);

        $userCompany->delete();

        return response()->json([
            'success' => true,
            'message' => '企業を削除しました。',
        ]);
    }

    /**
     * 統計情報取得
     */
    public function stats(Request $request)
    {
        $userId = $request->user()->id;

        $stats = [
            'total' => UserCompany::forUser($userId)->count(),
            'by_rank' => UserCompany::forUser($userId)
                ->selectRaw('rank, COUNT(*) as count')
                ->groupBy('rank')
                ->pluck('count', 'rank'),
            'by_status' => UserCompany::forUser($userId)
                ->selectRaw('status, COUNT(*) as count')
                ->groupBy('status')
                ->pluck('count', 'status'),
        ];

        return response()->json([
            'success' => true,
            'data' => $stats,
        ]);
    }
}