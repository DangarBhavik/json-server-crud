import axios from 'axios';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Create() {
    const [values , setValues]=useState({
        name : "",
        email: "",
        role : "",
        age : "",
        city : ""

})
const Navigate = useNavigate();
const HandleSubmit = (event)=>{
    
    event.preventDefault();
    axios.post("http://localhost:5000/users",values)
    .then(res=> Navigate("/"))
    .then(err => console.log(err))
}
  return (
    <>
    <div>
      <div>
        <h1>Add New User</h1>
      </div>
      <form onSubmit={HandleSubmit}>
        <div>
            <input type="text" name='name' placeholder='Name' onChange={e=>setValues({...values,name: e.target.value})}/>
        </div>
         <div>
            <input type="email" name='email' placeholder='email' onChange={e=>setValues({...values,email: e.target.value})}/>
        </div>
         <div>
            <input type="text" name='role' placeholder='role' onChange={e=>setValues({...values,role: e.target.value})}/>
        </div>
         <div>
            <input type="number" name='age' placeholder='age' onChange={e=>setValues({...values,age: e.target.value})}/>
        </div>
         <div>
            <input type="city" name='city' placeholder='city' onChange={e=>setValues({...values,city: e.target.value})}/>
        </div>
        <button>Submit</button>
      </form>
      </div>
    </>
  );
}

export default Create;