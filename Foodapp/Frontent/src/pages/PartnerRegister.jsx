import React, { useState } from 'react';
import '../styles/shared.css';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const PartnerRegister = () => {
  const navigate = useNavigate();
  const [restaurantName, setRestaurantName] = useState('');
  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!restaurantName || !contactName || !phone || !address || !email || !password) {
      toast.error('Please fill in all fields');
      return;
    }
    try {
      await axios.post(
        'http://localhost:3000/api/auth/food-partner/register',
        { name: restaurantName, contactName, phone, address, email, password }
      );
      toast.success('Partner account created');
      setTimeout(() => navigate('/create-food'), 900);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleRegister}>
        <h2>Create partner account</h2>

        {/* Switch link */}
        <div className="switch-link">
          <a href="/user/register">Switch to User Register</a>
        </div>

        <p className="lead">Sign up to manage your restaurant and orders.</p>

        <div className="form-group">
          <label htmlFor="partner-name">Restaurant name</label>
          <input
            id="partner-name"
            className="form-input"
            value={restaurantName}
            onChange={e => setRestaurantName(e.target.value)}
            placeholder="Restaurant name"
          />
        </div>

        <div className="form-group">
          <label htmlFor="contact-name">Contact name</label>
          <input
            id="contact-name"
            className="form-input"
            value={contactName}
            onChange={e => setContactName(e.target.value)}
            placeholder="Your full name"
          />
        </div>

        <div className="form-group">
          <label htmlFor="partner-phone">Phone</label>
          <input
            id="partner-phone"
            className="form-input"
            value={phone}
            onChange={e => setPhone(e.target.value)}
            placeholder="Phone number"
          />
        </div>

        <div className="form-group">
          <label htmlFor="partner-address">Address</label>
          <input
            id="partner-address"
            className="form-input"
            value={address}
            onChange={e => setAddress(e.target.value)}
            placeholder="Restaurant address"
          />
        </div>

        <div className="form-group">
          <label htmlFor="partner-email">Email</label>
          <input
            id="partner-email"
            type="email"
            className="form-input"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="business@example.com"
          />
        </div>

        <div className="form-group">
          <label htmlFor="partner-password">Password</label>
          <input
            id="partner-password"
            type="password"
            className="form-input"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Password"
          />
        </div>

        <button type="submit" className="auth-button">Create account</button>

        <p className="auth-footer">
          Already have an account? <a href="/food-partner/login">Sign in</a>
        </p>
      </form>
    </div>
  );
};

export default PartnerRegister;
