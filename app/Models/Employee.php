<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Employee extends Model
{
    protected $fillable = [
        'employee_id', 'first_name', 'last_name', 'email', 'phone',
        'date_of_birth', 'gender', 'address', 'emergency_contact',
        'date_hired', 'department', 'position', 'employment_type',
        'salary', 'manager', 'work_location', 'status',
        'sss_number', 'philhealth_number', 'pagibig_number', 'tin',
    ];

    protected $casts = [
        'date_hired'    => 'date',
        'date_of_birth' => 'date',
        'salary'        => 'decimal:2',
    ];

    protected static function booted(): void
    {
        static::creating(function (Employee $employee) {
            if (empty($employee->employee_id)) {
                $last = static::orderByDesc('id')->first();
                $next = $last ? ((int) ltrim(str_replace('EMP-', '', $last->employee_id), '0') + 1) : 1;
                $employee->employee_id = 'EMP-' . str_pad($next, 4, '0', STR_PAD_LEFT);
            }
        });
    }
}
