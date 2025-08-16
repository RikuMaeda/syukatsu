<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UserCompanyStoreRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array|string>
     */
    public function rules(): array
    {
        return [
            'company_id' => [
                'required',
                'exists:companies,id',
                Rule::unique('user_companies')->where(function ($query) {
                    return $query->where('user_id', $this->user()->id);
                }),
            ],
            'rank' => ['required', 'in:S,A,B,C'],
            'status' => [
                'required',
                'in:interested,entry_planned,entry_completed,document_review,interview_1st,interview_2nd,interview_final,offer_received,offer_accepted,rejected,withdrawn'
            ],
            'tags' => ['nullable', 'array'],
            'tags.*' => ['string', 'max:50'],
            'mypage_url' => ['nullable', 'url', 'max:255'],
            'mypage_id' => ['nullable', 'string', 'max:255'],
            'mypage_password' => ['nullable', 'string', 'max:255'],
            'notes' => ['nullable', 'string'],
            'applied_at' => ['nullable', 'date'],
        ];
    }

    /**
     * Get the validation messages that apply to the request.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'company_id.required' => '企業を選択してください。',
            'company_id.exists' => '選択された企業が存在しません。',
            'company_id.unique' => 'この企業は既に追加されています。',
            'rank.required' => '志望度ランクを選択してください。',
            'rank.in' => '志望度ランクはS, A, B, Cのいずれかを選択してください。',
            'status.required' => '選考状況を選択してください。',
            'status.in' => '有効な選考状況を選択してください。',
            'tags.array' => 'タグは配列形式で入力してください。',
            'tags.*.string' => 'タグは文字列で入力してください。',
            'tags.*.max' => 'タグは50文字以内で入力してください。',
            'mypage_url.url' => '有効なURLを入力してください。',
            'mypage_url.max' => 'マイページURLは255文字以内で入力してください。',
            'mypage_id.max' => 'マイページIDは255文字以内で入力してください。',
            'mypage_password.max' => 'マイページパスワードは255文字以内で入力してください。',
            'applied_at.date' => '有効な日付を入力してください。',
        ];
    }
}