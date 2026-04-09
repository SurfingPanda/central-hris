<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\EmployeeController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
    ]);
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {

    Route::get('/dashboard', fn() => Inertia::render('Dashboard'))->name('dashboard');

    // Employees
    Route::prefix('employees')->name('employees.')->group(function () {
        Route::get('/',            fn() => Inertia::render('Employees/Index'))->name('index');
        Route::get('/create',      fn() => Inertia::render('Employees/Create'))->name('create');
        Route::post('/',           [EmployeeController::class, 'store'])->name('store');
        Route::get('/departments', fn() => Inertia::render('Employees/Departments'))->name('departments');
        Route::get('/{id}',        fn($id) => Inertia::render('Employees/Show', ['employeeId' => $id]))->name('show');
        Route::get('/{id}/edit',   fn($id) => Inertia::render('Employees/Edit', ['employeeId' => $id]))->name('edit');
    });

    // Attendance
    Route::prefix('attendance')->name('attendance.')->group(function () {
        Route::get('/',          fn() => Inertia::render('Attendance/Index'))->name('index');
        Route::get('/overtime',  fn() => Inertia::render('Attendance/Overtime'))->name('overtime');
        Route::get('/shifts',    fn() => Inertia::render('Attendance/Shifts'))->name('shifts');
    });

    // Payroll
    Route::prefix('payroll')->name('payroll.')->group(function () {
        Route::get('/',           fn() => Inertia::render('Payroll/Index'))->name('index');
        Route::get('/payslips',   fn() => Inertia::render('Payroll/Payslips'))->name('payslips');
        Route::get('/deductions', fn() => Inertia::render('Payroll/Deductions'))->name('deductions');
    });

    // Leave
    Route::prefix('leave')->name('leave.')->group(function () {
        Route::get('/',        fn() => Inertia::render('Leave/Index'))->name('index');
        Route::get('/types',   fn() => Inertia::render('Leave/Types'))->name('types');
        Route::get('/balance', fn() => Inertia::render('Leave/Balance'))->name('balance');
    });

    // Performance
    Route::prefix('performance')->name('performance.')->group(function () {
        Route::get('/',       fn() => Inertia::render('Performance/Index'))->name('index');
        Route::get('/goals',  fn() => Inertia::render('Performance/Goals'))->name('goals');
        Route::get('/kpi',    fn() => Inertia::render('Performance/KPI'))->name('kpi');
    });

    // Training
    Route::prefix('training')->name('training.')->group(function () {
        Route::get('/',              fn() => Inertia::render('Training/Index'))->name('index');
        Route::get('/enrollments',   fn() => Inertia::render('Training/Enrollments'))->name('enrollments');
        Route::get('/certificates',  fn() => Inertia::render('Training/Certificates'))->name('certificates');
    });

    // Reports
    Route::prefix('reports')->name('reports.')->group(function () {
        Route::get('/',            fn() => Inertia::render('Reports/Index'))->name('index');
        Route::get('/attendance',  fn() => Inertia::render('Reports/Attendance'))->name('attendance');
        Route::get('/payroll',     fn() => Inertia::render('Reports/Payroll'))->name('payroll');
    });

    // Profile
    Route::get('/profile',    [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile',  [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
