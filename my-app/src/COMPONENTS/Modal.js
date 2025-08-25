import React from "react";

function Modal({ isOpen, onClose, title, children }) {
  if (!isOpen) return null; // don't render if closed

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white rounded-xl shadow-lg p-6 max-w-sm w-full relative">
        {/* Close Button (top-right) */}
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-800"
        >
          ✖
        </button>

        {/* Title */}
        {title && <h2 className="text-xl font-bold text-gray-800 mb-4">{title}</h2>}

        {/* Content passed inside */}
        <div>{children}</div>
      </div>
    </div>
  );
}

export default Modal;
