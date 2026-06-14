import React, { useEffect, useState } from 'react'
import { getallrecipe } from '../services/apicalls'
import { useNavigate } from 'react-router-dom'
function Home() {
  const [recipe,setrecipe]=useState([])
  const navigate= useNavigate()
 async function fechrecipe(){
   let res= await getallrecipe()
     console.log(res)
     let s=res.data
     setrecipe(s)
  
  }
   function recipedetail(i){
     navigate(`/detail?id=${i}`)
   }
   function add(){
    navigate('/add')
   }
   
  useEffect(()=>{fechrecipe()},[])
  return (
   <div class="container mt-3 text-center">
    <h1 class='mt-3 p-3 text-danger'>Recipe List</h1>
      <div class="row">
        {recipe.map((i) => (
          <div  class="col-3  mx-auto mb-3">
            <div class="card">
              <img src={i.image} class="card-img-top"height='200px' width='100px' alt={i.title} />
              <div class="card-body">
                <h5 class="card-title">{i.title}</h5>
                 <button class='btn btn-warning'onClick={()=>recipedetail(i.id)}>detail</button>
              </div>
            
            </div>
            
          </div>
        ))}
      </div>
      <button class='btn btn-success' onClick={()=>add()}>Add to Recipe</button>
    </div>
  )
}

export default Home
