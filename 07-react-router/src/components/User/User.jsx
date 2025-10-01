import React from 'react'
import { useParams } from 'react-router-dom'

function User() {
    const {userid} = useParams();
  return (
    <div className='bg-violet-900 p-4 text-white text-2xl font-bold text-center'>
      User: {userid}
    </div>
  )
}

export default User
