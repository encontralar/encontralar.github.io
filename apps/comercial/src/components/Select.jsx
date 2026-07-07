import './Select.css';

export default function Select({ 
  label, 
  options = [],
  error,
  helperText,
  className = '',
  ...props 
}) {
  return (
    <div className={`select-group ${className}`}>
      {label && <label className="select-label">{label}</label>}
      <select 
        className={`select ${error ? 'select-error' : ''}`}
        {...props}
      >
        <option value="">Selecione uma opção</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {(error || helperText) && (
        <p className={`select-message ${error ? 'select-error-message' : 'select-helper'}`}>
          {error || helperText}
        </p>
      )}
    </div>
  );
}