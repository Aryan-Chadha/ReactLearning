import { useState } from 'react';
import './App.css'

function App() {

  const [counter, setCounter] = useState(15);
  
  // let counter = 15;

  const addValue = () => {
    console.log("clicked", counter);
    // counter = counter + 1;
    setCounter((prevCounter) => prevCounter + 1); // or we can do this way
    // setCounter(counter + 1);
    // setCounter(counter + 1);
    // setCounter(counter + 1);
    // setCounter(counter + 1); // React batches the state updates for performance optimization
    // console.log(counter); // This will still log the old value of counter due to state update being asynchronous ans=16

    // setCounter((prevCounter) => prevCounter + 1);
    // setCounter((prevCounter) => prevCounter + 1);
    // setCounter((prevCounter) => prevCounter + 1); // This will ensure that each update is based on the most recent state value ans=19
  }

  const decreaseValue= () =>{
    setCounter(counter - 1);
  }

  return (
    <>
      <h1>Chai aur react</h1>
      <h2>Counter Value: {counter}</h2>

      <button onClick={addValue}>Increase</button>
      <br/>
      <br/>
      <button onClick={decreaseValue}>Decrease</button>
    </>
  )
}

export default App
