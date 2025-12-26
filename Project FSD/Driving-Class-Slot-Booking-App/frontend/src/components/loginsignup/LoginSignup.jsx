import React, { useState } from 'react';
import './LoginSignup.css';
import axiosInstance from '../../axiosinterceptor'; 
import { useNavigate } from 'react-router-dom';

const LoginSignup = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ userEmail: '', password: '', username: '', phone: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const toggleForm = () => {
    setIsLogin(!isLogin);
    setError('');
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint = isLogin ? "/user/login" : "/user/register";
    try {
      const response = await axiosInstance.post(endpoint, formData);
      alert(response.data.message);
      if (isLogin && response.data.usertoken) {
        localStorage.setItem("token", response.data.usertoken);
        navigate('/');
      } else {
        toggleForm(); // Switch to login after successful registration
      }
    } catch (err) {
      setError(isLogin ? "Invalid login credentials" : "Registration failed. Please try again.");
    }
  };

  return (
    <div className="login-signup-container">
      <h1>{isLogin ? 'Login' : 'Sign Up'}</h1>
      <form onSubmit={handleSubmit}>
        {!isLogin && (
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
            required
          />
        )}
        <input
          type="email"
          name="userEmail"
          placeholder="Email"
          value={formData.userEmail}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />
        {!isLogin && (
          <input
            type="text"
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
          />
        )}
        <button type="submit">{isLogin ? 'Login' : 'Sign Up'}</button>
        {error && <p className="error-message">{error}</p>}
      </form>
      <p onClick={toggleForm} className="toggle-link">
        {isLogin ? 'Don’t have an account? Sign Up' : 'Already have an account? Login'}
      </p>
    </div>
  );
};

export default LoginSignup;
