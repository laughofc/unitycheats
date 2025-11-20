import { ShoppingCart, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { CartSheet } from './CartSheet';
import { useState } from 'react';

export const Header = () => {
  const { getTotalItems } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 w-full bg-gaming-black/95 backdrop-blur-sm border-b border-border z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center font-bold text-white">
              UC
            </div>
            <span className="text-xl font-bold text-white">Unity Cheats</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <button onClick={() => scrollToSection('home')} className="text-foreground hover:text-primary transition-colors">
              Início
            </button>
            <button onClick={() => scrollToSection('produtos')} className="text-foreground hover:text-primary transition-colors">
              Produtos
            </button>
            <button onClick={() => scrollToSection('vantagens')} className="text-foreground hover:text-primary transition-colors">
              Vantagens
            </button>
            <button onClick={() => scrollToSection('faq')} className="text-foreground hover:text-primary transition-colors">
              FAQ
            </button>
            <button onClick={() => scrollToSection('contato')} className="text-foreground hover:text-primary transition-colors">
              Contato
            </button>
          </nav>

          <div className="flex items-center gap-4">
            <CartSheet>
              <Button variant="gaming-outline" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {getTotalItems() > 0 && (
                  <span className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                    {getTotalItems()}
                  </span>
                )}
              </Button>
            </CartSheet>

            {/* Mobile Menu */}
            <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="gaming-outline" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-gaming-black border-border">
                <nav className="flex flex-col gap-6 mt-8">
                  <button onClick={() => scrollToSection('home')} className="text-foreground hover:text-primary transition-colors text-left text-lg">
                    Início
                  </button>
                  <button onClick={() => scrollToSection('produtos')} className="text-foreground hover:text-primary transition-colors text-left text-lg">
                    Produtos
                  </button>
                  <button onClick={() => scrollToSection('vantagens')} className="text-foreground hover:text-primary transition-colors text-left text-lg">
                    Vantagens
                  </button>
                  <button onClick={() => scrollToSection('faq')} className="text-foreground hover:text-primary transition-colors text-left text-lg">
                    FAQ
                  </button>
                  <button onClick={() => scrollToSection('contato')} className="text-foreground hover:text-primary transition-colors text-left text-lg">
                    Contato
                  </button>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};
