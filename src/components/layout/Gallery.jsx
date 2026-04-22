import img1 from "../../assets/img1.jpg";
import img2 from "../../assets/img2.jpg";
import img3 from "../../assets/img3.jpg";
import FlipCard from "../interactive/FlipCard";
import SecretMessage from "../interactive/SecretMessage";



export default function Gallery() {
  const reasons = [
    "Your smile is everything 😊",
    "You inspire me every day 🌸",
    "You make me happy without knowing 💕",
  ];

  const images = [img1, img2, img3];

  return (
    <>
      <div className="p-10 bg-pink-50 text-center">
        <h2 className="text-3xl text-pink-500 mb-4">💌 A Letter</h2>

        <p className="max-w-xl mx-auto text-gray-600 leading-8">
          Even if you never know me, I just want you to be happy 💖 Watching you
          from afar is enough for me 🌸 You are my silent happiness...
        </p>

        <SecretMessage />
      </div>

      <div className="p-10 bg-white text-center">
        <h2 className="text-3xl text-pink-500 mb-6">Why I Like You 💖</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {reasons.map((r, i) => (
            <div
              key={i}
              className="bg-pink-100 p-6 rounded-2xl shadow hover:scale-105 transition"
            >
              {r}
            </div>
          ))}
        </div>
      </div>

      <div className="p-10 bg-pink-50">
        <h2 className="text-3xl text-center text-pink-500 mb-6">
          Cute Moments
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((img, i) => (
            <img
              key={i}
              src={img}
              className="rounded-2xl hover:scale-110 hover:rotate-2 transition duration-300"
            />
          ))}
        </div>

        <FlipCard />
      </div>
    </>
  );
}
