import Image from "next/image";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/app/components/ui/card";

// Importando imagens
import coinImg from "@/app/images/coin1.png";
import coinImg2 from "@/app/images/coin2.png";
import coinImgMobile from "@/app/images/coin1mobile.png"
import coinImgMobile2 from "@/app/images/coin2mobile.png"
import bgCard from "@/app/images/bgcard.png"; 

export function SecondSection() {
  return (
    <section className="w-full flex justify-center bg-woodsmoke-950 py-[50px] md:py-[90px]">
      
      <div className="
        flex flex-col items-center 
        w-[354px] gap-[20px]
        md:w-[1251px] md:gap-[40.51px]
      ">
        
        {/* HEADINGS */}
        <div className="w-full h-auto md:h-[40px] flex items-center justify-center">
          <h2 className="
            text-white font-medium 
            text-[32px] md:text-[55px]
            leading-[100%] tracking-[-0.03em] text-center font-serif
          ">
            About Leprechaun
          </h2>
        </div>

        <div className="
          flex flex-col gap-[20px] w-full
          md:flex-row md:w-[1240px] md:gap-[15px]
        ">
          
          {/* --- CARD 1 --- */}
          <Card className="
            w-[354px] h-[372px] 
            md:w-[724px] md:h-[400px]
            rounded-[18.4px] 
            bg-[#18181B] 
            border-none shadow-none
            relative overflow-hidden 
          ">
            
            {/* 1. TEXTURA DE FUNDO */}
             <div className="absolute z-0 pointer-events-none" style={{ width: '835px', height: '710px', top: '-185.51px', left: '-91px', opacity: 0.08 }}>
                <Image src={bgCard} alt="Card Background Noise" fill className="object-cover" />
             </div>

            {/* 2. EFEITO GLOW */}
             <div className="absolute pointer-events-none z-0" style={{ width: '676.77px', height: '95.83px', top: '-83.51px', left: '-36.01px', backgroundColor: '#B48712', opacity: 0.7, filter: 'blur(114.97px)', borderRadius: '100%' }} />

            {/* 3. CONTEÚDO DE TEXTO */}
            <div className="relative z-20 flex flex-col h-full pointer-events-none">
                <CardHeader className="p-[20px] pb-0 space-y-0">
                  <CardTitle className="font-serif font-medium text-[28px] leading-[85%] tracking-[0px] text-white">
                    About us 1
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-[20px] pt-[18px]">
                  <p className="
                    w-full md:w-[360px]
                    font-sans font-normal text-[16px] leading-[125%] tracking-[0px] text-[#989898]
                  ">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do 
                    eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad 
                    minim veniam, quis nostrud exercitation ullamco laboris nisi ut 
                    aliquip ex ea commodo consequat.
                  </p>
                </CardContent>
            </div>
            
            {/* =========================================================
                4. MOEDAS (DESKTOP) 
                Visíveis apenas em telas médias para cima (hidden md:block)
               ========================================================= */}
            <div className="hidden md:block">
                {/* Moeda 1 Desktop */}
                <div className="absolute z-20 pointer-events-none" style={{ width: '534.75px', height: '464.55px', top: '20.5px', left: '170px', transform: 'rotate(0deg)', opacity: 1 }}>
                    <Image src={coinImg} alt="Coin 1" fill className="object-contain" />
                </div>
                {/* Moeda 2 Desktop */}
                <div className="absolute z-10 pointer-events-none" style={{ width: '534.75px', height: '400.55px', top: '0.01px', left: '270.62px', transform: 'rotate(0deg)', opacity: 1 }}>
                    <Image src={coinImg2} alt="Coin 2" fill className="object-contain" />
                </div>
            </div>

            {/* =========================================================
                5. MOEDAS (MOBILE) - NOVO GRUPO
                Visíveis apenas em mobile (block md:hidden)
                ATENÇÃO: Ajustei os valores visualmente baseado no seu print image_8d956f.jpg.
                Se tiver os valores exatos do Figma mobile, cole-os aqui.
               ========================================================= */}
            <div className="block md:hidden">
                {/* Moeda 1 Mobile (Mais à frente) */}
                <div 
                  className="absolute z-20 pointer-events-none" 
                  style={{ 
                    width: '262.54px',       // Reduzi um pouco a escala para caber no mobile
                    height: '228.08px', 
                    top: '183.88px',         // Empurrei para baixo
                    left: '80px',         // Ajuste horizontal
                    transform: 'rotate(0deg)', 
                    opacity: 1 
                  }}
                >
                    <Image src={coinImgMobile} alt="Coin 1 Mobile" fill className="object-contain" />
                </div>

                {/* Moeda 2 Mobile (Atrás) */}
                <div 
                  className="absolute z-10 pointer-events-none" 
                  style={{ 
                    width: '262.54px', 
                    height: '228.08px', 
                    top: '140.49px', 
                    left: '147.59px', 
                    transform: 'rotate(0deg)', 
                    opacity: 1 
                  }}
                >
                    <Image src={coinImgMobile2} alt="Coin 2 Mobile" fill className="object-contain" />
                </div>
            </div>

          </Card>

          {/* --- CARD 2 --- */}
          <Card className="
            w-[354px] h-[363px]
            md:w-[501px] md:h-[400px]
            rounded-[30.82px] 
            bg-[#18181B] 
            border-none shadow-none 
            flex flex-col
            relative overflow-hidden
          ">
             <div className="absolute z-0 pointer-events-none" style={{ width: '835px', height: '710px', top: '-185.51px', left: '-91px', opacity: 0.08 }}>
                <Image src={bgCard} alt="Card Background Noise" fill className="object-cover" />
             </div>
             <div className="absolute pointer-events-none z-0" style={{ width: '676.77px', height: '95.83px', top: '-83.51px', left: '-36.01px', backgroundColor: '#B48712', opacity: 0.7, filter: 'blur(114.97px)', borderRadius: '100%' }} />
            
            <div className="relative z-10 flex flex-col h-full">
                <CardHeader className="p-[20px] pb-0 space-y-0">
                <CardTitle className="font-serif font-medium text-[28px] leading-[85%] tracking-[0px] text-white">
                    About us 2
                </CardTitle>
                </CardHeader>
                <CardContent className="p-[20px] pt-[18px]">
                <p className="font-sans font-normal text-[16px] leading-[125%] tracking-[0px] text-[#989898]">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do 
                    eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad 
                    minim veniam, quis nostrud exercitation ullamco laboris nisi ut 
                    aliquip ex ea commodo consequat. 
                    Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.
                </p>
                </CardContent>
            </div>
          </Card>

        </div>
      </div>
    </section>
  );
}