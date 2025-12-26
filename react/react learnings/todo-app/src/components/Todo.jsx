import React, { useEffect } from 'react';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import { Checkbox } from '@mui/material';
import { connect } from 'react-redux';
import { fetchData } from '../action';

const Todo = ({ data, loading, error, fetchData }) => {
  useEffect(() => {
    fetchData() // Fetch data on component mount
  }, []);

  // Function to handle the checkbox toggle
  // const handleToggle = (id) => {
  //   // Update state or handle toggle logic if needed
  //   // (You might need to manage this logic using Redux for persistent state updates)
  // };

  return (
    <div>
      <List>
        {data.map((item) => (
          <ListItem key={item.id}>
            <Checkbox
              checked={item.completed}
              onChange={() => handleToggle(item.id)} // Toggle the completed status
            />
            <ListItemText primary={item.title} />
          </ListItem>
        ))}
      </List>
    </div>
  );
};

// Move mapStateToProps outside the component
const mapStateToProps = (state) => ({
  data: state.data,
  loading: state.loading,
  error: state.error
});

export default connect(mapStateToProps, { fetchData })(Todo);
