import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductGrid } from './components/ProductGrid';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Cart, CartItem } from './components/Cart';
import { Product } from './components/ProductCard';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner@2.0.3';

export default function App() {
  const [language, setLanguage] = useState<'en' | 'de' | 'uk'>('en');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('agaricus-cart');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (error) {
        console.error('Error loading cart from localStorage:', error);
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('agaricus-cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const handleAddToCart = (product: Product) => {
    setCartItems(prev => {
      const existingItem = prev.find(item => item.id === product.id);
      
      if (existingItem) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });

    const productName = language === 'en' ? product.name : language === 'de' ? product.nameDE : product.nameUK;
    const message = language === 'en' 
      ? `${productName} added to cart!`
      : language === 'de'
      ? `${productName} wurde zum Warenkorb hinzugefügt!`
      : `${productName} додано до кошика!`;
    
    toast.success(message);
  };

  const handleUpdateQuantity = (id: string, quantity: number) => {
    if (quantity === 0) {
      handleRemoveItem(id);
      return;
    }

    setCartItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
    
    const message = language === 'en' 
      ? 'Item removed from cart'
      : language === 'de'
      ? 'Artikel aus dem Warenkorb entfernt'
      : 'Товар видалено з кошика';
    
    toast.success(message);
  };

  const handleCheckout = () => {
    const message = language === 'en'
      ? 'Checkout functionality would be implemented here. Thank you for your interest!'
      : language === 'de'
      ? 'Kassen-Funktionalität würde hier implementiert werden. Vielen Dank für Ihr Interesse!'
      : 'Функціональність оформлення замовлення буде реалізована тут. Дякуємо за ваш інтерес!';
    
    toast.success(message);
    setIsCartOpen(false);
  };

  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-background">
      <Header
        language={language}
        onLanguageChange={setLanguage}
        cartItemCount={cartItemCount}
        onCartOpen={() => setIsCartOpen(true)}
      />
      
      <main>
        <Hero language={language} />
        <ProductGrid 
          language={language} 
          onAddToCart={handleAddToCart}
        />
        <About language={language} />
        <Contact language={language} />
      </main>
      
      <Footer language={language} />
      
      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        language={language}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />
      
      <Toaster />
    </div>
  );
}