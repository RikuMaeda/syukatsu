<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Builder;

class Company extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'industry',
        'website',
        'description',
        'logo_url',
        'employee_count',
        'location',
    ];

    /**
     * ユーザー企業関連への関係
     */
    public function userCompanies()
    {
        return $this->hasMany(UserCompany::class);
    }

    /**
     * イベントへの関係
     */
    public function events()
    {
        return $this->hasMany(Event::class);
    }

    /**
     * タスクへの関係
     */
    public function tasks()
    {
        return $this->hasMany(Task::class);
    }

    /**
     * ES提出への関係
     */
    public function esSubmissions()
    {
        return $this->hasMany(EsSubmission::class);
    }

    /**
     * 検索スコープ
     */
    public function scopeSearch(Builder $query, string $search): Builder
    {
        return $query->where(function ($query) use ($search) {
            $query->where('name', 'like', "%{$search}%")
                  ->orWhere('industry', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%")
                  ->orWhere('location', 'like', "%{$search}%");
        });
    }

    /**
     * 業界フィルタスコープ
     */
    public function scopeByIndustry(Builder $query, string $industry): Builder
    {
        return $query->where('industry', $industry);
    }

    /**
     * 従業員数フィルタスコープ
     */
    public function scopeByEmployeeCount(Builder $query, string $employeeCount): Builder
    {
        return $query->where('employee_count', $employeeCount);
    }

    /**
     * 地域フィルタスコープ
     */
    public function scopeByLocation(Builder $query, string $location): Builder
    {
        return $query->where('location', 'like', "%{$location}%");
    }
}