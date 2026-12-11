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

        // Kategóriák feltöltése factory nélkül
        $kategoriak = ['főétel', 'leves', 'édesség', 'saláta'];
        foreach ($kategoriak as $nev) {
            Kategoria::create(['nev' => $nev]);
        }
    }
}
