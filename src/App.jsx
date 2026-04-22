import Hero from "./components/layout/Hero";
import Gallery from "./components/layout/Gallery";
import LoveMessage from "./components/layout/LoveMessage";

import FloatingHearts from "./components/effects/FloatingHearts";
import Petals from "./components/effects/Petals";

import SecretMessage from "./components/interactive/SecretMessage";

export default function App() {
  return (
    <div className="relative overflow-hidden">
      <FloatingHearts />
      <Petals />

      <Hero />
      <Gallery />
      <LoveMessage />

    </div>
  );
}