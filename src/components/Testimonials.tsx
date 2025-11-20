import { Card } from '@/components/ui/card';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Pedro M.',
    text: 'Melhor investimento que fiz! O aimbot é perfeito e nunca fui banido. Suporte top demais!',
    rating: 5,
  },
  {
    name: 'Lucas S.',
    text: 'Uso há 6 meses e zero problemas. Unity Cheats é confiável e sempre atualizado. Recomendo!',
    rating: 5,
  },
  {
    name: 'Gabriel R.',
    text: 'Comprei o Pro e não me arrependo. Os recursos são insanos e o suporte responde rapidinho no Discord.',
    rating: 5,
  },
  {
    name: 'Rafael K.',
    text: 'Testei outros cheats antes mas o Unity é outro nível. Vale cada centavo, principalmente o Ultimate.',
    rating: 5,
  },
];

export const Testimonials = () => {
  return (
    <section className="py-20 bg-gradient-dark">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            O Que Dizem Nossos <span className="text-primary">Usuários</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Milhares de jogadores já confiam na Unity Cheats para dominar o Free Fire
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-card border-border p-6">
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-primary" fill="currentColor" />
                ))}
              </div>
              <p className="text-foreground mb-4 italic">"{testimonial.text}"</p>
              <p className="text-primary font-bold">— {testimonial.name}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
