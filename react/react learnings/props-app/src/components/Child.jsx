import React from 'react'
//props is a variable 
const child = (props) => {

  return (
    <>
    <div>Name: {props.fname}</div>
    <div>Age: {props.fage}</div>
    </>
  )
}

export default child