import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'É seguro usar cheats no Free Fire?',
    answer: 'Nossos cheats utilizam tecnologia antiban de última geração com múltiplas camadas de proteção. Mantemos uma taxa de segurança de 99.9% com atualizações constantes para garantir sua proteção.',
  },
  {
    question: 'Como funciona a entrega?',
    answer: 'A entrega é instantânea! Após a confirmação do pagamento, você recebe imediatamente um e-mail com suas credenciais de acesso e o link para download. Nosso suporte também está disponível 24h para te ajudar na instalação.',
  },
  {
    question: 'Posso usar em qualquer dispositivo?',
    answer: 'Atualmente nossos cheats são compatíveis tanto com Android e tanto com IOS.',
  },
  {
    question: 'E se eu for banido?',
    answer: 'Nosso cheat é 100% indetectável e constantemente atualizado para manter a segurança e eficiência. Não nos responsabilizamos por banimentos ou punições causadas por mau uso ou falhas externas.',
  },
  {
    question: 'Quais são as formas de pagamento?',
    answer: 'Aceitamos apenas PIX (aprovação instantânea).',
  },
  {
    question: 'Posso testar antes de comprar?',
    answer: 'Não oferecemos versão trial por questões de segurança, mas temos uma política de reembolso de 7 dias caso o produto não atenda suas expectativas. Seu investimento está protegido!',
  },
  {
question: 'Bancos Proibidos',
answer: 'Atualmente não aceitamos pagamentos pelo banco Inter.',

  },
];

export const FAQ = () => {
  return (
    <section id="faq" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Perguntas <span className="text-primary">Frequentes</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Tire suas dúvidas sobre nossos cheats e serviços
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-border">
                <AccordionTrigger className="text-left text-white hover:text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};
