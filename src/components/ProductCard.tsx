import { Button } from './ui/button';
import { Card, CardContent, CardFooter } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Plus } from 'lucide-react';

export interface Product {
  id: string;
  name: string;
  nameDE: string;
  nameUK: string;
  description: string;
  descriptionDE: string;
  descriptionUK: string;
  price: number;
  image: string;
  category: string;
  weight: string;
  inStock: boolean;
  featured?: boolean;
}

interface ProductCardProps {
  product: Product;
  language: 'en' | 'de' | 'uk';
  onAddToCart: (product: Product) => void;
}

export function ProductCard({ product, language, onAddToCart }: ProductCardProps) {
  const name = language === 'en' ? product.name : language === 'de' ? product.nameDE : product.nameUK;
  const description = language === 'en' ? product.description : language === 'de' ? product.descriptionDE : product.descriptionUK;
  
  const translations = {
    en: {
      addToCart: 'Add to Cart',
      outOfStock: 'Out of Stock',
      featured: 'Featured'
    },
    de: {
      addToCart: 'In den Warenkorb',
      outOfStock: 'Nicht vorrätig',
      featured: 'Empfohlen'
    },
    uk: {
      addToCart: 'Додати в кошик',
      outOfStock: 'Немає в наявності',
      featured: 'Рекомендований'
    }
  };
  
  const t = translations[language];

  return (
    <Card className="group overflow-hidden border-0 shadow-sm hover:shadow-lg transition-all duration-300">
      <div className="relative aspect-square overflow-hidden">
        <ImageWithFallback
          src={product.image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {product.featured && (
          <Badge className="absolute top-3 left-3 bg-red-600 hover:bg-red-700">
            {t.featured}
          </Badge>
        )}
        {!product.inStock && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <Badge variant="secondary">{t.outOfStock}</Badge>
          </div>
        )}
      </div>
      
      <CardContent className="p-6 space-y-3">
        <div className="space-y-1">
          <h3 className="font-medium group-hover:text-red-600 transition-colors">
            {name}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2">
            {description}
          </p>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <div className="text-2xl font-semibold">€{product.price}</div>
            <div className="text-xs text-muted-foreground">{product.weight}</div>
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="p-6 pt-0">
        <Button
          onClick={() => onAddToCart(product)}
          disabled={!product.inStock}
          className="w-full bg-red-600 hover:bg-red-700 disabled:opacity-50"
        >
          <Plus className="w-4 h-4 mr-2" />
          {product.inStock ? t.addToCart : t.outOfStock}
        </Button>
      </CardFooter>
    </Card>
  );
}