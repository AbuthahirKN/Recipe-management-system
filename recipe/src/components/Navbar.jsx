import React from 'react'
import {Link,useNavigate} from 'react-router-dom'
import { logoutusers } from '../services/apicalls'
import { useState } from 'react'

function Navbar({fun,islogin}) {
   const navigate=useNavigate()
  const [word,setword]=useState('')

  async function logout(){
      // console.log('hello')
      let res=await logoutusers()
      console.log(res)
      localStorage.clear()
      fun()
      console.log(localStorage.getItem('Token'))
      navigate('/login')
    }
     function search(){
    navigate(`/search?w=${word}`)
    // console.log('hello')
  }
  return (
    <div>
      <nav class="navbar navbar-expand-lg navbar-warning  bg-dark">
    <div class="container-fluid">
    <a class="navbar-brand" href="#">RECIPE</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarSupportedContent">
      <ul class="navbar-nav ms-auto mb-2 mb-lg-0">
        <li class="nav-item">
          <Link to="/"><a class="nav-link" aria-current="page" >Home</a></Link>
        </li>
        {islogin &&
         
         <li class="nav-item">
          <Link to="/login" onClick={logout}><a class="nav-link" >Logout</a></Link>
        </li>
        }
        {!islogin &&
        <>
         <li class="nav-item">
          <Link to="/register"><a class="nav-link" >Register</a></Link>
        </li>
        <li class="nav-item">
         <Link to="login"> <a class="nav-link" >Login</a></Link>
       </li>
        </>}
       
         {/* <li class="nav-item">
          <Link to="/detail"><a class="nav-link" >Detail</a></Link>
        </li> */}
        
      </ul>
      <form class="d-flex">
        <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search"onChange={(event)=>{setword(event.target.value)}} ></input>
        <button class="btn btn-outline-success" type="submit" onClick={search}>Search</button>
      </form>
     
    </div>
   </div>
</nav>
    </div>
  )
}

export default Navbar
