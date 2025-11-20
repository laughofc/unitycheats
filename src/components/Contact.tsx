import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { MessageCircle } from 'lucide-react';

export const Contact = () => {
  return (
    <section id="contato" className="py-20 bg-gradient-dark">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Precisa de <span className="text-primary">Ajuda</span>?
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Nossa equipe está sempre disponível para tirar suas dúvidas
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <Card className="bg-card border-border p-8 hover:border-primary transition-all duration-300">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-[#5865F2]/10 rounded-lg flex items-center justify-center">
                <MessageCircle className="h-8 w-8 text-[#5865F2]" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">Discord</h3>
                <p className="text-muted-foreground">Suporte em tempo real</p>
              </div>
            </div>
            <p className="text-foreground mb-6">
              Entre no nosso servidor oficial e fale diretamente com nossa equipe. 
              Resposta em minutos, 24 horas por dia!
            </p>
            <Button
              variant="gaming"
              className="w-full"
              onClick={() => window.open('https://discord.gg/5EgFwGTrrD', '_blank')}
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              Entrar no Discord
            </Button>
          </Card>
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground">
            Tempo médio de resposta: <span className="text-primary font-bold">menos de 5 minutos</span>
          </p>
        </div>
      </div>
    </section>
  );
};
