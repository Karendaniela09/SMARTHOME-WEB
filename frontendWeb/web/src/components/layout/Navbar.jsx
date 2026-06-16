import React from 'react';

export const Navbar = () => {
  return (
    <nav className="bg-white/95 dark:bg-[#090b12] border-b border-[#e5e5e5] dark:border-[#111827] px-6 py-3 backdrop-blur-xl shadow-sm h-14">
      <div className="flex items-center justify-end h-full">
        {/* Aquí puedes colocar notificaciones o dejarlo vacío para un look minimalista */}
      </div>
    </nav>
  );
};

export default Navbar;
