<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class CompanyUpdateRequest extends FormRequest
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
            'name' => ['sometimes', 'required', 'string', 'max:255'],
            'industry' => ['nullable', 'string', 'max:100'],
            'website' => ['nullable', 'url', 'max:255'],
            'description' => ['nullable', 'string'],
            'logo_url' => ['nullable', 'url', 'max:255'],
            'employee_count' => ['nullable', 'string', 'max:50'],
            'location' => ['nullable', 'string', 'max:255'],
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
            'name.required' => '企業名は必須です。',
            'name.max' => '企業名は255文字以内で入力してください。',
            'industry.max' => '業界は100文字以内で入力してください。',
            'website.url' => '有効なURLを入力してください。',
            'website.max' => 'WebサイトURLは255文字以内で入力してください。',
            'logo_url.url' => '有効なURLを入力してください。',
            'logo_url.max' => 'ロゴURLは255文字以内で入力してください。',
            'employee_count.max' => '従業員数は50文字以内で入力してください。',
            'location.max' => '所在地は255文字以内で入力してください。',
        ];
    }
}