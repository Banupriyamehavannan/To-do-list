import React from "react";

function Input({ label, type = "text", value, onChange }) {
  return (
    <div className="relative mb-4">
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder=" "
        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none peer"
      />
      <label
        className="absolute left-3 top-2 text-gray-500 text-sm transition-all peer-placeholder-shown:top-2.5 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base peer-focus:top-0 peer-focus:text-xs peer-focus:text-blue-600"
      >
        {label}
      </label>
    </div>
  );
}

export default Input;
