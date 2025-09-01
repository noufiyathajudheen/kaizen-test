import { X } from "lucide-react";

const Dialog = ({ title, children, onClose }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/70 z-50">
      <div className="p-6 rounded-lg bg-black/60 backdrop-blur-2xl border border-white/20 w-full max-w-md relative text-white shadow-lg">
        <button
          className="absolute top-3 right-3 text-gray-300 hover:text-white"
          onClick={onClose}
        >
          <X className="w-5 h-5" />
        </button>
        <h2 className="text-lg font-semibold mb-4">{title}</h2>
        {children}
      </div>
    </div>
  );
};

export default Dialog;
