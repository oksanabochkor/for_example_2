import { useState } from 'react';
import { ProductCard, Product } from './ProductCard';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface ProductGridProps {
  language: 'en' | 'de' | 'uk';
  onAddToCart: (product: Product) => void;
}

const translations = {
  en: {
    title: 'Our Premium Collection',
    subtitle: 'Carefully sourced and expertly dried mushrooms',
    all: 'All',
    flyAgaric: 'Fly Agaric',
    medicinal: 'Medicinal',
    gourmet: 'Gourmet',
    viewAll: 'View All Products'
  },
  de: {
    title: 'Unsere Premium Kollektion',
    subtitle: 'Sorgfältig beschaffte und fachmännisch getrocknete Pilze',
    all: 'Alle',
    flyAgaric: 'Fliegenpilz',
    medicinal: 'Heilpilze',
    gourmet: 'Gourmet',
    viewAll: 'Alle Produkte Anzeigen'
  },
  uk: {
    title: 'Наша Преміум Колекція',
    subtitle: 'Ретельно відібрані та професійно висушені гриби',
    all: 'Всі',
    flyAgaric: 'Мухомор',
    medicinal: 'Лікувальні',
    gourmet: 'Гурман',
    viewAll: 'Переглянути всі продукти'
  }
};

// Mock product data
const products: Product[] = [
  {
    id: '1',
    name: 'Premium Fly Agaric',
    nameDE: 'Premium Fliegenpilz',
    nameUK: 'Преміум Мухомор',
    description: 'Authentic Amanita muscaria, carefully dried and prepared using traditional methods.',
    descriptionDE: 'Authentischer Amanita muscaria, sorgfältig getrocknet und nach traditionellen Methoden zubereitet.',
    descriptionUK: 'Автентичний Amanita muscaria, ретельно висушений та приготований традиційними методами.',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1730011962112-419badb2f322?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmbHklMjBhZ2FyaWMlMjBtdXNocm9vbSUyMHJlZCUyMHdoaXRlJTIwc3BvdHN8ZW58MXx8fHwxNzU3OTQ0MzM1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'flyAgaric',
    weight: '25g',
    inStock: true,
    featured: true
  },
  {
    id: '2',
    name: 'Wild Forest Mix',
    nameDE: 'Wilde Waldmischung',
    nameUK: 'Суміш Диких Лісових',
    description: 'A premium blend of wild foraged mushrooms from pristine European forests.',
    descriptionDE: 'Eine Premium-Mischung aus wilden Pilzen aus unberührten europäischen Wäldern.',
    descriptionUK: 'Преміум суміш диких лісових грибів з незайманих європейських лісів.',
    price: 24.99,
    image: 'https://images.unsplash.com/photo-1650068821767-acd469a52c32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3Jlc3QlMjBtdXNocm9vbXMlMjBuYXR1cmV8ZW58MXx8fHwxNzU3OTQ0MzM2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'gourmet',
    weight: '50g',
    inStock: true
  },
  {
    id: '3',
    name: 'Dried Porcini',
    nameDE: 'Getrocknete Steinpilze',
    nameUK: 'Сушені Білі Гриби',
    description: 'Premium Boletus edulis, perfect for culinary applications.',
    descriptionDE: 'Premium Boletus edulis, perfekt für kulinarische Anwendungen.',
    descriptionUK: 'Преміум Boletus edulis, ідеально підходять для кулінарних цілей.',
    price: 19.99,
    image: 'https://images.unsplash.com/photo-1735282260417-cb781d757604?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmllZCUyMG11c2hyb29tcyUyMG5hdHVyYWwlMjBvcmdhbmljfGVufDF8fHx8MTc1Nzk0NDMzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'gourmet',
    weight: '30g',
    inStock: true
  },
  {
    id: '4',
    name: 'Chaga Extract',
    nameDE: 'Chaga Extrakt',
    nameUK: 'Екстракт Чаги',
    description: 'Premium Inonotus obliquus extract for wellness applications.',
    descriptionDE: 'Premium Inonotus obliquus Extrakt für Wellness-Anwendungen.',
    descriptionUK: 'Преміум екстракт Inonotus obliquus для оздоровчих цілей.',
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1724751691410-5e7772ad116e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxtdXNocm9vbSUyMGZvcmFnaW5nJTIwYmFza2V0fGVufDF8fHx8MTc1Nzk0NDMzNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'medicinal',
    weight: '20g',
    inStock: false
  },
  {
    id: '5',
    name: 'Fly Agaric Caps',
    nameDE: 'Fliegenpilz Kappen',
    nameUK: 'Шапинки Мухомора',
    description: 'Hand-selected Amanita muscaria caps, dried at optimal temperature.',
    descriptionDE: 'Handausgewählte Amanita muscaria Kappen, bei optimaler Temperatur getrocknet.',
    descriptionUK: 'Ручно відібрані шапинки Amanita muscaria, висушені при оптимальній температурі.',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1730011962112-419badb2f322?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmbHklMjBhZ2FyaWMlMjBtdXNocm9vbSUyMHJlZCUyMHdoaXRlJTIwc3BvdHN8ZW58MXx8fHwxNzU3OTQ0MzM1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'flyAgaric',
    weight: '15g',
    inStock: true,
    featured: true
  },
  {
    id: '6',
    name: 'Reishi Slices',
    nameDE: 'Reishi Scheiben',
    nameUK: 'Скибки Рейші',
    description: 'Premium Ganoderma lucidum slices for traditional preparations.',
    descriptionDE: 'Premium Ganoderma lucidum Scheiben für traditionelle Zubereitungen.',
    descriptionUK: 'Преміум скибки Ganoderma lucidum для традиційних препаратів.',
    price: 27.99,
    image: 'https://images.unsplash.com/photo-1735282260417-cb781d757604?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmllZCUyMG11c2hyb29tcyUyMG5hdHVyYWwlMjBvcmdhbmljfGVufDF8fHx8MTc1Nzk0NDMzNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'medicinal',
    weight: '40g',
    inStock: true
  }
];

export function ProductGrid({ language, onAddToCart }: ProductGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const t = translations[language];

  const categories = [
    { id: 'all', label: t.all },
    { id: 'flyAgaric', label: t.flyAgaric },
    { id: 'medicinal', label: t.medicinal },
    { id: 'gourmet', label: t.gourmet },
  ];

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  return (
    <section id="products" className="py-24 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl">
            {t.title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              onClick={() => setSelectedCategory(category.id)}
              className={selectedCategory === category.id ? "bg-red-600 hover:bg-red-700" : ""}
            >
              {category.label}
            </Button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              language={language}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>

        <div className="text-center">
          <Button variant="outline" size="lg">
            {t.viewAll}
          </Button>
        </div>
      </div>
    </section>
  );
}