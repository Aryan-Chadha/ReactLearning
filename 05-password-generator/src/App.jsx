import { useCallback, useEffect, useRef, useState } from "react"


function App() {
  const [length, setLength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [charAllowed, setCharAllowed] = useState(false)
  const [password, setPassword] = useState("")

  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(()=>{
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(numberAllowed) str += "0123456789"
    if(charAllowed) str += "!@#$%^&*()_+~`|}{[]:;?><,./-="
    
    for(let i=1; i<=length; i++){
      let char = Math.floor(Math.random() * str.length) + 1
      pass += str.charAt(char)
    }
    setPassword(pass);

  },[numberAllowed,charAllowed,length,setPassword])

  const copyPasswordToClipboard = useCallback(()=>{
    passwordRef.current?.select();
    window.navigator.clipboard.writeText(password)
    window.alert("Password copied to clipboard!!")
  },[password])

  useEffect(() =>{
    passwordGenerator()
  },[length,numberAllowed,charAllowed, passwordGenerator])

  return (
    <div>
      <div className="w-full max-w-md mx-auto my-4 shadow-md rounded-lg px-4 py-3 text-orange-500 bg-gray-700">
      <h1 className="text-3xl text-center text-white mt-0 mb-3 ">Password Generator</h1>
      <div className="flex shadow-md justify-center overflow-ellipsis mb-4">
        <input 
        type="text"
        placeholder="Password"
        value={password}
        ref={passwordRef}
        readOnly
        className="bg-white outline-none py-1 px-3 w-full rounded-l-lg" 
        />
        <button className="outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0 rounded-r-lg cursor-pointer hover:bg-blue-500"
        onClick={copyPasswordToClipboard}>Copy</button>
      </div>
      <div className="flex text-sm gap-x-2">
        <div className="flex items-center gap-x-1">
          <input 
          id="length"
          type="range" 
          value={length}
          min={4}
          max={50}
          onChange={(e)=>{setLength(e.target.value)}}
          className="cursor-pointer"
          />
          <label htmlFor="length">Length: {length}</label>
        </div>
        <div className="flex items-center gap-x-1">
          <input 
          type="checkbox"
          defaultChecked={numberAllowed}
          onChange={()=>{setNumberAllowed((prev)=>!prev)}}
          id="numberInput"
          className="cursor-pointer"
          />
          <label htmlFor="numberInput">Numbers</label>
        </div>
        <div className="flex items-center gap-x-1">
          <input 
          type="checkbox"
          defaultChecked={charAllowed}
          onChange={()=>{setCharAllowed((prev)=>!prev)}}
          id="charInput"
          className="cursor-pointer"
          />
          <label htmlFor="charInput">Characters</label>
        </div>
      </div>

      </div>
    </div>
  )
}

export default App
