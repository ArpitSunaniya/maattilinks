import axios from 'axios';
import React, { useState } from 'react'

const USR = () => {
    const [file , setFile] = useState();

    const handlefile = (e) =>{
        setFile(e.target.files[0]);
    }

    const handleupload =(e) =>{
      const formdata = new FormData();
      formdata.append('image',file)
      axios.post('http://localhost:8000/upload',formdata)
      .then((res) => {
      if(res.data.status === 'Success'){
        console.log("image uploaded successfully");
      } else{
        console.log('failed ')
      }
    })
    .catch((error) => {
      console.log(error);
    });   
    }
  return (
    <>
   <h1> here is user registration form and image upload practice </h1>

   <input type='file' onChange={handlefile} />
   <button type='submit' onClick={handleupload} >submit</button>
    </>
  )
  }


export default USR;