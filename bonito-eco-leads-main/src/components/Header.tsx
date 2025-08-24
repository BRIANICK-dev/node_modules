import { Button } from "@/components/ui/button";
import { MessageCircle, Menu, X } from "lucide-react";
import { useState } from "react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-white/95 backdrop-blur-sm shadow-soft sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-purple rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">E</span>
            </div>
            <h1 className="text-xl font-bold text-primary">Ecoturismo Bonito XP</h1>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center space-x-6">
            <button 
              onClick={() => scrollToSection('dicas')}
              className="px-3 py-2 rounded-md text-foreground hover:bg-primary hover:text-white transition-all duration-300"
            >
              Dicas de Passeios
            </button>
            <button 
              onClick={() => scrollToSection('balnearios')}
              className="px-3 py-2 rounded-md text-foreground hover:bg-primary hover:text-white transition-all duration-300"
            >
              Balneários
            </button>
            <button 
              onClick={() => scrollToSection('leads')}
              className="px-3 py-2 rounded-md text-foreground hover:bg-primary hover:text-white transition-all duration-300"
            >
              Planeje sua Viagem
            </button>
            <button 
              onClick={() => window.open('https://bonitoxp.com.br', '_blank')}
              className="px-3 py-2 rounded-md text-foreground hover:bg-primary hover:text-white transition-all duration-300"
            >
              Voltar ao site
            </button>
            <Button 
              variant="whatsapp" 
              size="sm"
              className="hover:bg-green-700 hover:shadow-lg"
              onClick={() => window.open('https://wa.me/5567999999999?text=Olá! Gostaria de saber mais sobre os passeios em Bonito-MS', '_blank')}
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 py-4 border-t">
            <nav className="flex flex-col space-y-4">
              <button 
                onClick={() => scrollToSection('dicas')}
                className="text-left px-3 py-2 rounded-md text-foreground hover:bg-primary hover:text-white transition-all duration-300"
              >
                Dicas de Passeios
              </button>
              <button 
                onClick={() => scrollToSection('balnearios')}
                className="text-left px-3 py-2 rounded-md text-foreground hover:bg-primary hover:text-white transition-all duration-300"
              >
                Balneários
              </button>
              <button 
                onClick={() => scrollToSection('leads')}
                className="text-left px-3 py-2 rounded-md text-foreground hover:bg-primary hover:text-white transition-all duration-300"
              >
                Planeje sua Viagem
              </button>
              <button 
                onClick={() => window.open('https://bonitoxp.com.br', '_blank')}
                className="text-left px-3 py-2 rounded-md text-foreground hover:bg-primary hover:text-white transition-all duration-300"
              >
                Voltar ao site
              </button>
              <Button 
                variant="whatsapp" 
                size="sm"
                className="w-fit hover:bg-green-700 hover:shadow-lg"
                onClick={() => window.open('https://wa.me/5567999999999?text=Olá! Gostaria de saber mais sobre os passeios em Bonito-MS', '_blank')}
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;