import React, { useEffect, useState } from 'react'
import { editrecipe,detailrecipe} from '../services/apicalls'
import { useNavigate, useLocation } from 'react-router-dom'

function Edit() {
    const [recipe,setrecipe]=useState({'title':'','ingredients':'','instructions':'','meal_type':'','cuisine':'','image':''})
    const navigate = useNavigate()
    const {search}=useLocation()
      console.log(search)
    const queryParams= new URLSearchParams(search)
    let i=queryParams.get('id')
    console.log(i)
   async function fetchrecipe(){
    const r= await detailrecipe(i)
    console.log(r)
    setrecipe(r.data)
   }
   async function updaterecipe(event){
    event.preventDefault()
    console.log(recipe)
    let res= await editrecipe(i,recipe)
    console.log(res)
    if(res.status=='200'){
      navigate('/detail')
    }
    else{
      alert("no data added ")
    }

  }
   useEffect(()=>{fetchrecipe()},[])
  return (
    <div class="container  w-50 border border-2 p-4 mt-3" >
      <h2 class="text-center">Edit Recipe</h2>
      <form class=" mt-3" onSubmit={updaterecipe}>
        <div class="mb-3">
          <input class="form control " value={recipe.title} placeholder='Recipe Name' onChange={(event)=>{setrecipe({...recipe,'title':event.target.value})}}></input>
        </div>
         <div class="mb-3">
          <input class="form control " value={recipe.ingredients} type='text'  placeholder='Indgredients' onChange={(event)=>{setrecipe({...recipe,'ingredients':event.target.value})}}></input>
        </div>
         <div class= "mb-3">
          <input class="form control " value={recipe.instructions} type='text' placeholder='Instructions'   onChange={(event)=>{setrecipe({...recipe,'instructions':event.target.value})}}></input>
        </div>
         <div class ="mb-3">
          <input class="form control " value={recipe.meal_type} placeholder='Meal Type' onChange={(event)=>{setrecipe({...recipe,'meal_type':event.target.value})}}></input>
        </div>
         <div class ="mb-3">
          <input class="form control " value={recipe.cuisine} placeholder='Cuisine' onChange={(event)=>{setrecipe({...recipe,'cuisine':event.target.value})}}></input>
        </div>
         <div class ="mb-3 ">
          <img src={recipe.image} height="150px" width="200px" ></img>
          <input class="form control "  type='file' onChange={(event)=>{setrecipe({...recipe,'image':event.target.files[0]})}}></input>
        </div>
        <input type="submit" value="add"></input>
      </form>
    </div>
  )
}

export default Edit
