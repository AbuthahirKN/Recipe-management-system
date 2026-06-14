import React from 'react'
import { deleterecipe, detailrecipe, readreviews } from '../services/apicalls'
import { useLocation,useNavigate } from 'react-router-dom'
import { useState} from 'react'
import { useEffect } from 'react'
function Recipe_detail() {
    const [recipe,setrecipe]=useState({})
    const[review,setreview]=useState([])
    const {search}=useLocation()
    const navigate=useNavigate()
      console.log(search)
    const queryParams= new URLSearchParams(search)
    let i=queryParams.get('id')
     async function fechrecipe(){
       let res= await detailrecipe(i)
         console.log(res)
         let s=res.data
         setrecipe(s)
      }
       async function readreview(i){
        let r= await readreviews(i)
        console.log(r.data)
        setreview(r.data)
        
      }
      function addreview(i){
        console.log(i)
        navigate(`/review?id=${i}`)
      }
      async function removerecipe(i){
        let res=await deleterecipe(i)
        console.log(res)
        if(res=='204'){
          navigate('/')
        }
        else{
          console.log('not deleted')
        }


      }
      function update(i){
        navigate(`/edit?id=${i}`)
      }
      useEffect(()=>{fechrecipe()},[])
  return (
    <div className="container w-50 p-5 mt-3">
      <h2 className="text-center text-danger">Recipe Details</h2>
      
        <table className="table table-bordered border border-black mt-3 text-center">
          <tbody>
            <tr>
              <th>Recipe Name</th>
              <td>{recipe.title}</td>
            </tr>
            <tr>
              <th>Ingredients</th>
              <td>{recipe.ingredients}</td>
            </tr>
            <tr>
              <th>Instructions</th>
              <td>{recipe.instructions}</td>
            </tr>
            <tr>
              <th>Meal Type</th>
              <td>{recipe.meal_type}</td>
            </tr>
            <tr>
              <th>Cuisine</th>
              <td>{recipe.cuisine}</td>
            </tr>
            <tr>
              <th>Image</th>
              <td>
                <img src={recipe.image} height="150px" width="200px" alt={recipe.title} />
              </td>
            </tr>
            
          </tbody>
        </table>
        <div class='ms-3 p-5'>
              <button onClick={()=>update(recipe.id)} >Edit</button>
              <button onClick={()=>removerecipe(recipe.id)}>Delete</button>
              <button onClick={()=>readreview(recipe.id)}>reviews</button>
              <button onClick={()=>addreview(recipe.id)} >Add Review</button>
        </div>
        <hr></hr>
        {review?
        <>
        <h3>List Of All Reviews</h3>

           <hr></hr>
           {review.map((i)=><div>
          <p>Review:  {i.user}</p>
          <p>Rating:  {i.rating}</p>
          <p>comments:  {i.comments}</p>
          <p>Reviewed on:  {i.created}</p>
          </div>
          )}
         </>
        :<div></div>}
        </div>
  )
}

export default Recipe_detail
