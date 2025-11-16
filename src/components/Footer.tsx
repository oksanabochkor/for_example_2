import { ImageWithFallback } from './figma/ImageWithFallback';

interface FooterProps {
  language: 'en' | 'de' | 'uk';
}

const translations = {
  en: {
    about: 'About Agaricus',
    aboutDesc: 'We specialize in premium dried mushrooms, with a particular focus on authentic Fly Agaric varieties. Our mushrooms are carefully sourced from pristine forests and prepared using traditional methods.',
    quickLinks: 'Quick Links',
    products: 'Products',
    aboutUs: 'About Us',
    contact: 'Contact',
    shipping: 'Shipping Info',
    returns: 'Returns',
    privacy: 'Privacy Policy',
    support: 'Support',
    newsletter: 'Newsletter',
    newsletterDesc: 'Subscribe to get updates on new products and special offers',
    subscribe: 'Subscribe',
    email: 'Email address',
    rights: 'All rights reserved.',
    disclaimer: 'Disclaimer: Products are for educational and research purposes only. Not for human consumption.'
  },
  de: {
    about: 'Über Agaricus',
    aboutDesc: 'Wir spezialisieren uns auf hochwertige getrocknete Pilze, mit besonderem Fokus auf authentische Fliegenpilz-Sorten. Unsere Pilze werden sorgfältig aus unberührten Wäldern bezogen und nach traditionellen Methoden zubereitet.',
    quickLinks: 'Schnelllinks',
    products: 'Produkte',
    aboutUs: 'Über uns',
    contact: 'Kontakt',
    shipping: 'Versandinfo',
    returns: 'Rücksendungen',
    privacy: 'Datenschutz',
    support: 'Support',
    newsletter: 'Newsletter',
    newsletterDesc: 'Abonnieren Sie Updates zu neuen Produkten und besonderen Angeboten',
    subscribe: 'Abonnieren',
    email: 'E-Mail-Adresse',
    rights: 'Alle Rechte vorbehalten.',
    disclaimer: 'Haftungsausschluss: Produkte sind nur für Bildungs- und Forschungszwecke. Nicht für den menschlichen Verzehr.'
  },
  uk: {
    about: 'Про Agaricus',
    aboutDesc: 'Ми спеціалізуємося на преміум сушених грибах, з особливим фокусом на автентичних сортах мухоморів. Наші гриби ретельно відбираються з незайманих лісів та готуються традиційними методами.',
    quickLinks: 'Швидкі посилання',
    products: 'Продукти',
    aboutUs: 'Про нас',
    contact: 'Контакти',
    shipping: 'Інформація про доставку',
    returns: 'Повернення',
    privacy: 'Політика конфіденційності',
    support: 'Підтримка',
    newsletter: 'Розсилка',
    newsletterDesc: 'Підпишіться, щоб отримувати оновлення про нові продукти та спеціальні пропозиції',
    subscribe: 'Підписатися',
    email: 'Електронна адреса',
    rights: 'Всі права захищені.',
    disclaimer: 'Застереження: Продукти призначені лише для освітніх та дослідницьких цілей. Не для споживання людиною.'
  }
};

export function Footer({ language }: FooterProps) {
  const t = translations[language];

  return (
    <footer className="bg-muted/40 border-t">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full"></div>
              </div>
              <span className="font-semibold">Agaricus</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {t.aboutDesc}
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-medium">{t.quickLinks}</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#products" className="text-muted-foreground hover:text-foreground transition-colors">{t.products}</a></li>
              <li><a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">{t.aboutUs}</a></li>
              <li><a href="#contact" className="text-muted-foreground hover:text-foreground transition-colors">{t.contact}</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors">{t.shipping}</a></li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h4 className="font-medium">{t.support}</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors">{t.returns}</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors">{t.privacy}</a></li>
              <li><a href="#contact" className="text-muted-foreground hover:text-foreground transition-colors">{t.contact}</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="font-medium">{t.newsletter}</h4>
            <p className="text-sm text-muted-foreground">
              {t.newsletterDesc}
            </p>
            <div className="space-y-2">
              <input
                type="email"
                placeholder={t.email}
                className="w-full px-3 py-2 text-sm border rounded-md bg-background"
              />
              <button className="w-full px-3 py-2 text-sm bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors">
                {t.subscribe}
              </button>
            </div>
          </div>
        </div>

        <div className="border-t mt-12 pt-8 space-y-4">
          <div className="text-xs text-muted-foreground text-center">
            {t.disclaimer}
          </div>
          <div className="text-center text-sm text-muted-foreground">
            © 2024 Agaricus. {t.rights}
          </div>
        </div>
      </div>
    </footer>
  );
}