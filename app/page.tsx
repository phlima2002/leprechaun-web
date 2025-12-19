import { Hero } from "../app/components/sections/hero";
import { SecondSection } from "./components/sections/secondsection"

export default function Home() {
  return (
    // bg-woodsmoke-950 garante que se a tela for maior que 1440px, as bordas continuem escuras
    <main className="min-h-screen w-full bg-woodsmoke-950 flex flex-col items-center">

      {/* O Hero já tem max-w-1440px configurado internamente */}
      <Hero />
      <SecondSection />

    </main>
  );
}