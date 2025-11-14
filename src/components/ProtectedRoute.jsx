import { SignedIn, SignedOut, SignInButton, UserButton, useUser } from '@clerk/clerk-react'
import React from 'react'

const ProtectedRoute = ({children}) => {
    const {user} = useUser();
  return (
    <div>
        {
            user ? children 
            : <><h1 className='text-center text-2xl font-bold mt-20 mb-5'>Please login to access this page</h1>
            <div className='flex justify-center mb-5'>
                         <SignedOut>
                        <SignInButton className = 'bg-red-500 text-white px-3 py-1 rounded-md cursor-pointer'/>
                        </SignedOut>
                        <SignedIn>
                        <UserButton />
                        </SignedIn>
                    </div></>
        }
         
    </div>
  )
}

export default ProtectedRoute