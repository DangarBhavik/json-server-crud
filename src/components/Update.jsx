import axios from 'axios';
import React, { useState ,useEffect} from 'react';
import { useNavigate, useParams } from 'react-router-dom';


function Update() {

    
    const {id} = useParams();
        const [values , setValues]=useState({
        name : "",
        email: "",
        role : "",
        age : "",
        city : ""

})

    useEffect(() => {
        axios.get("http://localhost:5000/users/"+ id)
            .then(res => setValues(res.data))
            .catch(err => console.log(err))
    },[])


const Navigate = useNavigate();
const handleUpate = (event)=>{
    
    event.preventDefault();
    axios.put("http://localhost:5000/users/"+ id,values)
    .then(res=> Navigate("/"))
    .then(err => console.log(err))
}

  return (
     <>
    <div>
      <div>
        <h1>Edit User</h1>
      </div>
      <form onSubmit={handleUpate}>
        <div>
            <input type="text" name='name' placeholder="Name" value={`${values.name}`} onChange={e=>setValues({...values,name: e.target.value})}/>
        </div>
         <div>
            <input type="email" name='email' placeholder='email' value={`${values.email}`} onChange={e=>setValues({...values,email: e.target.value})}/>
        </div>
         <div>
            <input type="text" name='role' placeholder='role' value={`${values.role}`} onChange={e=>setValues({...values,role: e.target.value})}/>
        </div>
         <div>
            <input type="number" name='age' placeholder='age' value={`${values.age}`} onChange={e=>setValues({...values,age: e.target.value})}/>
        </div>
         <div>
            <input type="city" name='city' placeholder='city' value={`${values.city}`} onChange={e=>setValues({...values,city: e.target.value})}/>
        </div>
        <button>Update</button>
      </form>
      </div>
    </>
  );
}

export default Update;