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
        Schema::table('roles', function (Blueprint $table) {
            // Check if the column doesn't exist before adding it
            if (!Schema::hasColumn('roles', 'vendor_id')) {
                $table->unsignedBigInteger('vendor_id')->after('guard_name')->nullable();
                $table->index('vendor_id');
                $table->foreign('vendor_id')->references('id')->on('vendors')->onDelete('cascade')->name('roles_vendor_id_foreign');
            }
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('roles', function (Blueprint $table) {
            // Check if the column and foreign key constraint exist before attempting to drop them
            if (Schema::hasColumn('roles', 'vendor_id')) {
                $foreignKeyName = 'roles_vendor_id_foreign';

                // Check if the foreign key constraint exists before attempting to drop it
                if (Schema::hasForeignKey('roles', [$foreignKeyName])) {
                    $table->dropForeign([$foreignKeyName]);
                }

                $table->dropColumn('vendor_id');
            }
        });
    }
};
