import React, { useState } from 'react';
import '../styles/shared.css';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const UserRegister = () => {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!fullName || !email || !password) {
      toast.error('Please fill in all fields');
      return;
    }
    try {
      await axios.post('http://localhost:3000/api/auth/user/register', { fullName, email, password });
      toast.success('Account created');
      setTimeout(() => navigate('/user/login'), 900);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleRegister}>
        <h2>Create your account</h2>

        {/* Switch link */}
        <div className="switch-link">
          <a href="/food-partner/register">Switch to Partner Register</a>
        </div>

        <p className="lead">Sign up to order delicious meals near you.</p>

        <div className="form-group">
          <label htmlFor="user-name">Full name</label>
          <input
            id="user-name"
            className="form-input"
            value={fullName}
            onChange={e => setFullName(e.target.value)}
            placeholder="Full name"
          />
        </div>

        <div className="form-group">
          <label htmlFor="user-email">Email</label>
          <input
            id="user-email"
            type="email"
            className="form-input"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="Enter your email"
          />
        </div>

        <div className="form-group">
          <label htmlFor="user-password">Password</label>
          <input
            id="user-password"
            type="password"
            className="form-input"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Enter your password"
          />
        </div>

        <button type="submit" className="auth-button">Create account</button>

        <p className="auth-footer">
          Already have an account? <a href="/user/login">Sign in</a>
        </p>
      </form>
    </div>
  );
};

export default UserRegister;
