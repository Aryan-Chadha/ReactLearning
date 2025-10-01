import React, { useContext } from 'react'
import userContext from '../Context/UserContext';

function Profile() {

    const {user} = useContext(userContext);
  if (!user) return <div className='text-white'>Please Login</div>
  
  return <div className='text-white'>Welcome {user.username}</div>
}

export default Profile
