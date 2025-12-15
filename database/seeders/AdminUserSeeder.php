<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\User;

class AdminUserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // User::create([
        //     'name' => 'Guard',
        //     'email' => 'guard@gmail.com',
        //     'user_type' => 'guard',
        //     'password' => bcrypt('123456'),
        //     'created_by' => 0,
        //     'updated_by' => 0,
        // ]);
        User::create([
            'name' => 'Admin',
            'email' => 'admin@gmail.com',
            'user_type' => 'admin',
            'password' => bcrypt('123456'),
            'created_by' => 0,
            'updated_by' => 0,
            'is_super_admin' => true
        ]);
    }
}
