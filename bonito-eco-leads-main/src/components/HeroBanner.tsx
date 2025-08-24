import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, MessageCircle } from "lucide-react";
import heroBonito from "@/assets/hero-bonito-1.jpg";
import heroCachoeira from "@/assets/hero-cachoeira.jpg";
import heroPantanal from "@/assets/hero-pantanal.jpg";

interface BannerSlide {
  image: string;
  title: string;
  subtitle: string;
}

const slides: BannerSlide[] = [
  {
    image: heroBonito,
    title: "Descubra as Águas Cristalinas de Bonito-MS",
    subtitle: "Viva experiências únicas em um dos destinos de ecoturismo mais incríveis do Brasil"
  },
  {
    image: heroCachoeira,
    title: "Cachoeiras Paradisíacas te Esperam",
    subtitle: "Refrescantes quedas d'água em meio à natureza exuberante do cerrado"
  },
  {
    image: heroPantanal,
    title: "Pantanal: A Maior Planície Alagável do Mundo",
    subtitle: "Explore a rica biodiversidade e paisagens únicas do patrimônio da humanidade"
  }
];

const HeroBanner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const scrollToLeads = () => {
    const element = document.getElementById('leads');
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative h-[70vh] md:h-[80vh] overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <div
            className="w-full h-full bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="absolute inset-0 bg-black/40" />
          </div>
        </div>
      ))}

      {/* Logo */}
      <div className="absolute top-8 left-1/2 transform -translate-x-1/2 z-20">
        <img 
          src="/lovable-uploads/ed7d6ad5-f8d8-47b2-bc3c-77823c160543.png" 
          alt="Bonito XP Logo" 
          className="h-16 md:h-20 w-auto"
        />
      </div>

      {/* Content */}
      <div className="absolute inset-0 flex items-center justify-center text-center text-white z-10">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
            {slides[currentSlide].title}
          </h1>
          <p className="text-xl md:text-2xl mb-8 animate-fade-in opacity-90">
            {slides[currentSlide].subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              variant="nature" 
              size="lg" 
              onClick={scrollToLeads}
              className="animate-scale-in"
            >
              Receba Dicas Exclusivas
            </Button>
            <Button 
              variant="whatsapp" 
              size="lg"
              onClick={() => window.open('https://wa.me/5567999999999?text=Olá! Gostaria de saber mais sobre os passeios em Bonito-MS', '_blank')}
              className="animate-scale-in"
            >
              <MessageCircle className="w-5 h-5" />
              Fale Conosco
            </Button>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-all duration-300 z-20"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-all duration-300 z-20"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? "bg-white" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroBanner;