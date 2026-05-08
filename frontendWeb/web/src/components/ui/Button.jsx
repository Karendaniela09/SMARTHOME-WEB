export const Button = ({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed';

  const variantStyles = {
    primary: 'bg-[#1866C1] text-white hover:bg-[#145199] border border-[#1866C1]',
    secondary: 'bg-[#87CEEB] text-[#1a1a1a] hover:bg-[#6BBCE8] border border-[#87CEEB]',
    outline: 'bg-transparent text-[#1866C1] hover:bg-[#f5f5f5] border border-[#e5e5e5] dark:hover:bg-[#262626]',
    ghost: 'bg-transparent text-[#1a1a1a] hover:bg-[#f5f5f5] dark:text-[#e5e5e5] dark:hover:bg-[#262626]',
    destructive: 'bg-[#dc2626] text-white hover:bg-[#b91c1c] border border-[#dc2626]',
  };

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2',
    lg: 'px-6 py-3 text-lg',
  };

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
