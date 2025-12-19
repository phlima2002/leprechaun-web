import Image from "next/image";
import { Button } from "@/app/components/ui/button";
import logoBrand from "@/app/images/logo.svg";
import heroBg from "@/app/images/herobg.png";

export function Hero() {
  return (
    <section className="relative w-full h-[615px] overflow-hidden flex flex-col items-center">
      
      {/* Backgrounds */}
      <div className="absolute inset-0 bg-woodsmoke-950 -z-30" />
      <Image
        src={heroBg}
        alt="Hero Background"
        fill
        priority
        quality={90}
        className="object-cover pointer-events-none opacity-90" 
      />

      {/* WRAPPER GERAL */}
      <div className="w-full h-full relative z-20 flex flex-col">
        
        {/* --- NAVBAR --- */}
        <nav className="
          w-full h-[32px] flex items-center justify-start
          mt-[30px] px-[30px] md:px-[100px] gap-0 md:gap-[413px]
        ">
          <div className="relative w-[190px] h-[32px] shrink-0">
            <Image
              src={logoBrand}
              alt="Logo Brand"
              fill
              className="object-contain object-left" 
              priority
            />
          </div>
        </nav>

        {/* --- MIDDLE CONTENT --- */}
        <div className="
          flex flex-col items-center mx-auto
          w-[336px]           
          mt-[125px]          
          gap-4               
          md:w-[908.36px]
          md:mt-[125.34px]
          md:gap-[40.51px]
        ">
          
          {/* HEADINGS CONTAINER */}
          <div className="
            flex flex-col items-center text-center w-full
            gap-4 md:gap-[40.51px]
          ">
            {/* TÍTULO (H1) */}
            <h1 className="
              font-serif font-medium text-white leading-[100%]
              text-[52px] tracking-[-5.06px]
              md:text-[90px] md:tracking-[-5.06px]
            ">
              <span className="block md:hidden">
                We Invest Solely <br /> In Disruptive <br /> Innovation
              </span>
              <span className="hidden md:block">
                We Invest Solely In <br /> Disruptive Innovation
              </span>
            </h1>
            
            {/* SUBTÍTULO (P) */}
            <p className="
              font-sans font-normal text-white
              text-[16px] leading-[85%] tracking-[0px]
              md:text-[22px]
            ">
              For investors seeking long-term growth.
            </p>
          </div>

          {/* BUTTONS CONTAINER */}
          <div className="
            flex items-center 
            /* Mobile: justify-center para centralizar o único botão restante */
            justify-center w-[336px]
            md:justify-center md:w-auto md:gap-[25.32px]
          ">
            
            {/* ÚNICO BOTÃO RESTANTE (Middle) */}
            <Button 
              variant="gold" 
              className="
                h-[30.02px] px-3 text-[10px] gap-2 rounded-full
                md:h-[43.33px] md:px-6 md:text-base md:gap-[26.33px]
              "
            >
              LPR Venture Fund →
            </Button>

          </div>

        </div>
      </div>
    </section>
  );
}