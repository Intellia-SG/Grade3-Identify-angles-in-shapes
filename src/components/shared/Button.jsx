import React from 'react';

export default function Button({ children, onClick, variant = 'primary', className = '', ...props }) {
  return (
    <button
      onClick={onClick}
      className={`btn btn-${variant} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
