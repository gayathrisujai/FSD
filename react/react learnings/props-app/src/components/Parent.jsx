import React, { useState } from 'react'
import Child from './Child'

const parent = () => {
    const [name,setName]=useState("Tiya")
    const age=34;
  return (
    <div>
      <Child fname={name} fage={age}/>
    </div>
  )
}

export default parent