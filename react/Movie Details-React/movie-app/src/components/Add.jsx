import React from 'react'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useState } from 'react'
// import Paper from '@mui/material/Paper';


const Add = () => {
  const [movie, setMovie] = useState({
    mName: '',
    mYear: '',
    mCategory: '',
    mDirector: '',
    mLanguage: ''
  })

  let fetchValue = (m) => {
    // console.log(event);
    setMovie({ ...movie, [m.target.name]: m.target.value })
  }

  let sentData = () => {
    console.log(movie);
  }

  return (
    // <Paper sx={{
    //   p: 0, // Padding inside the backdrop
    //   backgroundColor: 'rgba(255, 255, 255, 0.7)', // Transparent white background
    //   // display:'table'
    // }} elevation={3}>

      <Box sx={{ padding: '2% 5% 2% 5%' ,backgroundColor: 'rgba(255, 255, 255, 0.888)', margin: '2px 450px 2px 450px'}}>
        <h2>Add New Movie Details</h2>
        <TextField id="standard-basic" label="Movie Name" variant="standard" name="mName" onChange={fetchValue} /><br />
        <TextField id="standard-basic" label="Release Year" variant="standard" name="mYear" onChange={fetchValue} /><br />
        <TextField id="standard-basic" label="Category" variant="standard" name="mCategory" onChange={fetchValue} /><br />
        <TextField id="standard-basic" label="Director" variant="standard" name="mDirector" onChange={fetchValue} /><br />
        <TextField id="standard-basic" label="Language" variant="standard" name="mLanguage" onChange={fetchValue} /><br /><br />
        <Button onClick={sentData} variant="contained">SUBMIT</Button>
      </Box>
      // </Paper>
      );
}

      export default Add