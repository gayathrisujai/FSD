import React, { useState } from 'react'
import axios from 'axios'

const Multer = () => {
    const [file,setFile]=useState();

    const upload=()=>{
        const formdata=new FormData();
        formdata.append('file',file);
        axios.post('http://loacalhost:4000/upload',formdata)
        .then(res=>{alert("post successful")})
        .catch(err=>{alert("upload failed")})
    }
    
  return (
    <div>
        <input type="file" onChange={(e) => setFile(e.target.files[0])}/>
        <button onClick={upload}>Upload</button>
    </div>
  )
}

export default Multer