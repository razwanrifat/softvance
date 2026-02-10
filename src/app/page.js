import Hero from "./components/Hero.jsx";
import Image from "next/image";
import LatestSoundEffecr from "./components/LatestSoundEffecr.jsx";
import PopularSoundEffect from "./components/PopularSoundEffect.jsx";
import PopularSoundEffect2 from "./components/PopularSoundEffect2.jsx";

export default function Home() {
  return (
    <div >
   <Hero></Hero>
   <LatestSoundEffecr></LatestSoundEffecr>
   <PopularSoundEffect2></PopularSoundEffect2>
   <PopularSoundEffect></PopularSoundEffect>
    </div>
  );
}
