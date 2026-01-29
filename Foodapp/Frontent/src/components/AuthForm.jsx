import React from 'react';
import FormInput from './FormInput';
import '../styles/shared.css';

const AuthForm = ({ title, isRegister }) => {
  return (
    <div className="auth-form">
      <h2>{title}</h2>
      <form>
        <FormInput type="text" placeholder="Email" required />
        <FormInput type="password" placeholder="Password" required />
        {isRegister && <FormInput type="password" placeholder="Confirm Password" required />}
        <button type="submit">{isRegister ? 'Register' : 'Login'}</button>
      </form>
    </div>
  );
};

export default AuthForm;