import React, { useEffect, useState } from 'react'
import { useLoaderData } from 'react-router-dom'

function Github() {
    const data = useLoaderData()
    // const [data, setData] = useState([])
    // useEffect(() => {
    //     fetch('https://api.github.com/users/Aryan-Chadha')
    //     .then(response => response.json())
    //     .then(data => {
    //         console.log(data)
    //         setData(data)
    //     })
    // },[])

  return (
    <div className='text-center text-3xl font-bold bg-amber-100 flex flex-col gap-20 justify-center items-center h-screen'>
      Github Followers: {data.followers}
      <img className='border-2 border-amber-950 rounded-lg' src={data.avatar_url} alt="Git picture" width={300}/>
    </div>
  )
}

export default Github


export const githubInfoLoader = async() => {
    const response = await fetch('https://api.github.com/users/Aryan-Chadha')
    return response.json()
}