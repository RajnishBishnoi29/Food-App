import React, { useState } from 'react';
import '../styles/shared.css';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

const PartnerLogin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error('Please fill in all fields');
      return;
    }

    try {
      await axios.post(
        'http://localhost:3000/api/auth/food-partner/login',
        { email, password },
        { withCredentials: true }
      );
      toast.success('Login successful');
      setTimeout(() => navigate('/create-food'), 900);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2 style={{ marginBottom: 8, textAlign: 'center' }}>Partner login</h2>

        {/* 👇 Switch link right under the heading */}
        <div className="switch-link">
          <a href="/user/login">Switch to User Login</a>
        </div>

        <p
          style={{
            marginTop: 0,
            marginBottom: 18,
            textAlign: 'center',
            color: 'rgba(230,238,248,0.75)',
          }}
        >
          Access your dashboard and manage orders.
        </p>

        <div className="form-group">
          <label htmlFor="partner-email">Email</label>
          <input
            id="partner-email"
            type="email"
            className="form-input"
            placeholder="business@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="partner-password">Password</label>
          <input
            id="partner-password"
            type="password"
            className="form-input"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button type="submit" className="auth-button">Sign In</button>

        <div className="auth-footer" style={{ marginTop: 12 }}>
          <span style={{ color: 'rgba(230,238,248,0.75)' }}>New partner?</span>
          <a className="alt-link" href="/food-partner/register" style={{ marginLeft: 6 }}>
            Create an account
          </a>
        </div>
      </form>
    </div>
  );
};

export default PartnerLogin;
