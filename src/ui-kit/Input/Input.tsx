import React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input: React.FC<InputProps> = ({ label, error, ...rest }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      {label && <label style={{ fontSize: 14, fontWeight: 500 }}>{label}</label>}
      <input
        {...rest}
        style={{
          padding: '8px 12px',
          border: `1px solid ${error ? '#e53935' : '#ccc'}`,
          borderRadius: 6,
          fontSize: 14,
          outline: 'none',
          ...rest.style,
        }}
      />
      {error && <span style={{ fontSize: 12, color: '#e53935' }}>{error}</span>}
    </div>
  );
};