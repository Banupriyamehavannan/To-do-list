import React from "react";

function Button({ children, variant = "primary", onClick }) {
  const base = "px-5 py-2 rounded-lg font-medium transition-all duration-300";
  
  const styles = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 shadow",
    danger: "bg-red-600 text-white hover:bg-red-700 shadow",
    secondary: "bg-gray-500 text-white hover:bg-gray-600 shadow",
    success: "bg-green-600 text-white hover:bg-green-700 shadow",
  };

  return (
    <button className={`${base} ${styles[variant]}`} onClick={onClick}>
      {children}
    </button>
  );
}

export default Button;
