import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { addreview } from '../services/apicalls'

function Addreview() {
  const[review,setreview]=useState({'recipe':'','rating':'','comments':''})
  const {search}=useLocation()
  const navigate=useNavigate
    console.log(search)
    const queryParams= new URLSearchParams(search)
    let i=queryParams.get('id')
    console.log(i)
  async function createreview(event){
    event.preventDefault()
    review.recipe=i
    console.log(review)
    let res=await addreview(review)
    console.log(res)
    console.log('Token')
    

  }
  return (
    <div class="container  w-50 border border-2 p-4 mt-3" >
      <h2 class="text-center">Add Review</h2>
      <form class="form control mt-3" onSubmit={createreview} >
        <div class="mb-3">
          <input type='number' placeholder='Rating' onChange={(event)=>{setreview({...review,'rating':event.target.value})}}></input>
        </div>
         <div  class="mb-3" >
          <input type='text'  placeholder='Comment' onChange={(event)=>{setreview({...review,'comments':event.target.value})}}></input>
        </div>
         
        <input type="submit" value="add"></input>
      </form>
    </div>
  )
}

export default Addreview
