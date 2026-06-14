import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginuser } from '../services/apicalls'

function Login({fun}) {
  const [data,setdata]=useState({'username':'','password':''})
  const navigate=useNavigate()
  async function login(event){
   event.preventDefault()
   let res= await loginuser(data)
   console.log(res)
   if(res.status=='200'){
    let t=res.data['token']
   localStorage.setItem('Token',t)
    
    fun()
    console.log('token', localStorage.getItem('Token',t))
    navigate('/')
   }
   else{
    console.log('invalid credentials')
   }
  }
  return (
    <div class="container  w-50 border border-2 p-4 mt-3" >
      <h2 class="text-center">Login</h2>
      <form class="form control mt-3"  onSubmit={login}>
        <div class="mb-3">
          <input placeholder='Username'  onChange={(event)=>{setdata({...data,'username':event.target.value})}}></input>
        </div>
         <div class="mb-3">
          <input placeholder='Password'  onChange={(event)=>{setdata({...data,'password':event.target.value})}}></input>
        </div>
        <input type="submit" class="btn btn-danger" value="login"></input>
      </form>
    </div>
  )
}

export default Login
