<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddFieldsForTanent extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('users', function (Blueprint $table) {
            if(!Schema::hasColumn('users', 'car')) $table->string('car')->nullable();
            if(!Schema::hasColumn('users', 'tenant_name')) $table->string('tenant_name')->nullable();
            if(!Schema::hasColumn('users', 'tenant_mobile')) $table->string('tenant_mobile')->nullable();
            if(!Schema::hasColumn('users', 'tenant_car')) $table->string('tenant_car')->nullable();
            if(!Schema::hasColumn('users', 'tenant_two_name')) $table->string('tenant_two_name')->nullable();
            if(!Schema::hasColumn('users', 'tenant_two_mobile')) $table->string('tenant_two_mobile')->nullable();
            if(!Schema::hasColumn('users', 'tenant_two_car')) $table->string('tenant_two_car')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('users', function (Blueprint $table) {
            if(Schema::hasColumn('users', 'car')) $table->dropColumn('car');
            if(Schema::hasColumn('users', 'tenant_name')) $table->dropColumn('tenant_name');
            if(Schema::hasColumn('users', 'tenant_mobile')) $table->dropColumn('tenant_mobile');
            if(Schema::hasColumn('users', 'tenant_car')) $table->dropColumn('tenant_car');
            if(Schema::hasColumn('users', 'tenant_two_name')) $table->dropColumn('tenant_two_name');
            if(Schema::hasColumn('users', 'tenant_two_mobile')) $table->dropColumn('tenant_two_mobile');
            if(Schema::hasColumn('users', 'tenant_two_car')) $table->dropColumn('tenant_two_car');
        });
    }
}
