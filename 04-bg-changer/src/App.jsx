import { useState } from 'react'

function App() {
  const [bgColor, setBgColor] = useState('olive');
  const colors = ['red', 'green', 'blue', 'olive', 'gray', 'yellow', 'pink', 'purple', 'lavender', 'white', 'black'];
  return (
    <div className='w-full h-screen duration-200' style={{ backgroundColor: bgColor }}>
      <div className='fixed flex flex-wrap justify-center items-center bottom-12 inset-x-0 px-2 '>
        <div className='flex flex-wrap bg-white gap-3 justify-center shadow-xl px-3 py-2 rounded-2xl'>
          {colors.map((color, index) => {
            return <button key={index} className={`outline-none px-4 py-1 rounded-full cursor-pointer ${color == "white" || color == "lavender" || color == "pink" ? 'text-black' : 'text-white'}  shadow-lg capitalize ${bgColor === color ? 'ring-4 ring-offset-2 ring-orange-500' : ''}`}
              style={{ backgroundColor: color }} onClick={() => setBgColor(color) }>{color}</button>
          })}

        </div>
      </div>
    </div>
  )
}

export default App
