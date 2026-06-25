import SmoothScroll from "@/components/SmoothScroll";
import { PhotosProvider } from "@/components/PhotosProvider";
import { getAvailablePhotos } from "@/lib/photos";
import Hero from "@/components/sections/Hero";
import Intro from "@/components/sections/Intro";
import Timeline from "@/components/sections/Timeline";
import Gallery from "@/components/sections/Gallery";
import Message from "@/components/sections/Message";
import Finale from "@/components/sections/Finale";

export default function Home() {
  // Calculado no servidor (build/SSG): só fotos que existem de verdade.
  const availablePhotos = getAvailablePhotos();

  return (
    <SmoothScroll>
      <PhotosProvider available={availablePhotos}>
        <main className="relative">
          <Hero />
          <Intro />
          <Timeline />
          <Gallery />
          <Message />
          <Finale />
        </main>
      </PhotosProvider>
    </SmoothScroll>
  );
}
