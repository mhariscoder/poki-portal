<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('user_modules', function (Blueprint $table) {
            $table->id();

            // user_id
            $table->unsignedBigInteger('user_id')->nullable();
            $table->index('user_id');
            $table->foreign('user_id')->references('id')->on('users')->onDelete('cascade')->name('user_modules_user_id_foreign');
            
            // company_id
            $table->unsignedBigInteger('company_id')->nullable();
            $table->index('company_id');
            $table->foreign('company_id')->references('id')->on('companies')->onDelete('cascade')->name('user_modules_company_id_foreign');

            // module_id
            $table->unsignedBigInteger('module_id')->nullable();
            $table->index('module_id');
            $table->foreign('module_id')->references('id')->on('modules')->onDelete('cascade')->name('user_modules_module_id_foreign');
            
            $table->timestamps();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('user_modules');
    }
};
