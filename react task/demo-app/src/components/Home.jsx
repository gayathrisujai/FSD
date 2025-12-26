import React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';

const rows=[
    {
      "id": 1,
      "movieName": "The Matrix",
      "moviereleaseyear": 1999,
      "category": "Sci-Fi",
      "director": "The Wachowskis",
      "language": "English"
    },
    {
      "id": 2,
      "movieName": "Avatar",
      "moviereleaseyear": 2009,
      "category": "Fantasy",
      "director": "James Cameron",
      "language": "English"
    },
    {
      "id": 3,
      "movieName": "Interstellar",
      "moviereleaseyear": 2014,
      "category": "Sci-Fi",
      "director": "Christopher Nolan",
      "language": "English"
    },
    {
      "id": 4,
      "movieName": "Your Name",
      "moviereleaseyear": 2016,
      "category": "Animation",
      "director": "Makoto Shinkai",
      "language": "Japanese"
    }
  ]
  
  
const Home = () => {
  return (
    <TableContainer component={Paper}>
    <Table sx={{ minWidth: 650 }} aria-label="simple table">
      <TableHead>
        <TableRow>
          <TableCell>ID</TableCell>
          <TableCell align="right">Movie Name</TableCell>
          <TableCell align="right">Movie Release Year</TableCell>
          <TableCell align="right">Category</TableCell>
          <TableCell align="right">Director</TableCell>
          <TableCell align="right">Language</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {rows.map((row) => (
          <TableRow
            key={row.name}
            sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
          >
            <TableCell component="th" scope="row">
              {row.id}
            </TableCell>
            <TableCell align="right">{row.movieName}</TableCell>
            <TableCell align="right">{row.moviereleaseyear}</TableCell>
            <TableCell align="right">{row.category}</TableCell>
            <TableCell align="right">{row.director}</TableCell>
            <TableCell align="right">{row.language}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </TableContainer>
  )
}

export default Home