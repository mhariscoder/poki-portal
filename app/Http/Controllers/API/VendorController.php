<?php

namespace App\Http\Controllers\API;

use Illuminate\Http\Request;
use App\Http\Controllers\API\BaseController as BaseController;
use App\Models\Vendor;
use App\Models\User;
use App\Http\Requests\CreateVendorRequest;
use App\Http\Requests\UpdateVendorRequest;
use App\Http\Requests\CreateVendorUserRequest;
use App\Http\Requests\UpdateVendorUserRequest;

class VendorController extends BaseController
{
    public function index(Request $request) {
        if(!auth()->user()->is_super_admin)
            return $this->sendError([], 'Invalid Request!');
        
        try {
            $search    =  $request->query->get('search');

            $data = Vendor::query()
                        ->select('id', 'name', 'country', 'city', 'zip', 'created_at');

            if($search) {
                $data = $data->where(function($query) use($search){
                    $query = $query->where('name', 'LIKE', "%$search%");
                    $query = $query->orWhere('description', 'LIKE', "%$search%");
                    $query = $query->orWhere('country', 'LIKE', "%$search%");
                    $query = $query->orWhere('city', 'LIKE', "%$search%");
                    $query = $query->orWhere('state', 'LIKE', "%$search%");
                    $query = $query->orWhere('zip', 'LIKE', "%$search%");
                    $query = $query->orWhere('address', 'LIKE', "%$search%");
                });
            }
            
            $data = $data->paginate(10);

            return $this->sendResponse($data, 'Fetch vendors!');
        } catch (\Exception $e) {
            return $this->sendError([], 'Invalid Request!');
        }
    }

    public function show($id) {
        if(!auth()->user()->is_super_admin)
            return $this->sendError([], 'Invalid Request!');

        try {
            $data = Vendor::query()->select('id', 'name', 'description', 'country', 'city', 'state', 'zip', 'address', 'created_at')
                        ->with(['owner' => function($query) {
                            $query->select('id', 'name', 'mobile', 'email', 'address', 'vendor_id', 'user_type');
                        }])
                        ->findOrFail($id);

            return $this->sendResponse($data, 'Fetch Vendor!');
        } catch (\Exception $e) {
            return $this->sendError([], 'Invalid Request!');
        }
    }

    public function store(CreateVendorRequest $request) {
        if(!auth()->user()->is_super_admin)
            return $this->sendError([], 'Invalid Request!');

        \DB::beginTransaction();
        try {
            $data = Vendor::query()->create($request->all());

            if(empty($request->vendor_owner['name'] ?? null) ||
            empty($request->vendor_owner['email'] ?? null) ||
            empty($request->vendor_owner['mobile'] ?? null) ||
            empty($request->vendor_owner['address'] ?? null) ) {
                \DB::rollback();
                return $this->sendError([], 'Invalid Vendor Owner Info!');
            }
            else {
                $payload = [];
                $payload['name'] = $request->input('vendor_owner')['name'];
                $payload['email'] = $request->input('vendor_owner')['email'];
                $payload['mobile'] = $request->input('vendor_owner')['mobile'];
                $payload['address'] = $request->input('vendor_owner')['address'];
                $payload['user_type'] = 'admin';
                $payload['vendor_id'] = $data->id;
                $payload['password'] = bcrypt('987654321;');

                if(isset($request->input('vendor_owner')['password']))
                    $payload['password'] = bcrypt($request->input('vendor_owner')['password']);

                User::query()->create($payload);
            }
            
            
            \DB::commit();
            return $this->sendResponse($data, 'Create Successfully!', true);
        } catch (\Exception $e) {
            \DB::rollback();
            return $this->sendError([], 'Invalid Request!');
        }
    }

    public function update($id, UpdateVendorRequest $request) {
        if (!auth()->user()->is_super_admin) {
            return $this->sendError([], 'Invalid Request!');
        }
    
        try {
            $vendor = Vendor::findOrFail($id);
    
            if ($vendor->update($request->all())) {
                $owner = $vendor->owner;
                $owner->name = $request->input('vendor_owner')['name'];
                $owner->email = $request->input('vendor_owner')['email'];
                $owner->mobile = $request->input('vendor_owner')['mobile'];
                $owner->address = $request->input('vendor_owner')['address'];
                
                if(isset($request->input('vendor_owner')['password'])) 
                    $owner->password = bcrypt($request->input('vendor_owner')['password']);
                
                $owner->save();
    
                return $this->sendResponse([], 'Update Successfully!', true);
            } else {
                return $this->sendError([], 'Failed to update vendor.');
            }
        } catch (\Exception $e) {
            return $this->sendError([], 'Invalid Request!');
        }
    }
    

    public function destroy($id) {
        if(!auth()->user()->is_super_admin)
            return $this->sendError([], 'Invalid Request!');

        try {
            Vendor::query()->where('id', $id)->delete();

            return $this->sendResponse([], 'Delete Successfully!', true);
        } catch (\Exception $e) {
            return $this->sendError([], 'Invalid Request!');
        }
    }
     
    public function login($vendor_id) {
        if(!auth()->user()->is_super_admin)
            return $this->sendError([], 'Invalid Request!');

        try {
            // find vendor and its owner
            $user = User::query()->where('vendor_id', (int)$vendor_id)->where('user_type', 'admin')->first();
            if(!$user) return $this->sendError([], 'Invalid Vendor!');

            $data['token'] =  $user->createToken('MyApp')->accessToken;
            $data['user'] =  $user;

            return $this->sendResponse($data, 'Login Successfully!', true);
        } catch (\Exception $e) {
            return $this->sendError([], 'Invalid Request!');
        }
    }

    public function userindex(Request $request) {
        if(!(auth()->user()->user_type === 'admin'))
            return $this->sendError([], 'Invalid Request!');

        try {
            $search    =  $request->query->get('search');

            $data = User::query()->where('vendor_id', auth()->user()->vendor_id)->where('user_type', 'guard');

            if($search) {
                $data = $data->where(function($query) use($search){

                    $query = $query->orWhere('email', 'LIKE', "%$search%");
                    $query = $query->orWhere('name', 'LIKE', "%$search%");
                    $query = $query->orWhere('address', 'LIKE', "%$search%");
                    $query = $query->orWhere('mobile', 'LIKE', "%$search%");

                });
            }

            $data = $data->paginate(10);
            return $this->sendResponse($data, '');
        } catch (\Exception $e) {
            return $this->sendError([], 'Invalid Request!');
        }
    }

    public function usershow($id) {
        if(!(auth()->user()->user_type === 'admin'))
            return $this->sendError([], 'Invalid Request!');

        try {
            $data = User::query()->where('id', $id)->where('vendor_id', auth()->user()->vendor_id)->where('user_type', 'guard')->firstOrFail();

            return $this->sendResponse($data, '');
        } catch (\Exception $e) {
            return $this->sendError([], 'Invalid Request!');
        }
    }

    public function userstore(CreateVendorUserRequest $request) {
        if(!(auth()->user()->user_type === 'admin'))
            return $this->sendError([], 'Invalid Request!');

        \DB::beginTransaction();
        try {
            $data = User::query()->create([
                'name' => $request->input('name'),
                'email' => $request->input('email'),
                'password' => bcrypt('987654321;'),
                'mobile' => $request->input('mobile'),
                'address' => $request->input('address'),
                'user_type' => 'guard',
                'vendor_id' => auth()->user()->vendor_id
            ]);

            \DB::commit();
            return $this->sendResponse($data, 'Vendor User Created Successfully!', true);
        } catch (\Exception $e) {
            \DB::rollback();
            return $this->sendError([], 'Invalid Request!');
        }
    }

    public function userupdate($id, UpdateVendorUserRequest $request) {
        if(!(auth()->user()->user_type === 'admin'))
            return $this->sendError([], 'Invalid Request!');

        \DB::beginTransaction();
        try {
            $payload = [];
            if($request->has('name')) $payload['name'] = $request->input('name');
            if($request->has('email')) $payload['email'] = $request->input('email');
            if($request->has('address')) $payload['address'] = $request->input('address');
            if($request->has('mobile')) $payload['mobile'] = $request->input('mobile');
            if($request->has('residence')) $payload['residence'] = $request->input('residence');
            if($request->has('car')) $payload['car'] = $request->input('car');
            if($request->has('tenant_name')) $payload['tenant_name'] = $request->input('tenant_name');
            if($request->has('tenant_mobile')) $payload['tenant_mobile'] = $request->input('tenant_mobile');
            if($request->has('tenant_car')) $payload['tenant_car'] = $request->input('tenant_car');
            if($request->has('tenant_two_name')) $payload['tenant_two_name'] = $request->input('tenant_two_name');
            if($request->has('tenant_two_mobile')) $payload['tenant_two_mobile'] = $request->input('tenant_two_mobile');
            if($request->has('tenant_two_car')) $payload['tenant_two_car'] = $request->input('tenant_two_car');

            $data = User::query()->where('id', $id)->where('vendor_id', auth()->user()->vendor_id)->where('user_type', 'guard')->update($payload);

            \DB::commit();
            return $this->sendResponse($data, 'Vendor User Updated Successfully!', true);
        } catch (\Exception $e) {
            \DB::rollback();
            return $this->sendError([], 'Invalid Request!');
        }
    }
}
