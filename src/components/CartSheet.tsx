import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { ReactNode } from 'react';

interface CartSheetProps {
  children: ReactNode;
}

export const CartSheet = ({ children }: CartSheetProps) => {
  const { cart, removeFromCart, updateQuantity, getTotalPrice } = useCart();

  return (
    <Sheet>
      <SheetTrigger asChild>
        {children}
      </SheetTrigger>

      <SheetContent className="bg-gaming-black border-border w-full sm:max-w-lg">
        <SheetHeader>
          <SheetTitle className="text-white text-2xl font-bold">Seu Carrinho</SheetTitle>
        </SheetHeader>

        <div className="mt-8 flex flex-col gap-4">
          {cart.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">Seu carrinho está vazio</p>
              <p className="text-muted-foreground text-sm mt-2">Adicione produtos para começar</p>
            </div>
          ) : (
            <>
              <div className="flex flex-col gap-4 max-h-[60vh] overflow-y-auto">
                {cart.map((item) => (
                  <div
                    key={`${item.id}-${item.durationValue}`}
                    className="bg-card p-4 rounded-lg border border-border"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="font-bold text-white">{item.name}</h3>

                        {/* Exibir duração caso exista */}
                        {item.durationLabel && (
                          <p className="text-sm text-muted-foreground">
                            Duração:{' '}
                            <span className="text-primary font-semibold">
                              {item.durationLabel}
                            </span>
                          </p>
                        )}

                        <p className="text-primary font-bold text-lg">
                          R$ {item.price.toFixed(2)}
                        </p>
                      </div>

                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeFromCart(item.id, item.durationValue)}
                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>

                    <div className="flex items-center gap-3">
                      <Button
                        variant="gaming-outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1, item.durationValue)
                        }
                      >
                        <Minus className="h-3 w-3" />
                      </Button>

                      <span className="text-white font-bold w-8 text-center">
                        {item.quantity}
                      </span>

                      <Button
                        variant="gaming-outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1, item.durationValue)
                        }
                      >
                        <Plus className="h-3 w-3" />
                      </Button>

                      <span className="text-muted-foreground ml-auto">
                        Subtotal:{' '}
                        <span className="text-primary font-bold">
                          R$ {(item.price * item.quantity).toFixed(2)}
                        </span>
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-border pt-4 mt-4">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xl font-bold text-white">Total:</span>
                  <span className="text-2xl font-bold text-primary">
                    R$ {getTotalPrice().toFixed(2)}
                  </span>
                </div>

                <Button variant="gaming" className="w-full h-12 text-lg" size="lg">
                  Finalizar Compra
                </Button>

                <p className="text-xs text-muted-foreground text-center mt-4">
                  Pagamento via PIX, Cartão ou Boleto
                </p>
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};
