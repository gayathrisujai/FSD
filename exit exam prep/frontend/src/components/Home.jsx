import React, { useEffect, useState } from 'react'
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';


const Home = () => {
  
  const [exit,setExit] =useState([]);

  useEffect(() =>{
    axiosInstance.get('http://localhost:3000/home/')
     .then(()=>{
      setExit(res.data);
     })
  },[]);

  const handleDelete = (id) => {
    axiosInstance.delete('http://localhost:3000/home/delete/' +id)
  }


  return (
    <Card sx={{ maxWidth: 345 }}>
    <CardMedia
      component="img"
      alt="green iguana"
      height="140"
      image="/static/images/cards/contemplative-reptile.jpg"
    />
    <CardContent>
      <Typography gutterBottom variant="h5" component="div">
        Lizard
      </Typography>
      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
        Lizards are a widespread group of squamate reptiles, with over 6,000
        species, ranging across all continents except Antarctica
      </Typography>
    </CardContent>
    <CardActions>
    <Button size="small" color='primary'>Read More</Button>
      <Button size="small" color='secondary' onClick={() => handleUpdate(course)}>Edit</Button>
      <Button size="small" color='warning' onClick={() => handleDelete()}>Delete</Button>
    </CardActions>
  </Card>

  )
}

export default Home