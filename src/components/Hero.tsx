import { Button } from '@/components/ui/button';
import { Shield, Zap } from 'lucide-react';
import heroBanner from '@/assets/hero-banner.jpg';

export const Hero = () => {
  const scrollToProdutos = () => {
    const element = document.getElementById('produtos');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBanner} 
          alt="Unity Cheats Banner" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-gaming-black/80 via-gaming-black/60 to-gaming-black"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 z-10 text-center pt-20">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-6 py-2 mb-6 backdrop-blur-sm">
            <Shield className="h-4 w-4 text-primary" />
            <span className="text-primary font-semibold text-sm">100% Seguro e Indetectável</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Domine o Free Fire com
            <span className="block text-transparent bg-clip-text bg-gradient-primary mt-2">
              Unity Cheats
            </span>
          </h1>

          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Os cheats mais avançados e seguros do mercado. Recursos premium, 
            suporte 24h e atualizações constantes para você sempre estar um passo à frente.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              variant="gaming" 
              size="lg" 
              className="h-14 px-8 text-lg"
              onClick={scrollToProdutos}
            >
              <Zap className="mr-2 h-5 w-5" />
              Ver Produtos
            </Button>
            <Button 
              variant="gaming-outline" 
              size="lg" 
              className="h-14 px-8 text-lg"
              onClick={() => window.open('https://discord.gg/unitycheats', '_blank')}
            >
              Suporte no Discord
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="bg-card/50 backdrop-blur-sm border border-border rounded-lg p-6">
              <div className="text-3xl font-bold text-primary mb-2">2K+</div>
              <div className="text-muted-foreground">Usuários Ativos</div>
            </div>
            <div className="bg-card/50 backdrop-blur-sm border border-border rounded-lg p-6">
              <div className="text-3xl font-bold text-primary mb-2">99.9%</div>
              <div className="text-muted-foreground">Taxa de Segurança</div>
            </div>
            <div className="bg-card/50 backdrop-blur-sm border border-border rounded-lg p-6">
              <div className="text-3xl font-bold text-primary mb-2">24/7</div>
              <div className="text-muted-foreground">Suporte Online</div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background to-transparent z-10"></div>
    </section>
  );
};
