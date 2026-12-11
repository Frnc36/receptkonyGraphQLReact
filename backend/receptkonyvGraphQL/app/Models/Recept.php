<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable(['nev', 'kat_id', 'kep_eleresi_ut', 'leiras'])]
class Recept extends Model
{
    public function kategoria(): BelongsTo
    {
        return $this->belongsTo(Kategoria::class, 'kat_id');
    }
}
