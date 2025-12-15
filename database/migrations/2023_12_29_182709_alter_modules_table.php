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
        Schema::table('modules', function (Blueprint $table) {
            if(!Schema::hasColumn('modules', 'model')) $table->string('model')->nullable()->after('description');
            if(!Schema::hasColumn('modules', 'status')) $table->boolean('status')->default(false)->after('model');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('modules', function (Blueprint $table) {
            if(Schema::hasColumn('modules', 'model')) $table->dropColumn('model');
            if(Schema::hasColumn('modules', 'status')) $table->dropColumn('status');
        });
    }
};
