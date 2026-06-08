<?php

namespace App\Http\Controllers\front;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\courses;
use Illuminate\Support\Facades\Validator;

class CourseController extends Controller
{
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 400,
                'errors' => $validator->errors()
            ], 400);
        }

        $course = new courses();
        $course->name = $request->name;
        $course->status = 0;
        $course->user_id = auth()->id(); // or $request->user()->id
        $course->save();

        return response()->json([
            'status' => 200,
            'message' => 'Course created successfully',
            'data' => $course
        ], 200);
    }
}
