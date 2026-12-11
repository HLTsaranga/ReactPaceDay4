<<<<<<< HEAD
import React from 'react'
import { useGetUsersQuery } from '../Redux/Slices/UserSlice'
import { useNavigate } from 'react-router-dom';


const UserList = () => {
  const {data: users, error, isLoading, isError} = useGetUsersQuery();
  const navigate = useNavigate();

  if(isLoading) {
    return (
      <div className='flex justify-center items-center min-h-[200px]'>
        <p className='text-grey-500 text-lg animate-pulse'>Loading Users .........</p> 
      </div>
    );
  }

  if(isError) {
    return (
      <div className='p-4 m-4 bg-red-50 border border-red-200 rounded-lg'>
        <p className='font-semibold'>Error:</p>
        <p> {error?.error || error?.message || "Failed to fetch users"}</p>
      </div>
    );
  }


  return (
    <div class="max-w-4xl mx-auto p-6 font-sans">
      <h2 class="text-2xl font-bold text-gray-800 mb-6 border-b pb-3">
        Users from JSONPlaceholder (RTK Query)
      </h2>
      
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {users?.map((user) =>(
          <li 
          key={user.id}
          class="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col justify-between">
          
          <div>

            <strong className="text-lg text-gray-900 block mb-1">
              {user.name}
            </strong>
            <span className="text-sm text-blue-600 block mb-2">
              {user.email}
            </span>
          </div>

          <div class="mt-3 pt-3 border-t border-gray-100 text-xs text-gray-500 uppercase tracking-wider font-medium">
            Company: {" "}
            <span class="text-gray-700 normal-case font-normal">
              {user.company.name}
            </span>
          </div>
          <button
            onClick={() =>{
              navigate(`/user-post/${user.id}`);
            }}
          >
            See Post Details  
          </button>
        </li> 

      ))};

      </ul>          
       
    </div>
  )
}
  
export default UserList; 
=======
import React from 'react'

const UserList = () => {
  return (
    <div class="max-w-4xl mx-auto p-6 font-sans">
      <h2 class="text-2xl font-bold text-gray-800 mb-6 border-b pb-3">
        Users from JSONPlaceholder (RTK Query)
      </h2>

      <ul class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <li class="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col justify-between">
            <div>
              <strong class="text-lg text-gray-900 block mb-1">
                User Name
              </strong>
              <span class="text-sm text-blue-600 block mb-2">
                user@example.com
              </span>
            </div>

            <div class="mt-3 pt-3 border-t border-gray-100 text-xs text-gray-500 uppercase tracking-wider font-medium">
              Company: 
              <span class="text-gray-700 normal-case font-normal">
                Company Name
              </span>
            </div>
            <button>
              See Post Details
            </button>
          </li>
      </ul>
</div>
  )
}

export default UserList
>>>>>>> 99d425f944da479de494a2395898c6440fdd2e8c
