<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Builder;

class UserCompany extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'company_id',
        'rank',
        'status',
        'tags',
        'mypage_url',
        'mypage_id',
        'mypage_password',
        'notes',
        'applied_at',
    ];

    protected $casts = [
        'tags' => 'array',
        'applied_at' => 'datetime',
        'mypage_password' => 'encrypted',
    ];

    /**
     * ユーザーへの関係
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    /**
     * 企業への関係
     */
    public function company()
    {
        return $this->belongsTo(Company::class);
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
     * 志望度ランクフィルタスコープ
     */
    public function scopeByRank(Builder $query, string $rank): Builder
    {
        return $query->where('rank', $rank);
    }

    /**
     * 選考状況フィルタスコープ
     */
    public function scopeByStatus(Builder $query, string $status): Builder
    {
        return $query->where('status', $status);
    }

    /**
     * タグフィルタスコープ
     */
    public function scopeByTag(Builder $query, string $tag): Builder
    {
        return $query->whereJsonContains('tags', $tag);
    }

    /**
     * ユーザーでフィルタするスコープ
     */
    public function scopeForUser(Builder $query, int $userId): Builder
    {
        return $query->where('user_id', $userId);
    }
}