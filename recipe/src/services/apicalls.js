import axios from 'axios'

export async function getallrecipe(){
     let t=localStorage.getItem('Token')
     let h={'Authorization':'token'+t}
    return axios.get("http://127.0.0.1:8000/recipe/",{'headers':h})

}

export async function detailrecipe(id) {
       let t=localStorage.getItem('Token')
     let h={'Authorization':'token'+t}
    return axios.get(`http://127.0.0.1:8000/recipe/${id}/`,{'headers':h})
}

export async function createrecipe(data){
    let t=localStorage.getItem('Token')
    let h={'content-type':'multipart/form-data','Authorization':'token'+t}
    return axios.post(`http://127.0.0.1:8000/recipe/`,data,{'headers':h})
}

export async function editrecipe(id,data){
    let t=localStorage.getItem('Token')
    let h={'content-type':'multipart/form-data','Authorization':'token'+t}
    return await axios.put(`http://127.0.0.1:8000/recipe/${id}/`,data,{'headers':h})
}
export async function deleterecipe(id){
        let t=localStorage.getItem('Token')
     let h={'Authorization':'token '+t}
    return await axios.delete(`http://127.0.0.1:8000/recipe/${id}/`,{'headers':h})
}

export async function signupuser(data){
     return await axios.post( "http://127.0.0.1:8000/users/",data)
}

export async function loginuser(data){
     return await axios.post( "http://127.0.0.1:8000/login/",data)
}
 
export async function logoutusers(){
    let t=localStorage.getItem('Token')
    console.log(t)
     let h={'Authorization':'Token '+t}
     return await axios.get( "http://127.0.0.1:8000/logout/",{headers:h})
}
export async function searchdetails(word) {
      let t=localStorage.getItem('Token')
     let h={'Authorization':'token '+t}
    let p={'search':word}
    return await axios.get("http://127.0.0.1:8000//search",{params:p,headers:h})
}
export async function readreviews(i){
    return await axios.get(`http://127.0.0.1:8000/readreview/${i}`)

}
export async function addreview(data){
    let t=localStorage.getItem('Token')
    let h={'Authorization':'token '+t}
    return await axios.post('http://127.0.0.1:8000/createreview/',data,{'headers':h})
   
}