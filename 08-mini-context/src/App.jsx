import Login from "./Components/Login"
import Profile from "./Components/Profile"
import UserContextProvider from "./Context/UserContextProvider"


function App() {
  return (
    <UserContextProvider>
    <h1 className="text-white text-4xl text-center font-bold">React useContext </h1>
    <Login />
    <Profile />
    </UserContextProvider>
  )
}

export default App
