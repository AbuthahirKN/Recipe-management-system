import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Register from './components/Register'
import Home from './components/Home'
import Login from './components/Login'
import Navbar from './components/Navbar'
import Recipe_detail from './components/Recipe_detail'
import Addrecipe from './components/Addrecipe'
import Edit from './components/Edit'
import Search from './components/Search'
import Addreview from './components/Addreview'
function App() {
  const[islogin,setlogin]=useState(false)
  function checkoutstatus(){
    let t=localStorage.getItem('Token')
    setlogin(!(!(t)))
  }
  const [count, setCount] = useState(0)

  return (
     <BrowserRouter>
    <Navbar fun={checkoutstatus}islogin={islogin}/>
    <Routes>
      <Route path="/" element={<Home/>}></Route>
       <Route path="/register" element={<Register/>}></Route>
       <Route path="login" element={<Login fun={checkoutstatus}/>}></Route>
       <Route path='/detail' element={<Recipe_detail/>}></Route>
       <Route path='/add' element={<Addrecipe/>}></Route>
       <Route path='/edit' element={<Edit/>}></Route>
       <Route path="search" element={<Search/>}></Route>
        <Route path="review" element={<Addreview/>}></Route>
    </Routes>
    </BrowserRouter>
  )
}

export default App
