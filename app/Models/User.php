<?php

namespace App\Models;

use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Contracts\Auth\CanResetPassword;
use App\Providers\Passport;
use Laravel\Passport\HasApiTokens;
use App\Traits\CreatedUpdatedBy;
use Illuminate\Database\Eloquent\SoftDeletes;

class User extends Authenticatable implements CanResetPassword
{
    use SoftDeletes, Notifiable, HasApiTokens, CreatedUpdatedBy; // update this line

    function getLoginStatusAttribute()
    {
        return count(User::find($this->id)->tokens);
    }

    protected $appends = ['login_status', 'balance'];
    /**
     * The attributes that are mass assignable.
     *
     * @var array
     */
    protected $fillable = [

        'name', 'email', 'password',  'mobile', 'sms_mobile', 'address', 'user_type',
        'car',
        'tenant_name',
        'tenant_mobile',
        'tenant_car',
        'tenant_two_name',
        'tenant_two_mobile',
        'tenant_two_car',
        'company_id',
        'vendor_id',
        'is_super_admin'
    ];

    /**
     * The attributes that should be hidden for arrays.
     *
     * @var array
     */
    protected $hidden = [
        'password', 'remember_token',
    ];

    /**
     * The attributes that should be cast to native types.
     *
     * @var array
     */
    protected $casts = [
        'email_verified_at' => 'datetime',
    ];

    public function getBalanceAttribute()
    {

    }

    public function userModule()
    {
        return $this->hasMany('App\Models\UserModule', 'user_id');
    }

    public function company()
    {
        return $this->belongsTo('App\Models\Company', 'company_id');
    }

    public function vendor()
    {
        return $this->belongsTo('App\Models\Vendor', 'vendor_id');
    }

    public function getCreatedAtAttribute()
    {
        return \Carbon\Carbon::parse($this->attributes['created_at'])->format('Y-m-d H:i:s');
    }
}
