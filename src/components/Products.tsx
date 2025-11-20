import { Card } from '@/components/ui/card';
import { Button, buttonVariants } from '@/components/ui/button';
import { Check, ShoppingCart, Star } from 'lucide-react';
import { useCart, Product } from '@/contexts/CartContext';
import { useState } from 'react';
import * as Popover from "@radix-ui/react-popover";
import { cn } from "@/lib/utils";

const products: Product[] = [
  {
    id: '1',
    name: 'IPHONE FFH4X RAGE',
    price: 71.99,
    description: 'Perfeito para iniciantes que querem começar a dominar',
    durations: [
      { label: "1 DIA", value: 1, price: 14.99 },
      { label: "7 DIAS", value: 7, price: 33.99 },
      { label: "30 DIAS (1 MÊS)", value: 30, price: 71.99 },
    ],
    features: [
      'AIMBOT TOTALMENTE CONFIGURÁVEL',
      'ESPS TOTALMENTE CONFIGURÁVEIS',
      'TROCA DE TEMA INTEGRADA',
      'AJUSTES DE CORES (COLOR EDITS)',
    ],
  },
  {
    id: '2',
    name: 'PROJETO PAINEL PRÓPRIO',
    price: 399.99,
    description: 'Acompanha API completa (servidor de geração de keys) + painel personalizado com seu nome.',
    features: [
      'INTERFACE MODERNA E TOTALMENTE ARREDONDADA',
      'SELEÇÃO DE ÁREA: PEITO / PESCOÇO / CABEÇA',
      'TRIGGER: AO OLHAR / AO ATIRAR',
      'ESP NÃO VISÍVEL = VERMELHO',
      'ESP VISÍVEL = VERDE',
      'ABA DE INFORMAÇÕES EXCLUSIVA E DETALHADA',
    ],
  },
  {
    id: '3',
    name: 'HS PESCOÇO IOS',
    price: 44.99,
    description: 'O pacote completo para dominação total',
    features: [
      'FUNCIONA EM TODAS VERSÕES DO IOS ',
      'TUTORIAL COMPLETO DE INSTALAÇÃO NO DOWNLOAD ',
      'NECESSITA DE PC OU NOTEBOOK',
      'NÃO PRECISA FORMATAR O CELULAR OU ALGO DO TIPO, APENAS INSTALAR.',
    ],
  },
  {
    id: '4',
    name: 'ANDROID FFH4X RAGE',
    price: 44.99,
    description: 'O pacote completo para dominação total',
        durations: [
      { label: "1 DIA", value: 1, price: 9.99 },
      { label: "7 DIAS", value: 7, price: 20.99 },
      { label: "15 DIAS", value: 15, price: 43.99 },
      { label: "30 DIAS (1 MÊS)", value: 30, price: 84.99 },
    ],
    features: [
      'AIMBOT TOTALMENTE CONFIGURÁVEL',
      'ESPS TOTALMENTE CONFIGURÁVEIS',
      'TROCA DE TEMA INTEGRADA',
      'AJUSTES DE CORES (COLOR EDITS)',
    ],
  },
];
export const Products = () => {
  const { addToCart } = useCart();
  const premiumProductIds = ["1", "2", "4"]; // IDs com dropdown

  // Cria um estado para cada produto com durations
  const [selectedDurations, setSelectedDurations] = useState<{ [key: string]: any }>({});

  const handleSelectDuration = (productId: string, duration: any) => {
    setSelectedDurations(prev => ({ ...prev, [productId]: duration }));
  };

  return (
    <section id="produtos" className="py-20 bg-gradient-dark">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Escolha Seu <span className="text-primary">Painel</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Pacotes desenvolvidos para todos os níveis. Comece básico ou vá direto para o topo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {products.map((product, index) => {
            const selectedDuration = selectedDurations[product.id];

            return (
              <Card
                key={product.id}
                className={`bg-card border-border p-8 relative overflow-hidden group hover:border-primary transition-all duration-300 ${
                  index === 1 ? 'md:scale-105 border-primary shadow-red' : ''
                }`}
              >
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-white mb-2">{product.name}</h3>
                  <p className="text-muted-foreground text-sm">{product.description}</p>
                </div>

                <div className="mb-6">
                  <span className="text-5xl font-bold text-primary">
                    R$ {(selectedDuration?.price || product.price).toFixed(2)}
                  </span>
                </div>

                <ul className="space-y-3 mb-8">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* DROPDOWN PREMIUM */}
                {premiumProductIds.includes(product.id) && product.durations && (
                  <Popover.Root>
                    <Popover.Trigger asChild>
                      <Button
                        variant="gaming"
                        className="w-full h-12 relative z-50 mb-4"
                      >
                        {selectedDuration?.label || "Selecione a duração"}
                      </Button>
                    </Popover.Trigger>

                    <Popover.Portal>
                      <Popover.Content
                        side="bottom"
                        align="center"
                        sideOffset={6}
                        className="rounded-xl bg-gaming-black border border-primary p-3 shadow-lg w-[260px] z-[9999]"
                      >
                        <div className="flex flex-col gap-2">
                          {product.durations.map((d) => (
                            <button
                              key={d.value}
                              onClick={() => handleSelectDuration(product.id, d)}
                              className={cn(
                                "w-full text-left px-4 py-2 rounded-lg transition-all",
                                "bg-card hover:bg-primary hover:text-white font-semibold border border-border"
                              )}
                            >
                              {d.label} — R$ {d.price.toFixed(2)}
                            </button>
                          ))}
                        </div>
                      </Popover.Content>
                    </Popover.Portal>
                  </Popover.Root>
                )}

                <Button
                  variant={index === 1 ? 'gaming' : 'gaming-outline'}
                  className="w-full h-12 mb-4"
                  onClick={() =>
                    addToCart({
                      ...product,
                      price: selectedDuration?.price || product.price,
                      durationLabel: selectedDuration?.label || null,
                      durationValue: selectedDuration?.value || null,
                    })
                  }
                >
                  <ShoppingCart className="mr-2 h-5 w-5" />
                  Adicionar ao Carrinho
                </Button>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
