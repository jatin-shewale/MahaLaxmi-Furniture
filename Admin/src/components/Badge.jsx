const Badge = ({ children, variant = 'default', className = '' }) => {
  const variants = {
    default: 'bg-primary text-white',
    success: 'bg-success text-white',
    error: 'bg-error text-white',
    warning: 'bg-yellow-500 text-white',
    info: 'bg-blue-500 text-white',
    accent: 'bg-accent text-textPrimary',
  };
  
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
};

export default Badge;
