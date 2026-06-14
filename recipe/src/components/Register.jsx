import React, { useState } from 'react'
import { signupuser } from '../services/apicalls'
import { useNavigate } from 'react-router-dom'
function Register() {
  const navigate = useNavigate()
  const[data,setdata]=useState({'username':'','password':'','email':'','first_name':'','last_name':''})
 async function register(event){
    event.preventDefault()
    console.log(data)
    let res=await signupuser(data)
     console.log(res)
     if(res.status==201){
      navigate('/login')
     }
     else{
      console.log('not registered yet')
     }

  }
  return (
    <div class="container  w-50 border border-2 p-4 mt-3" >
      <h2 class="text-center">Register</h2>
      <form class="form control mt-3" onSubmit={register}>
        <div class="mb-3">
          <input placeholder='Username'  onChange={(event)=>{setdata({...data,'username':event.target.value})}}></input>
        </div>
         <div class="mb-3">
          <input placeholder='Password'  onChange={(event)=>{setdata({...data,'password':event.target.value})}}></input>
        </div>
         <div class= "mb-3">
          <input placeholder='Email'  onChange={(event)=>{setdata({...data,'email':event.target.value})}}></input>
        </div>
         <div class ="mb-3">
          <input placeholder='First Name'  onChange={(event)=>{setdata({...data,'first_name':event.target.value})}}></input>
        </div>
         <div class ="mb-3">
          <input placeholder='Last Name'  onChange={(event)=>{setdata({...data,'last_name':event.target.value})}}></input>
        </div>
        <input type="submit" class="btn btn-danger" value="register"></input>
      </form>
    </div>
  )
}

export default Register
