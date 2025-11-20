import { MessageCircle, Send, Shield } from 'lucide-react';

export const Footer = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-gaming-black border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center font-bold text-white">
                UC
              </div>
              <span className="text-xl font-bold text-white">Unity Cheats</span>
            </div>
            <p className="text-muted-foreground text-sm">
              Os cheats mais avançados e seguros para Free Fire. Domine o jogo com confiança.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-bold mb-4">Links Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => scrollToSection('home')} className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  Início
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('produtos')} className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  Produtos
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('vantagens')} className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  Vantagens
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('faq')} className="text-muted-foreground hover:text-primary transition-colors text-sm">
                  FAQ
                </button>
              </li>
            </ul>
          </div>

          {/* Suporte */}
          <div>
            <h4 className="text-white font-bold mb-4">Suporte</h4>
            <ul className="space-y-2">
              <li>
                <a href="https://discord.gg/unitycheats" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors text-sm flex items-center gap-2">
                  <MessageCircle className="h-4 w-4" />
                  Discord
                </a>
              </li>
              <li>
              </li>
            </ul>
          </div>

          {/* Garantias */}
          <div>
            <h4 className="text-white font-bold mb-4">Garantias</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <Shield className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                Pagamento 100% Seguro
              </li>
              <li className="flex items-start gap-2">
                <Shield className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                Entrega Instantânea
              </li>
              <li className="flex items-start gap-2">
                <Shield className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                Suporte 24/7
              </li>
              <li className="flex items-start gap-2">
                <Shield className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                Reembolso em 7 Dias
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-muted-foreground text-sm text-center md:text-left">
              © 2024 Unity Cheats. Todos os direitos reservados.
            </p>
            <p className="text-muted-foreground text-xs text-center md:text-right">
              Unity Cheats não é afiliado ao Garena Free Fire. Todos os nomes e marcas são propriedade de seus respectivos donos.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
