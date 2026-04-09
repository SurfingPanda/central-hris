<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Employee;
use Illuminate\Http\Request;
use Inertia\Inertia;

class EmployeeController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'first_name'       => 'required|string|max:100',
            'last_name'        => 'required|string|max:100',
            'email'            => 'required|email|unique:employees,email',
            'phone'            => 'nullable|string|max:30',
            'date_of_birth'    => 'nullable|date',
            'gender'           => 'nullable|string',
            'address'          => 'nullable|string|max:255',
            'emergency_contact'=> 'nullable|string|max:255',
            'employee_id'      => 'nullable|string|unique:employees,employee_id',
            'date_hired'       => 'required|date',
            'department'       => 'required|string',
            'position'         => 'required|string|max:100',
            'employment_type'  => 'required|string',
            'salary'           => 'nullable|numeric|min:0',
            'manager'          => 'nullable|string|max:100',
            'work_location'    => 'nullable|string',
            'status'           => 'required|string',
            'sss_number'       => 'nullable|string|max:50',
            'philhealth_number'=> 'nullable|string|max:50',
            'pagibig_number'   => 'nullable|string|max:50',
            'tin'              => 'nullable|string|max:50',
        ]);

        Employee::create($validated);

        return redirect()->route('employees.index')
            ->with('success', 'Employee saved successfully.');
    }
}
