<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class CompanyResource extends JsonResource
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
            'name' => $this->name,
            'industry' => $this->industry,
            'website' => $this->website,
            'description' => $this->description,
            'logo_url' => $this->logo_url,
            'employee_count' => $this->employee_count,
            'location' => $this->location,
            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
            
            // 統計情報（必要な場合のみ）
            'user_companies_count' => $this->whenCounted('userCompanies'),
            'events_count' => $this->whenCounted('events'),
            'tasks_count' => $this->whenCounted('tasks'),
        ];
    }
}