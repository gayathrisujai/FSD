import { Button, TextField } from '@mui/material'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {
    const [user, setUser] = useState({
        username: '',
        password:  ''
    })

    const navigate = useNavigate()
    let updateUser = (e) => {
        setUser({...user, [e.target.name]:e.target.value})
    }

    let sendData = () => {
        if((user.username == "admin") && (user.password == "1234")){
            sessionStorage.setItem("username", "admin");  //use localStorage instead of sessionStorage to save the value locally
            navigate('/dashboard');
        }
        else{
            alert('invalid credentials');
        }
    }
  return (
    <>
    <h1>Login</h1> 
    <TextField required id="standard-basic" label="Username" variant="standard" name="username" value={user.username} onChange={updateUser}/> <br />
    <TextField id="standard-basic" label="Password" type="Password" variant="standard" name="password" value={user.password} onChange={updateUser}/> <br /> <br />
    <Button variant="contained" onClick={sendData}>Submit</Button> <br />
    
    
    </>
  )
}

export default Login