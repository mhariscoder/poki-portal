<?php

use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "web" middleware group. Make something great!
|
*/

// Route::get('send-sms' ,function() {
//     $to = "923308488090";
//     $message = "Dynamic Test Message";
    
//     // Dispatch the job with dynamic values
//     dispatch(new \App\Jobs\SendSmsJob($to, $message));
// });

Route::get('{any?}', function() {
    return view('application');
})->where('any', '.*');

Route::get('/forgot-password', [AppartmentController::class, 'showLinkRequestForm'])->name('password.request');
Route::post('/forgot-password', [AppartmentController::class, 'sendResetLinkEmail'])->name('password.email');
Route::get('/reset-password/{token}', [AppartmentController::class, 'showResetForm'])->name('password.reset');
Route::post('/reset-password', [AppartmentController::class, 'reset'])->name('password.update');
