export default function Button({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="bg-pink-400 text-white px-5 py-2 rounded-full hover:scale-110 transition"
    >
      {children}
    </button>
  );
}