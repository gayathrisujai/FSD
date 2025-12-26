import React from 'react'
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { styled } from '@mui/material/styles';


const movies = [
  {
    movieName: "Inception",
    movieYear: 2010,
    movieCategory: "Sci-Fi",
    movieDirector: "Christopher Nolan",
    movieLanguage: "English"
  },
  {
    movieName: "Parasite",
    movieYear: 2019,
    movieCategory: "Thriller",
    movieDirector: "Bong Joon-ho",
    movieLanguage: "Korean"
  },
  {
    movieName: "The Godfather",
    movieYear: 1972,
    movieCategory: "Crime",
    movieDirector: "Francis Ford Coppola",
    movieLanguage: "English"
  },
  {
    movieName: "Spirited Away",
    movieYear: 2001,
    movieCategory: "Animation",
    movieDirector: "Hayao Miyazaki",
    movieLanguage: "Japanese"
  },
  {
    movieName: "Amélie",
    movieYear: 2001,
    movieCategory: "Romantic Comedy",
    movieDirector: "Jean-Pierre Jeunet",
    movieLanguage: "French"
  }
];

const StyledTableContainer = styled(TableContainer)({
  width: '90%', // Set custom width
  backgroundColor: 'rgba(255, 255, 255, 0.888)', // Transparent black color
});

const Home = () => {
  return (
    <div className='tablepic'>
    <StyledTableContainer component={Paper} sx={{ margin: 'auto' }} >


      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead >
          <TableRow>
            <TableCell align="center" sx={{ fontWeight: 'bold' }}>Movie Name</TableCell>
            <TableCell align="center" sx={{ fontWeight: 'bold' }}>Release Year</TableCell>
            <TableCell align="center" sx={{ fontWeight: 'bold' }}>Category</TableCell>
            <TableCell align="center" sx={{ fontWeight: 'bold' }}>Director</TableCell>
            <TableCell align="center" sx={{ fontWeight: 'bold' }}>Language</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {movies.map((row) => (
            <TableRow
              key={row.name}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell align="center" component="th" scope="row">
                {row.movieName}
              </TableCell>
              <TableCell align="center">{row.movieYear}</TableCell>
              <TableCell align="center">{row.movieCategory}</TableCell>
              <TableCell align="center">{row.movieDirector}</TableCell>
              <TableCell align="center">{row.movieLanguage}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </StyledTableContainer>
    </div>
  );
}

export default Home