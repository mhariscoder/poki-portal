<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

Route::post('login', 'App\Http\Controllers\API\UserController@login');
Route::post('register', 'App\Http\Controllers\API\UserController@register');
Route::post('verifyemail', 'App\Http\Controllers\API\UserController@verifyEmail');
Route::post('verifytoken', 'App\Http\Controllers\API\UserController@verifyToken');


Route::group([
    // 'namespace' => 'Auth',
    // 'middleware' => 'api',
    'prefix' => 'password'
], function () {
    Route::post('create', 'App\Http\Controllers\API\PasswordResetController@create');
    Route::get('find/{token}', 'App\Http\Controllers\API\PasswordResetController@find');
    Route::post('reset', 'App\Http\Controllers\API\PasswordResetController@reset');
});


Route::middleware('auth:api')->get('/user', function (Request $request) {
    return $request->user();
});
Route::group(['middleware' => ['json.response', 'auth:api']], function () {
    Route::get('logout', 'App\Http\Controllers\API\UserController@logout');
    Route::post('updatedetails', 'App\Http\Controllers\API\UserController@update_details');
    Route::get('whoami', 'App\Http\Controllers\API\UserController@whoami');
    Route::get('users', 'App\Http\Controllers\API\UserController@list');
    Route::get('user/{id}', 'App\Http\Controllers\API\UserController@user_by_id');
    Route::get('statics', 'App\Http\Controllers\API\UserController@statics');
    Route::post('changeuser', 'App\Http\Controllers\API\UserController@changeUser');
    Route::put('user', 'App\Http\Controllers\API\UserController@update');

    Route::get('ping', 'App\Http\Controllers\API\UserController@ping');
    
    Route::post('company/login/{id}', 'App\Http\Controllers\API\CompanyController@login');
    Route::post('company/user', 'App\Http\Controllers\API\CompanyController@userstore');
    Route::get('company/user', 'App\Http\Controllers\API\CompanyController@userindex');
    Route::get('company/user/{id}', 'App\Http\Controllers\API\CompanyController@usershow');
    Route::put('company/user/{id}', 'App\Http\Controllers\API\CompanyController@userupdate');
    Route::apiResource('company', 'App\Http\Controllers\API\CompanyController');

    Route::post('vendor/login/{id}', 'App\Http\Controllers\API\VendorController@login');
    Route::post('vendor/user', 'App\Http\Controllers\API\VendorController@userstore');
    Route::get('vendor/user', 'App\Http\Controllers\API\VendorController@userindex');
    Route::get('vendor/user/{id}', 'App\Http\Controllers\API\VendorController@usershow');
    Route::put('vendor/user/{id}', 'App\Http\Controllers\API\VendorController@userupdate');
    Route::apiResource('vendor', 'App\Http\Controllers\API\VendorController');

    Route::get('module/all', 'App\Http\Controllers\API\ModuleController@all');
    Route::apiResource('module', 'App\Http\Controllers\API\ModuleController');
    Route::apiResource('dashboard', 'App\Http\Controllers\API\DashboardController');
});
