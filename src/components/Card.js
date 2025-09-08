import React from "react";

function Card({ title, desc, status, children }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="text-gray-600 mt-2">{desc}</p>
      <span
        className={`inline-block mt-3 px-3 py-1 rounded-full text-sm font-medium ${
          status === "Completed"
            ? "bg-green-100 text-green-700"
            : "bg-yellow-100 text-yellow-700"
        }`}
      >
        {status}
      </span>
      <div className="mt-4 flex gap-3">{children}</div>
    </div>
  );
}

export default Card;
