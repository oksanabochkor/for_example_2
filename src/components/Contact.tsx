import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface ContactProps {
  language: 'en' | 'de' | 'uk';
}

const translations = {
  en: {
    title: 'Get in Touch',
    subtitle: 'Have questions about our products or need guidance? We\'re here to help.',
    formTitle: 'Send us a Message',
    name: 'Full Name',
    email: 'Email Address',
    subject: 'Subject',
    message: 'Message',
    send: 'Send Message',
    contactInfo: 'Contact Information',
    emailLabel: 'Email',
    phoneLabel: 'Phone',
    addressLabel: 'Address',
  
    emailValue: 'info@agaricus.com',
    phoneValue: '+49 123 456 7890',
    addressValue: 'Black Forest Region, Germany',
   
    successMessage: 'Message sent successfully! We\'ll get back to you soon.',
    namePlaceholder: 'Your name',
    emailPlaceholder: 'your@email.com',
    subjectPlaceholder: 'What can we help you with?',
    messagePlaceholder: 'Tell us more about your inquiry...'
  },
  de: {
    title: 'Kontakt Aufnehmen',
    subtitle: 'Haben Sie Fragen zu unseren Produkten oder benötigen Beratung? Wir sind hier, um zu helfen.',
    formTitle: 'Senden Sie uns eine Nachricht',
    name: 'Vollständiger Name',
    email: 'E-Mail-Adresse',
    subject: 'Betreff',
    message: 'Nachricht',
    send: 'Nachricht Senden',
    contactInfo: 'Kontaktinformationen',
    emailLabel: 'E-Mail',
    phoneLabel: 'Telefon',
    addressLabel: 'Adresse',
   
    emailValue: 'info@agaricus.com',
    phoneValue: '+49 123 456 7890',
    addressValue: 'Schwarzwald Region, Deutschland',
   
    successMessage: 'Nachricht erfolgreich gesendet! Wir melden uns bald bei Ihnen.',
    namePlaceholder: 'Ihr Name',
    emailPlaceholder: 'ihre@email.com',
    subjectPlaceholder: 'Womit können wir Ihnen helfen?',
    messagePlaceholder: 'Erzählen Sie uns mehr über Ihre Anfrage...'
  },
  uk: {
    title: 'Зв\'язатися з Нами',
    subtitle: 'Маєте питання про наші продукти або потребуєте консультації? Ми готові допомогти.',
    formTitle: 'Надішліть нам повідомлення',
    name: 'Повне ім\'я',
    email: 'Електронна адреса',
    subject: 'Тема',
    message: 'Повідомлення',
    send: 'Надіслати повідомлення',
    contactInfo: 'Контактна інформація',
    emailLabel: 'Електронна пошта',
    phoneLabel: 'Телефон',
    addressLabel: 'Адреса',
   
    emailValue: 'fopbochkor@gmail.com',
    phoneValue: '+380 98 66 88 318',
    addressValue: 'Рахів, Україна',
  
    successMessage: 'Повідомлення успішно надіслано! Ми зв\'яжемося з вами найближчим часом.',
    namePlaceholder: 'Ваше ім\'я',
    emailPlaceholder: 'ваша@пошта.com',
    subjectPlaceholder: 'З чим ми можемо допомогти?',
    messagePlaceholder: 'Розкажіть більше про ваш запит...'
  }
};

export function Contact({ language }: ContactProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const t = translations[language];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      toast.success(t.successMessage);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setIsSubmitting(false);
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const contactInfo = [
    {
      icon: Mail,
      label: t.emailLabel,
      value: t.emailValue,
      href: `mailto:${t.emailValue}`
    },
    {
      icon: Phone,
      label: t.phoneLabel,
      value: t.phoneValue,
      href: `tel:${t.phoneValue}`
    },
    {
      icon: MapPin,
      label: t.addressLabel,
      value: t.addressValue
    },
    {
      icon: Clock,
      label: t.hoursLabel,
      value: t.hoursValue
    }
  ];

  return (
    <section id="contact" className="py-24 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl">
            {t.title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card>
            <CardHeader>
              <CardTitle>{t.formTitle}</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium">
                      {t.name}
                    </label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder={t.namePlaceholder}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium">
                      {t.email}
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder={t.emailPlaceholder}
                      required
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm font-medium">
                    {t.subject}
                  </label>
                  <Input
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder={t.subjectPlaceholder}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium">
                    {t.message}
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder={t.messagePlaceholder}
                    rows={6}
                    required
                  />
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full bg-red-600 hover:bg-red-700"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? '...' : t.send}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>{t.contactInfo}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon;
                  return (
                    <div key={index} className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-red-600/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-red-600" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-medium">{info.label}</h4>
                        {info.href ? (
                          <a 
                            href={info.href}
                            className="text-muted-foreground hover:text-foreground transition-colors"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <p className="text-muted-foreground">{info.value}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            {/* Additional Info Card */}
            <Card className="bg-red-50 border-red-200">
              <CardContent className="p-6">
                <h4 className="font-medium mb-2 text-red-900">Important Notice</h4>
                <p className="text-sm text-red-800 leading-relaxed">
                  {language === 'en' 
                    ? 'All our products are intended for educational and research purposes only. Please consult with experts before use and ensure compliance with local regulations.'
                    : language === 'de'
                    ? 'Alle unsere Produkte sind nur für Bildungs- und Forschungszwecke bestimmt. Bitte konsultieren Sie Experten vor der Verwendung und stellen Sie die Einhaltung lokaler Vorschriften sicher.'
                    : 'Всі наші продукти призначені лише для освітніх та дослідницьких цілей. Будь ласка, проконсультуйтеся з експертами перед використанням і переконайтеся у відповідності місцевим нормам.'
                  }
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}