import { useState } from 'react';
import { Button } from './ui/button';
import { ShoppingCart, Globe, Menu, X } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';

interface HeaderProps {
  language: 'en' | 'de' | 'uk';
  onLanguageChange: (lang: 'en' | 'de' | 'uk') => void;
  cartItemCount: number;
  onCartOpen: () => void;
}

const translations = {
  en: {
    home: 'Home',
    products: 'Products',
    about: 'About',
    contact: 'Contact',
    cart: 'Cart'
  },
  de: {
    home: 'Startseite',
    products: 'Produkte',
    about: 'Über uns',
    contact: 'Kontakt',
    cart: 'Warenkorb'
  },
  uk: {
    home: 'Головна',
    products: 'Продукти',
    about: 'Про нас',
    contact: 'Контакти',
    cart: 'Кошик'
  }
};

export function Header({ language, onLanguageChange, cartItemCount, onCartOpen }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const t = translations[language];

  const navigation = [
    { name: t.home, href: '#home' },
    { name: t.products, href: '#products' },
    { name: t.about, href: '#about' },
    { name: t.contact, href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 flex h-16 items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
            <div className="w-2 h-2 bg-white rounded-full"></div>
          </div>
          <span className="font-semibold">Agaricus</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-sm transition-colors hover:text-primary"
            >
              {item.name}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center space-x-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              const nextLang = language === 'en' ? 'de' : language === 'de' ? 'uk' : 'en';
              onLanguageChange(nextLang);
            }}
            className="text-sm"
          >
            <Globe className="w-4 h-4 mr-1" />
            {language.toUpperCase()}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={onCartOpen}
            className="relative"
          >
            <ShoppingCart className="w-4 h-4" />
            {cartItemCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {cartItemCount}
              </span>
            )}
          </Button>
        </div>

        {/* Mobile Menu */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="sm" className="md:hidden">
              <Menu className="w-4 h-4" />
            </Button>
          </SheetTrigger>
          <SheetContent>
            <div className="flex flex-col space-y-4 mt-8">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-lg transition-colors hover:text-primary"
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <div className="flex flex-col space-y-2 pt-4 border-t">
                <Button
                  variant="ghost"
                  onClick={() => {
                    const nextLang = language === 'en' ? 'de' : language === 'de' ? 'uk' : 'en';
                    onLanguageChange(nextLang);
                  }}
                  className="justify-start"
                >
                  <Globe className="w-4 h-4 mr-2" />
                  {language.toUpperCase()}
                </Button>
                <Button
                  variant="ghost"
                  onClick={onCartOpen}
                  className="justify-start relative"
                >
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  {t.cart}
                  {cartItemCount > 0 && (
                    <span className="ml-auto bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {cartItemCount}
                    </span>
                  )}
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}