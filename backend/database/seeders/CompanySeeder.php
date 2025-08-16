<?php

namespace Database\Seeders;

use App\Models\Company;
use Illuminate\Database\Seeder;

class CompanySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $companies = [
            [
                'name' => '株式会社ABC商事',
                'industry' => '商社',
                'website' => 'https://abc-trading.co.jp',
                'description' => '総合商社として幅広い分野でビジネスを展開。グローバルな事業基盤を持ち、新卒採用に積極的。',
                'employee_count' => '1000-4999名',
                'location' => '東京都千代田区',
            ],
            [
                'name' => 'XYZテクノロジー株式会社',
                'industry' => 'IT・ソフトウェア',
                'website' => 'https://xyz-tech.com',
                'description' => 'AI・IoT分野のリーディングカンパニー。最新技術を活用したソリューションを提供。',
                'employee_count' => '500-999名',
                'location' => '東京都渋谷区',
            ],
            [
                'name' => 'メガバンク東日本',
                'industry' => '金融・銀行',
                'website' => 'https://mega-bank.co.jp',
                'description' => '地域密着型の銀行として、個人・法人向けの金融サービスを幅広く展開。',
                'employee_count' => '5000名以上',
                'location' => '東京都丸の内',
            ],
            [
                'name' => 'グローバル製造株式会社',
                'industry' => 'メーカー・製造',
                'website' => 'https://global-mfg.co.jp',
                'description' => '自動車部品の製造・販売を手がける。世界各国に製造拠点を持つグローバル企業。',
                'employee_count' => '3000-4999名',
                'location' => '愛知県名古屋市',
            ],
            [
                'name' => '株式会社デジタルソリューションズ',
                'industry' => 'IT・ソフトウェア',
                'website' => 'https://digital-solutions.co.jp',
                'description' => 'DXコンサルティングとシステム開発を主力事業とする急成長企業。',
                'employee_count' => '100-299名',
                'location' => '東京都新宿区',
            ],
            [
                'name' => '日本食品株式会社',
                'industry' => '食品・飲料',
                'website' => 'https://nippon-foods.co.jp',
                'description' => '国内外で食品製造・販売を展開。健康志向の商品開発に注力。',
                'employee_count' => '1000-2999名',
                'location' => '大阪府大阪市',
            ],
            [
                'name' => '株式会社エデュケーションプラス',
                'industry' => '教育・人材',
                'website' => 'https://education-plus.co.jp',
                'description' => 'オンライン教育プラットフォームの運営と人材育成事業を展開。',
                'employee_count' => '300-499名',
                'location' => '東京都港区',
            ],
            [
                'name' => 'ライフサイエンス研究所',
                'industry' => '医薬・バイオ',
                'website' => 'https://lifescience-lab.co.jp',
                'description' => '創薬研究と医療機器開発を行う研究開発型企業。',
                'employee_count' => '500-999名',
                'location' => '神奈川県横浜市',
            ],
        ];

        foreach ($companies as $company) {
            Company::create($company);
        }
    }
}