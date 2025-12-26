import React from 'react'
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import { useState } from 'react'

const Add = ({person}) => {
  const [employee, setEmployee] = useState({
    empId: person.empId,
    empName: person.empName,
    empDept: person.empDept,
    empLoc: person.empLoc
  })

  let fetchValue = (e) => {
    // console.log(event);
    setEmployee({ ...employee, [e.target.name]: e.target.value })
  }

  let sentData = () => {
    console.log(employee);
  }

  return (

    // <button>Add New</button>
    <Box sx={{ padding: '2% 5% 2% 5%', backgroundColor: 'rgba(255, 255, 255, 0.888)', margin: '2px 450px 2px 450px' }}>
      <h2>New Employee</h2><br />

      <TextField id="outlined-basic"
        // onChange={ }
        value={employee.empId}
        label="Id"
        variant="outlined"
        name="empId"
        onChange={fetchValue} /><br /><br />

      <TextField id="outlined-basic"
        value={employee.empName} 
        label="Name"
        variant="outlined"
        name="empName"
        onChange={fetchValue} /><br /><br />

      <TextField id="outlined-basic"
        value={employee.empDept} 
        label="Department"
        variant="outlined"
        name="empDept"
        onChange={fetchValue} /><br /><br />

      <TextField id="outlined-basic"
        value={employee.empLoc} 
        label="Location"
        variant="outlined"
        name="empLoc"
        onChange={fetchValue} /><br /><br />

      <Button onClick={sentData} variant="contained">SUBMIT</Button>
    </Box>
  )
}

export default Add