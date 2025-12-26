import React from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';


const Add = () => {
  return (
    <Box>
       <br /> <h2>New Movie</h2><br />
    <TextField id="outlined-basic" label="ID" variant="outlined" /><br /><br />
    <TextField id="outlined-basic" label="Movie Name" variant="outlined" /><br /><br />
    <TextField id="outlined-basic" label="Movie Release Year" variant="outlined" /><br /><br />
    <TextField id="outlined-basic" label="Category" variant="outlined" /><br /><br />
    <TextField id="outlined-basic" label="Director" variant="outlined" /><br /><br />
    <TextField id="outlined-basic" label="Language" variant="outlined" /><br /><br />
    <button variant="contained">Submit</button>
  </Box>
  )
}

export default Add