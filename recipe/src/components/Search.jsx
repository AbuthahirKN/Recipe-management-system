import React, { useEffect, useState } from 'react'
import { searchdetails } from '../services/apicalls'
import { useLocation } from 'react-router-dom'

function Search() {
     const {search}=useState('')
    const location = useLocation()
    const [recipe,setrecipe]=useState([])
       const queryParams=new URLSearchParams(search)
       const word=queryParams.get('w')
       async function searchrecipe(){
        console.log('search')
        let res=await searchdetails(word)
        console.log(res.data)
         setrecipe(res.data)
    
       }
        useEffect(()=>{searchrecipe()},[])
  return (
     <div>
      <div className="container border border-2 mt-4 p-4 mb-3 shadow">
        <h3 className="text-center text-primary mt-3 mb-3">
          search results
          </h3>
          {Array.isArray(recipe)?
        
        <table className="table table-bordered table-striped">
          <thead>
            <tr>
              <th>Image</th>
              <th>Recipe Name</th>
              <th>Ingredients</th>
              <th>Instructions</th>
              <th>Meal Type</th>
              <th>Cuisine</th>
            </tr>
          </thead>
          <tbody>
            {recipe.map((i)=><tr>
              <td><img src={i.image_url} height='100px' width='100px'></img></td>
              <td>{i.title}</td>
              <td>{i.ingredients}</td>
              <td>{i.instructions}</td>
              <td>{i.meal_type}</td>
              <td>{i.cuisine}</td>
            </tr>)}
            </tbody>
        </table>:<div> No results</div>}
      </div>
    </div>
  )
}

export default Search
