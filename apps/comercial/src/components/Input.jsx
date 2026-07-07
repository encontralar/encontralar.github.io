import './Input.css';

export default function Input({ 
  label, 
  error,
  helperText,
  icon,
  className = '',
  ...props 
}) {
  return (
    <div className={`input-group ${className}`}>
      {label && <label className="input-label">{label}</label>}
      <div className="input-wrapper">
        {icon && <span className="input-icon">{icon}</span>}
        <input 
          className={`input ${error ? 'input-error' : ''} ${icon ? 'input-with-icon' : ''}`}
          {...props} 
        />
      </div>
      {(error || helperText) && (
        <p className={`input-message ${error ? 'input-error-message' : 'input-helper'}`}>
          {error || helperText}
        </p>
      )}
    </div>
  );
}