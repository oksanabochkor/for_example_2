import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HeroProps {
  language: 'en' | 'de' | 'uk';
}

const translations = {
  en: {
    title: 'Premium Dried Mushrooms',
    subtitle: 'Specializing in authentic Fly Agaric and wild foraged varieties',
    description: 'Experience the finest selection of carefully dried mushrooms, harvested from pristine forests and prepared with traditional methods.',
    cta: 'Shop Now',
    secondary: 'Learn More'
  },
  de: {
    title: 'Premium Getrocknete Pilze',
    subtitle: 'Spezialisiert auf authentische Fliegenpilze und wilde Sorten',
    description: 'Erleben Sie die feinste Auswahl an sorgfältig getrockneten Pilzen, geerntet aus unberührten Wäldern und mit traditionellen Methoden zubereitet.',
    cta: 'Jetzt Einkaufen',
    secondary: 'Mehr Erfahren'
  },
  uk: {
    title: 'Преміум Сушені Гриби',
    subtitle: 'Спеціалізуємося на автентичних мухоморах та диких лісових сортах',
    description: 'Відчуйте найкращий вибір ретельно висушених грибів, зібраних у незайманих лісах і приготованих традиційними методами.',
    cta: 'Купити зараз',
    secondary: 'Дізнатися більше'
  }
};

export function Hero({ language }: HeroProps) {
  const t = translations[language];

  return (
    <section id="home" className="relative min-h-screen flex items-center bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
        {/* Content */}
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl lg:text-7xl tracking-tight">
              {t.title}
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-md">
              {t.subtitle}
            </p>
          </div>
          
          <p className="text-muted-foreground max-w-lg leading-relaxed">
            {t.description}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="bg-red-600 hover:bg-red-700">
              {t.cta}
            </Button>
            <Button size="lg" variant="outline">
              {t.secondary}
            </Button>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative">
          <div className="aspect-square rounded-2xl overflow-hidden">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1730011962112-419badb2f322?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmbHklMjBhZ2FyaWMlMjBtdXNocm9vbSUyMHJlZCUyMHdoaXRlJTIwc3BvdHN8ZW58MXx8fHwxNzU3OTQ0MzM1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Fly Agaric Mushroom"
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Decorative elements */}
          <div className="absolute -top-4 -left-4 w-16 h-16 bg-red-600/10 rounded-full"></div>
          <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-red-600/5 rounded-full"></div>
        </div>
      </div>
    </section>
  );
}