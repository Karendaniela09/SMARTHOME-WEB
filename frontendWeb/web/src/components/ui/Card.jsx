export const Card = ({ children, className = '', noPadding = false }) => {
  return (
    <div
      className={`bg-white dark:bg-[#1a1a1a] border border-[#e5e5e5] dark:border-[#333333] ${
        !noPadding ? 'p-6' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
};

export const CardHeader = ({ children, className = '' }) => {
  return <div className={`mb-4 ${className}`}>{children}</div>;
};

export const CardTitle = ({ children, className = '' }) => {
  return <h3 className={`${className}`}>{children}</h3>;
};

export const CardContent = ({ children, className = '' }) => {
  return <div className={className}>{children}</div>;
};
