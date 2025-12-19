import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { cn } from "../../lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring focus-visible:ring-offset-1 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 ring-transparent relative overflow-hidden",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow hover:bg-primary/90",
        dark: "rounded-md bg-woodsmoke-900 border border-woodsmoke-800 hover:bg-[#1E1E24]",
        light:
          "rounded-full font-serif bg-white-1000 text-xs text-black hover:bg-white-1000/80",
        
        // --- VARIANTE GOLD COMPLETA (Normal + Hover + Active) ---
        gold: [
          // 1. Estilo Base
          "rounded-full border-[0.5px] border-gold-500 text-woodsmoke-950",
          "bg-main-gradient shadow-[_0px_2px_7.3px_0px_#D19E0066]",
          
          // 2. ESTADO ACTIVE (CLIQUE) - Baseado na imagem image_e90f63.png
          // Removemos o gradiente de fundo e aplicamos a cor sólida #B48712
          "active:bg-none active:bg-[#B48712]",
          
          // 3. Configuração do Pseudo-elemento (Hover)
          "after:content-[''] after:absolute after:inset-0 after:z-0",
          
          // 4. O Gradiente de Hover (Escuro)
          "after:bg-[linear-gradient(90.78deg,_#E1E199_0%,_#E1C479_3.29%,_#D0AD53_20.39%,_#E1D096_37.13%,_#D2A530_85.19%,_#E0CC99_100%,_#E0E1D3_100%)]",
          
          // 5. Animação de Opacidade
          // IMPORTANTE: Adicionamos 'active:after:opacity-0' para esconder o gradiente de hover 
          // quando o usuário clica, permitindo que a cor sólida #B48712 apareça.
          "after:opacity-0 hover:after:opacity-100 active:after:opacity-0 after:transition-opacity after:duration-300",
          
          // 6. Sombra interna
          "shadow-[0px_4px_2px_0px_#FFFFFFB2_inset]",
        ],
        unstyled: "",
      },

      size: {
        default: "h-11 px-5 py-3",
        sm: "h-7 px-3.5 text-xs",
        unstyled: "",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, children, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";

    if (asChild) {
      return (
        <Comp
          className={cn(buttonVariants({ variant, size, className }))}
          ref={ref}
          {...props}
        >
          {children}
        </Comp>
      );
    }

    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      >
        {/* Mantemos o z-10 para o texto ficar sempre visível */}
        <span className="relative z-10 flex items-center gap-2">
          {children}
        </span>
      </Comp>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };