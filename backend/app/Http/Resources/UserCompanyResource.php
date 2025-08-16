<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class UserCompanyResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'user_id' => $this->user_id,
            'company_id' => $this->company_id,
            'rank' => $this->rank,
            'status' => $this->status,
            'tags' => $this->tags,
            'mypage_url' => $this->mypage_url,
            'mypage_id' => $this->mypage_id,
            // パスワードは暗号化されているので表示時は除外
            'notes' => $this->notes,
            'applied_at' => $this->applied_at,
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
            
            // 関連データ
            'company' => new CompanyResource($this->whenLoaded('company')),
            
            // 統計情報（必要な場合のみ）
            'events_count' => $this->whenCounted('events'),
            'tasks_count' => $this->whenCounted('tasks'),
            'es_submissions_count' => $this->whenCounted('esSubmissions'),
        ];
    }
}