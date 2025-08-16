<?php

namespace App\Policies;

use App\Models\User;
use App\Models\UserCompany;
use Illuminate\Auth\Access\HandlesAuthorization;

class UserCompanyPolicy
{
    use HandlesAuthorization;

    /**
     * ユーザー企業を表示する権限があるかどうかを判定
     */
    public function view(User $user, UserCompany $userCompany): bool
    {
        return $user->id === $userCompany->user_id;
    }

    /**
     * ユーザー企業を更新する権限があるかどうかを判定
     */
    public function update(User $user, UserCompany $userCompany): bool
    {
        return $user->id === $userCompany->user_id;
    }

    /**
     * ユーザー企業を削除する権限があるかどうかを判定
     */
    public function delete(User $user, UserCompany $userCompany): bool
    {
        return $user->id === $userCompany->user_id;
    }
}