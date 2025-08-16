<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'name',
        'email',
        'password',
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var array<int, string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'email_verified_at' => 'datetime',
        'password' => 'hashed',
    ];

    /**
     * ユーザーが管理する企業との関係
     */
    public function userCompanies()
    {
        return $this->hasMany(UserCompany::class);
    }

    /**
     * ユーザーのイベントとの関係
     */
    public function events()
    {
        return $this->hasMany(Event::class);
    }

    /**
     * ユーザーのタスクとの関係
     */
    public function tasks()
    {
        return $this->hasMany(Task::class);
    }

    /**
     * ユーザーのESテンプレートとの関係
     */
    public function esTemplates()
    {
        return $this->hasMany(EsTemplate::class);
    }

    /**
     * ユーザーのES提出との関係
     */
    public function esSubmissions()
    {
        return $this->hasMany(EsSubmission::class);
    }

    /**
     * ユーザーのニュースレター配信履歴との関係
     */
    public function userNewsletters()
    {
        return $this->hasMany(UserNewsletter::class);
    }
}