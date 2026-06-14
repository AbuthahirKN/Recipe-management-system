import React, { useState } from 'react'
import { createrecipe } from '../services/apicalls'
import { useNavigate } from 'react-router-dom'
function Addrecipe() {
   const [data,setdata]=useState({'title':'','ingredients':'','instructions':'','meal_type':'','cuisine':'','image':''})
   const navigate=useNavigate()
   async function addrecipe(event){
    event.preventDefault()
    console.log(data)
    let res= await createrecipe(data)
    console.log(res)
    if(res.status=='201'){
      navigate('/')
    }
    else{
      alert("no data added ")
    }

   }
   return (
    <div class="container  w-50 border border-2 p-4 mt-3" >
      <h2 class="text-center">Add Recipe</h2>
      <form class="form control mt-3" onSubmit={addrecipe}>
        <div class="mb-3">
          <input placeholder='Recipe Name' onChange={(event)=>{setdata({...data,'title':event.target.value})}}></input>
        </div>
         <div class="mb-3">
          <input type='text'  placeholder='Indgredients' onChange={(event)=>{setdata({...data,'ingredients':event.target.value})}}></input>
        </div>
         <div class= "mb-3">
          <input type='text' placeholder='Instructions'   onChange={(event)=>{setdata({...data,'instructions':event.target.value})}}></input>
        </div>
         <div class ="mb-3">
          <input placeholder='Meal Type' onChange={(event)=>{setdata({...data,'meal_type':event.target.value})}}></input>
        </div>
         <div class ="mb-3">
          <input placeholder='Cuisine' onChange={(event)=>{setdata({...data,'cuisine':event.target.value})}}></input>
        </div>
         <div class ="mb-3 ">
          <input type='file' onChange={(event)=>{setdata({...data,'image':event.target.files[0]})}}></input>
        </div>
        <input type="submit" value="add"></input>
      </form>
    </div>

  )
}

export default Addrecipe
