import { ImageWithFallback } from './figma/ImageWithFallback';
import { CheckCircle, Leaf, Shield, Heart } from 'lucide-react';
import { Card, CardContent } from './ui/card';

interface AboutProps {
  language: 'en' | 'de' | 'uk';
}

const translations = {
  en: {
    title: 'About Our Mission',
    subtitle: 'Preserving traditional knowledge while maintaining the highest quality standards',
    description: 'Founded on a deep respect for nature and traditional practices, Agaricus specializes in the careful cultivation and preparation of premium dried mushrooms. Our expertise lies particularly in the authentic preparation of Fly Agaric and other wild varieties.',
    qualityTitle: 'Quality Assurance',
    qualityDesc: 'Every mushroom is hand-selected and processed using time-tested methods',
    sustainableTitle: 'Sustainable Sourcing',
    sustainableDesc: 'We work with certified foragers who practice responsible harvesting',
    safetyTitle: 'Safety First',
    safetyDesc: 'All products undergo rigorous testing and quality control processes',
    traditionTitle: 'Traditional Methods',
    traditionDesc: 'Honoring centuries-old preparation and drying techniques',
    commitment: 'Our Commitment',
    commitmentDesc: 'We are committed to providing educational resources and maintaining the highest standards in mushroom preparation. Our products are intended for research and educational purposes, supporting the growing interest in mycology and ethnobotany.'
  },
  de: {
    title: 'Über Unsere Mission',
    subtitle: 'Traditionelles Wissen bewahren und höchste Qualitätsstandards aufrechterhalten',
    description: 'Gegründet auf tiefem Respekt vor der Natur und traditionellen Praktiken, spezialisiert sich Agaricus auf die sorgfältige Kultivierung und Zubereitung von hochwertigen getrockneten Pilzen. Unsere Expertise liegt besonders in der authentischen Zubereitung von Fliegenpilzen und anderen wilden Sorten.',
    qualityTitle: 'Qualitätssicherung',
    qualityDesc: 'Jeder Pilz wird handausgewählt und mit bewährten Methoden verarbeitet',
    sustainableTitle: 'Nachhaltige Beschaffung',
    sustainableDesc: 'Wir arbeiten mit zertifizierten Sammlern, die verantwortungsvolles Ernten praktizieren',
    safetyTitle: 'Sicherheit Zuerst',
    safetyDesc: 'Alle Produkte durchlaufen strenge Test- und Qualitätskontrollprozesse',
    traditionTitle: 'Traditionelle Methoden',
    traditionDesc: 'Jahrhundertealte Zubereitungs- und Trocknungstechniken ehren',
    commitment: 'Unser Engagement',
    commitmentDesc: 'Wir sind der Bereitstellung von Bildungsressourcen und der Aufrechterhaltung höchster Standards in der Pilzzubereitung verpflichtet. Unsere Produkte sind für Forschungs- und Bildungszwecke bestimmt und unterstützen das wachsende Interesse an Mykologie und Ethnobotanik.'
  },
  uk: {
    title: 'Про Нашу Місію',
    subtitle: 'Зберігаємо традиційні знання, підтримуючи найвищі стандарти якості',
    description: 'Заснований на глибокій повазі до природи та традиційних практик, Agaricus спеціалізується на ретельному вирощуванні та приготуванні преміум сушених грибів. Наша експертиза полягає особливо в автентичному приготуванні мухоморів та інших диких сортів.',
    qualityTitle: 'Гарантія Якості',
    qualityDesc: 'Кожен гриб відбирається вручну та обробляється перевіреними часом методами',
    sustainableTitle: 'Сталий Підхід',
    sustainableDesc: 'Ми працюємо з сертифікованими збирачами, які практикують відповідальний збір',
    safetyTitle: 'Безпека Понад Усе',
    safetyDesc: 'Всі продукти проходять ретельне тестування та процеси контролю якості',
    traditionTitle: 'Традиційні Методи',
    traditionDesc: 'Шануємо вікові технології приготування та сушіння',
    commitment: 'Наші Зобов\'язання',
    commitmentDesc: 'Ми прихильні до надання освітніх ресурсів та підтримання найвищих стандартів у приготуванні грибів. Наші продукти призначені для дослідницьких та освітніх цілей, підтримуючи зростаючий інтерес до мікології та етноботаніки.'
  }
};

export function About({ language }: AboutProps) {
  const t = translations[language];

  const features = [
    {
      icon: CheckCircle,
      title: t.qualityTitle,
      description: t.qualityDesc
    },
    {
      icon: Leaf,
      title: t.sustainableTitle,
      description: t.sustainableDesc
    },
    {
      icon: Shield,
      title: t.safetyTitle,
      description: t.safetyDesc
    },
    {
      icon: Heart,
      title: t.traditionTitle,
      description: t.traditionDesc
    }
  ];

  return (
    <section id="about" className="py-24">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl lg:text-5xl">
                {t.title}
              </h2>
              <p className="text-lg text-muted-foreground">
                {t.subtitle}
              </p>
            </div>

            <p className="text-muted-foreground leading-relaxed">
              {t.description}
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-red-600/10 flex items-center justify-center">
                        <Icon className="w-4 h-4 text-red-600" />
                      </div>
                      <h4 className="font-medium">{feature.title}</h4>
                    </div>
                    <p className="text-sm text-muted-foreground pl-11">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1724751691410-5e7772ad116e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxtdXNocm9vbSUyMGZvcmFnaW5nJTIwYmFza2V0fGVufDF8fHx8MTc1Nzk0NDMzNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Mushroom foraging"
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Decorative Card */}
            <Card className="absolute -bottom-6 -left-6 w-64 shadow-lg">
              <CardContent className="p-6">
                <h4 className="font-medium mb-2">{t.commitment}</h4>
                <p className="text-sm text-muted-foreground">
                  {t.commitmentDesc}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}