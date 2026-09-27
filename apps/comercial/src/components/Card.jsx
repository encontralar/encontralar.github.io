import './Card.css';

export default function Card({ 
  children, 
  title, 
  subtitle,
  icon,
  actions,
  className = '',
  variant = 'default',
  ...props 
}) {
  return (
    <div className={`card card-${variant} ${className}`} {...props}>
      {(title || icon || subtitle) && (
        <div className="card-header">
          {icon && <div className="card-icon">{icon}</div>}
          <div className="card-header-content">
            {title && <h3 className="card-title">{title}</h3>}
            {subtitle && <p className="card-subtitle">{subtitle}</p>}
          </div>
          {actions && <div className="card-actions">{actions}</div>}
        </div>
      )}
      <div className="card-content">
        {children}
      </div>
    </div>
  );
}