<?php

namespace Database\Seeders;

use App\Models\Kategoria;
use App\Models\Recept;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        User::factory(10)->create();

        User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@example.com',
        ]);

        Kategoria::factory()->createMany([
            ['nev' => 'főétel'],
            ['nev' => 'leves'],
            ['nev' => 'édesség'],
            ['nev' => 'saláta'],
        ]);

        Recept::factory()->create([
            'nev' => 'Rántott hús',
            'kat_id' => 1,
            'kep_eleresi_ut' => "https://production.streetkitchen-cdn.com/bekebeli-rantott-hus-1-qUPxNc.webp",
            'leiras' => 'rántott csirkemell filé XD'
        ]);
    }
}
