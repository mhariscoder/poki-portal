<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class UserModule extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = ['user_id', 'company_id', 'module_id'];

    public function activeModule()
    {
        return $this->belongsTo('\App\Models\Module', 'module_id', 'id')->where('status', 1);
    }
}
