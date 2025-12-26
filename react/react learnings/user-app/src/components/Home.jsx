import React, { useEffect, useState } from 'react'
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { border } from '@mui/system';
import axios from 'axios';
import { styled } from '@mui/material/styles';


// const data = [
//     {
//         Id: 1,
//         Name: "John Doe",
//         Department: "Engineering",
//         Location: "New York"
//     },
//     {
//         Id: 2,
//         Name: "Jane Smith",
//         Department: "Marketing",
//         Location: "San Francisco"
//     },
//     {
//         Id: 3,
//         Name: "Michael Johnson",
//         Department: "Finance",
//         Location: "Chicago"
//     },
//     {
//         Id: 4,
//         Name: "Emily Davis",
//         Department: "Human Resources",
//         Location: "Los Angeles"
//     }
// ]
const StyledTableContainer = styled(TableContainer)({
    width: '90%', // Set custom width
    backgroundColor: 'rgba(255, 255, 255, 0.888)', // Transparent black color
  });

const Home = () => {

    const [rows,setRows]=useState([]);
    // connecting external api
    useEffect(()=>{
        axios.get('https://dummyjson.com/users').then((res)=>{
            setRows(res.data.users);
        })
    },[])
    return (
        
        <StyledTableContainer component={Paper} className='tablestyle' sx={{maxWidth:  900,margin:"auto"}} >

            <Table sx={{ minWidth: 650 }} aria-label="simple table">
                <TableHead>
                    <TableRow>
                        <TableCell align="center"  sx={{ fontWeight: 'bold' }}>First Name</TableCell>
                        <TableCell align="center"  sx={{ fontWeight: 'bold' }}>Last Name</TableCell>
                        <TableCell align="center" sx={{ fontWeight: 'bold' }}>Gender</TableCell>
                        <TableCell align="center" sx={{ fontWeight: 'bold' }}>Email</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {rows.map((row) => (
                        <TableRow 
                            key={row.firstName}
                            sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                        >
                            <TableCell component="th" scope="row" align="center">
                                {row.firstName}
                            </TableCell>
                            <TableCell align="center">{row.lastName}</TableCell>
                            <TableCell align="center">{row.gender}</TableCell>
                            <TableCell align="center">{row.email}</TableCell>
                            {/* <TableCell align="center">{row.protein}</TableCell> */}
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </StyledTableContainer>)
}


export default Home


