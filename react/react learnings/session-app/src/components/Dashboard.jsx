import React from 'react'

const Dashboard = () => {

    const user = sessionStorage.getItem("username");   //use localStorage instead of sessionStorage to save the value locally 
  return (
    <>
    
    <div>Dashboard</div>
    <h2>Welcome {user}</h2>
    </>
  )
}

export default Dashboard