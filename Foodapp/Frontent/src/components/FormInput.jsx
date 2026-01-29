import React from 'react';
import '../styles/shared.css';

const FormInput = ({ label, type, value, onChange }) => {
  return (
    <div className="form-input">
      <label className="form-label">{label}</label>
      <input
        className="form-field"
        type={type}
        value={value}
        onChange={onChange}
        required
      />
    </div>
  );
};

export default FormInput;