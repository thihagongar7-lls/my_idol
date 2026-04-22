import { useState } from "react";

export default function SecretMessage() {
  const [show, setShow] = useState(false);

  return (
    <div className="text-center my-10">
      <button 
        onClick={() => setShow(true)}
        className="bg-pink-400 text-white px-6 py-2 rounded-full"
      >
        🎁 Open Secret
      </button>

      {show && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-2xl text-center">
            <h2 className="text-pink-500 text-xl mb-2">💖 Secret 💖</h2>
            <p>You are my favorite person in this universe 🌸</p>
            <button 
              onClick={() => setShow(false)}
              className="mt-3 text-sm text-gray-500"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}