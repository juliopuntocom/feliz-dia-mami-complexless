'use client';

import React, { useState, useEffect } from 'react';
import { Cloud, Heart, Star, Users, Sparkles } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function MothersDayPage() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center p-6 text-center">
      {/* Decorative background elements using Complexless olive theme */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 cloud-blur rounded-full animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/10 cloud-blur rounded-full animate-pulse delay-700" />
      
      <main className="max-w-4xl w-full relative z-10 space-y-12 py-20">
        {/* Logo and Tagline */}
        <div className="space-y-2 animate-in fade-in slide-in-from-top-4 duration-1000">
          <h2 className="text-xl md:text-2xl font-bold tracking-[0.3em] text-primary uppercase font-headline">
            COMPLEXLESS
          </h2>
          <p className="text-muted-foreground tracking-widest text-xs md:text-sm font-medium uppercase font-headline">
            Born In The Cloud
          </p>
        </div>

        {/* Hero Message */}
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary mb-4">
            <Heart className="w-4 h-4 fill-current" />
            <span className="text-xs font-bold tracking-widest uppercase">Celebración Especial</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold font-headline bg-clip-text text-transparent bg-gradient-to-r from-primary via-white to-primary animate-gradient leading-tight">
            Feliz Día de la Madre
          </h1>
          
          <div className="max-w-3xl mx-auto space-y-8">
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed font-light">
              En esta fecha especial, desde Gestión de Nube rendimos homenaje a todas las madres por su entrega, valentía y amor infinito.
            </p>
            
            <p className="text-lg md:text-xl text-foreground font-light leading-relaxed border-l-2 border-primary/30 pl-6 italic">
              Reconocemos el esfuerzo diario de quienes, con dedicación y ternura, son ejemplo de fortaleza dentro de sus hogares y también en nuestro entorno laboral.
            </p>
            
            <div className="space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                Hoy expresamos nuestro más sincero agradecimiento a cada madre que forma parte de nuestra gran familia, por ser inspiración, guía y motor de crecimiento.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Valoramos profundamente su compromiso, su cariño incondicional y la huella invaluable que dejan en cada vida que acompañan.
              </p>
            </div>
          </div>
        </div>

        {/* Recognition Section */}
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-[10px] md:text-xs uppercase font-bold tracking-[0.2em]">
              <span className="bg-background px-4 text-muted-foreground flex items-center gap-2">
                <Sparkles className="w-3 h-3 text-primary" />
                Nuestras Compañeras y Madres
                <Sparkles className="w-3 h-3 text-primary" />
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            <Card className="bg-card/30 border-primary/10 backdrop-blur-md group hover:border-primary/40 transition-all duration-500 animate-float shadow-2xl">
              <CardContent className="p-8 space-y-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-500">
                  <Star className="w-8 h-8 text-primary fill-primary/20" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-3xl font-bold font-headline tracking-tight">Mercedes</h3>
                  <p className="text-xl text-primary font-medium tracking-wide">Peña</p>
                </div>
                <Badge variant="outline" className="border-primary/20 text-primary bg-primary/5">Inspiración</Badge>
              </CardContent>
            </Card>

            <Card className="bg-card/30 border-primary/10 backdrop-blur-md group hover:border-primary/40 transition-all duration-500 animate-float [animation-delay:1.5s] shadow-2xl">
              <CardContent className="p-8 space-y-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-500">
                  <Users className="w-8 h-8 text-primary fill-primary/20" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-3xl font-bold font-headline tracking-tight">Shirley</h3>
                  <p className="text-xl text-primary font-medium tracking-wide">Balboa</p>
                </div>
                <Badge variant="outline" className="border-primary/20 text-primary bg-primary/5">Fortaleza</Badge>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Closing Message */}
        <div className="space-y-8 pt-12 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-700">
          <div className="max-w-2xl mx-auto space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Con especial aprecio celebramos a nuestras compañeras y a todas las madres extraordinarias que hacen de nuestro equipo un lugar más humano y fuerte.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Gracias por su dedicación, su energía y por sembrar cada día valores que construyen un mejor futuro.
            </p>
            <h4 className="text-3xl md:text-5xl font-bold text-primary font-headline mt-6 tracking-tighter">
              ¡Les deseamos un maravilloso Día de la Madre! 💚
            </h4>
          </div>
          
          <footer className="pt-16 text-muted-foreground text-[10px] tracking-[0.3em] flex flex-col md:flex-row items-center justify-center gap-4">
            <span>© {year || '...'} COMPLEXLESS</span>
            <span className="hidden md:block w-1 h-1 rounded-full bg-primary/50" />
            <span>Gestión de Nube</span>
            <span className="hidden md:block w-1 h-1 rounded-full bg-primary/50" />
            <span className="text-primary/70">Born In The Cloud</span>
          </footer>
        </div>
      </main>

      {/* Background Floating Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden select-none opacity-20">
         <div className="absolute top-[20%] left-[15%] animate-float">
            <Cloud className="w-12 h-12 text-primary" />
         </div>
         <div className="absolute bottom-[30%] left-[10%] animate-float [animation-delay:2s]">
            <Heart className="w-8 h-8 text-primary" />
         </div>
         <div className="absolute top-[40%] right-[12%] animate-float [animation-delay:4s]">
            <Cloud className="w-16 h-16 text-primary" />
         </div>
         <div className="absolute bottom-[20%] right-[15%] animate-float [animation-delay:1s]">
            <Heart className="w-10 h-10 text-primary" />
         </div>
      </div>
    </div>
  );
}
