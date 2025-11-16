import { useState } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from './ui/sheet';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Minus, Plus, X, ShoppingBag } from 'lucide-react';
import { Product } from './ProductCard';

export interface CartItem extends Product {
  quantity: number;
}

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  language: 'en' | 'de' | 'uk';
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckout: () => void;
}

const translations = {
  en: {
    cart: 'Shopping Cart',
    empty: 'Your cart is empty',
    emptyDesc: 'Add some premium mushrooms to get started',
    continueShopping: 'Continue Shopping',
    total: 'Total',
    checkout: 'Proceed to Checkout',
    quantity: 'Qty',
    remove: 'Remove'
  },
  de: {
    cart: 'Warenkorb',
    empty: 'Ihr Warenkorb ist leer',
    emptyDesc: 'Fügen Sie einige Premium-Pilze hinzu, um zu beginnen',
    continueShopping: 'Weiter Einkaufen',
    total: 'Gesamt',
    checkout: 'Zur Kasse',
    quantity: 'Anz.',
    remove: 'Entfernen'
  },
  uk: {
    cart: 'Кошик для покупок',
    empty: 'Ваш кошик порожній',
    emptyDesc: 'Додайте деякі преміум гриби, щоб почати',
    continueShopping: 'Продовжити покупки',
    total: 'Загалом',
    checkout: 'Перейти до оформлення',
    quantity: 'Кіл.',
    remove: 'Видалити'
  }
};

export function Cart({ 
  isOpen, 
  onClose, 
  items, 
  language, 
  onUpdateQuantity, 
  onRemoveItem, 
  onCheckout 
}: CartProps) {
  const t = translations[language];
  
  const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  if (items.length === 0) {
    return (
      <Sheet open={isOpen} onOpenChange={onClose}>
        <SheetContent className="w-full sm:max-w-lg">
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5" />
              {t.cart}
            </SheetTitle>
          </SheetHeader>
          
          <div className="flex flex-col items-center justify-center h-[60vh] space-y-4">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center">
              <ShoppingBag className="w-8 h-8 text-muted-foreground" />
            </div>
            <div className="text-center space-y-2">
              <h3 className="font-medium">{t.empty}</h3>
              <p className="text-sm text-muted-foreground">{t.emptyDesc}</p>
            </div>
            <Button onClick={onClose} className="bg-red-600 hover:bg-red-700">
              {t.continueShopping}
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-lg flex flex-col">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5" />
            {t.cart} ({itemCount})
          </SheetTitle>
        </SheetHeader>
        
        <div className="flex-1 overflow-y-auto space-y-4 py-4">
          {items.map((item) => {
            const name = language === 'en' ? item.name : language === 'de' ? item.nameDE : item.nameUK;
            
            return (
              <div key={item.id} className="flex gap-4 p-4 border rounded-lg">
                <div className="w-16 h-16 rounded-md overflow-hidden flex-shrink-0">
                  <ImageWithFallback
                    src={item.image}
                    alt={name}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="flex-1 space-y-2">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-medium text-sm">{name}</h4>
                      <p className="text-xs text-muted-foreground">{item.weight}</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onRemoveItem(item.id)}
                      className="text-muted-foreground hover:text-destructive"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onUpdateQuantity(item.id, Math.max(0, item.quantity - 1))}
                        className="w-8 h-8 p-0"
                      >
                        <Minus className="w-3 h-3" />
                      </Button>
                      <span className="text-sm font-medium w-8 text-center">
                        {item.quantity}
                      </span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 p-0"
                      >
                        <Plus className="w-3 h-3" />
                      </Button>
                    </div>
                    
                    <div className="font-medium">
                      €{(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="border-t pt-4 space-y-4">
          <div className="flex items-center justify-between text-lg font-semibold">
            <span>{t.total}</span>
            <span>€{total.toFixed(2)}</span>
          </div>
          
          <Button 
            onClick={onCheckout} 
            className="w-full bg-red-600 hover:bg-red-700"
            size="lg"
          >
            {t.checkout}
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}