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
        Schema::table('users', function (Blueprint $table) {
            if(!Schema::hasColumn('users', 'is_super_admin')) $table->boolean('is_super_admin')->default(false)->after('user_type');
            if(!Schema::hasColumn('users', 'company_id')) $table->unsignedBigInteger('company_id')->after('is_super_admin')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            if(Schema::hasColumn('users', 'is_super_admin')) $table->dropColumn('is_super_admin');
            if(Schema::hasColumn('users', 'company_id')) $table->dropColumn('company_id');
        });
    }
};
