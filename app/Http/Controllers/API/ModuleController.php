<?php

namespace App\Http\Controllers\API;

use Illuminate\Http\Request;
use App\Http\Controllers\API\BaseController as BaseController;
use App\Models\Module;

class ModuleController extends BaseController
{
    public function all(Request $request) {
        if(!auth()->user()->user_type === 'admin')
            return $this->sendError([], 'Invalid Request!');
        
        try {
            $data = Module::query()
                        ->select('id', 'name', 'description', 'status', 'created_at')
                        ->where('status', 1) // active modules
                        ->get();

            return $this->sendResponse($data, 'Fetch List Modules!');
        } catch (\Exception $e) {
            return $this->sendError([], $e->getMessage());
        }
    }

    public function index(Request $request) {
        if(!auth()->user()->is_super_admin)
            return $this->sendError([], 'Invalid Request!');
        
        try {
            $search = $request->query->get('search');

            $data = Module::query()
                        ->select('id', 'name', 'description', 'status', 'created_at');

            if($search) {
                $data = $data->where(function($query) use($search){
                    $query = $query->where('name', 'LIKE', "%$search%");
                    $query = $query->orWhere('description', 'LIKE', "%$search%");
                });
            }
            
            $data = $data->paginate(10);

            return $this->sendResponse($data, 'Fetch Modules!');
        } catch (\Exception $e) {
            return $this->sendError([], $e->getMessage());
        }
    }

    public function show($id) {
        if(!auth()->user()->is_super_admin)
            return $this->sendError([], 'Invalid Request!');

        try {
            $data = Module::query()->select('id', 'name', 'description', 'status', 'created_at')->find($id);

            return $this->sendResponse($data, 'Fetch Module!');
        } catch (\Exception $e) {
            return $this->sendError([], $e->getMessage());
        }
    }

    public function store(Request $request) {
        if(!auth()->user()->is_super_admin)
            return $this->sendError([], 'Invalid Request!');

        \DB::beginTransaction();
        try {
            $data = Module::query()->create($request->all());
            
            \DB::commit();
            return $this->sendResponse($data, 'Create Successfully!', true);
        } catch (\Exception $e) {
            \DB::rollback();
            return $this->sendError([], $e->getMessage());
        }
    }

    public function update($id, Request $request) {
        if(!auth()->user()->is_super_admin)
            return $this->sendError([], 'Invalid Request!');

        try {
            $data = Module::query()->findOrFail($id)->update($request->all());

            return $this->sendResponse($data, 'Update Successfully!', true);
        } catch (\Exception $e) {
            return $this->sendError([], $e->getMessage());
        }
    }

    public function destroy($id) {
        if(!auth()->user()->is_super_admin)
            return $this->sendError([], 'Invalid Request!');

        try {
            Module::query()->where('id', $id)->delete();

            return $this->sendResponse([], 'Delete Successfully!', true);
        } catch (\Exception $e) {
            return $this->sendError([], $e->getMessage());
        }
    }
}
