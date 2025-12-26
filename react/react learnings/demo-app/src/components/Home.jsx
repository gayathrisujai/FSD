import React from 'react'
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { border } from '@mui/system';

const data = [
    {
        Id: 1,
        Name: "John Doe",
        Department: "Engineering",
        Location: "New York"
    },
    {
        Id: 2,
        Name: "Jane Smith",
        Department: "Marketing",
        Location: "San Francisco"
    },
    {
        Id: 3,
        Name: "Michael Johnson",
        Department: "Finance",
        Location: "Chicago"
    },
    {
        Id: 4,
        Name: "Emily Davis",
        Department: "Human Resources",
        Location: "Los Angeles"
    }
]


const Home = () => {


    return (
        
        <TableContainer component={Paper}>
            <Table sx={{ minWidth: 650 }} aria-label="simple table">
                <TableHead>
                    <TableRow>
                        <TableCell align="center"  sx={{ fontWeight: 'bold' }}>ID</TableCell>
                        <TableCell align="center"  sx={{ fontWeight: 'bold' }}>NAME</TableCell>
                        <TableCell align="center" sx={{ fontWeight: 'bold' }}>DEPARTMENT</TableCell>
                        <TableCell align="center" sx={{ fontWeight: 'bold' }}>LOCATION</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {data.map((row) => (
                        <TableRow 
                            key={data.name}
                            sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                        >
                            <TableCell component="th" scope="row" align="center">
                                {row.Id}
                            </TableCell>
                            <TableCell align="center">{row.Name}</TableCell>
                            <TableCell align="center">{row.Department}</TableCell>
                            <TableCell align="center">{row.Location}</TableCell>
                            {/* <TableCell align="center">{row.protein}</TableCell> */}
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>)
}


export default Home


