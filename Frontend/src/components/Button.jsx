import { motion } from 'framer-motion';

const Button = ({ children, variant = 'primary', size = 'md', className = '', ...props }) => {
  const baseStyles = 'font-medium tracking-wide rounded-xl transition-all duration-300';
  
  const variants = {
    primary: 'bg-primary text-white hover:bg-secondary shadow-md hover:shadow-lg',
    secondary: 'bg-secondary text-white hover:bg-primary shadow-md hover:shadow-lg',
    accent: 'bg-accent text-textPrimary hover:bg-highlight shadow-md hover:shadow-lg',
    outline: 'border-2 border-primary text-primary hover:bg-primary hover:text-white',
    ghost: 'text-primary hover:bg-highlight',
    danger: 'bg-error text-white hover:bg-red-700 shadow-md hover:shadow-lg',
  };
  
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-6 py-2.5 text-base',
    lg: 'px-8 py-3 text-lg',
  };
  
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
