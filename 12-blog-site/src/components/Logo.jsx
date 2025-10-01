import React from 'react'


function Logo({width = '100px'}) {
  return (
    <div>
      <img className='rounded-full' width={width} src="/logo_evoro.webp" alt="logo" />
    </div>
  )
}

export default Logo