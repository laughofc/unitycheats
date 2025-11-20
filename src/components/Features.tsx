import { Shield, Zap, HeadphonesIcon, Lock } from 'lucide-react';
import { Card } from '@/components/ui/card';

const features = [
  {
    icon: Shield,
    title: 'Totalmente Seguro',
    description: 'Sistema antiban avançado com proteção em múltiplas camadas. Use sem medo de ser detectado.',
  },
  {
    icon: Zap,
    title: 'Entrega Instantânea',
    description: 'Receba seu acesso imediatamente após o pagamento. Comece a jogar em minutos.',
  },
  {
    icon: HeadphonesIcon,
    title: 'Suporte 24/7',
    description: 'Time especializado disponível no Discord e WhatsApp para te ajudar quando precisar.',
  },
  {
    icon: Lock,
    title: 'Atualizações Constantes',
    description: 'Sempre atualizado com as últimas versões do jogo. Sem preocupações com patches.',
  },
];

export const Features = () => {
  return (
    <section id="vantagens" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Por Que Escolher a <span className="text-primary">Unity Cheats</span>?
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Somos referência em qualidade, segurança e atendimento. Sua vitória é nossa missão.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="bg-card border-border p-6 hover:border-primary transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
