import { Button } from "@/components/ui/button";
import { MessageCircle, Instagram, Facebook, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">E</span>
              </div>
              <h3 className="text-xl font-bold">Ecoturismo Bonito XP</h3>
            </div>
            <p className="text-sm opacity-90">
              Sua porta de entrada para as maravilhas naturais de Bonito-MS e Pantanal. 
              Experiências únicas em harmonia com a natureza.
            </p>
            <div className="flex space-x-3">
              <Button 
                variant="ghost" 
                size="icon"
                className="text-white hover:bg-white/10"
                onClick={() => window.open('https://instagram.com', '_blank')}
              >
                <Instagram className="w-5 h-5" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon"
                className="text-white hover:bg-white/10"
                onClick={() => window.open('https://facebook.com', '_blank')}
              >
                <Facebook className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Links Rápidos</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button 
                  onClick={() => document.getElementById('dicas')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-accent transition-colors"
                >
                  Dicas de Passeios
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('balnearios')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-accent transition-colors"
                >
                  Balneários
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('leads')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-accent transition-colors"
                >
                  Planeje sua Viagem
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Contato</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>(67) 99999-9999</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>contato@bonitoecoturismo.com.br</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Bonito-MS, Brasil</span>
              </li>
            </ul>
          </div>

          {/* CTA Section */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Fale Conosco</h4>
            <p className="text-sm opacity-90">
              Pronto para sua aventura? Entre em contato e planeje a viagem dos seus sonhos!
            </p>
            <Button 
              variant="whatsapp" 
              className="w-full"
              onClick={() => window.open('https://wa.me/5567999999999?text=Olá! Gostaria de saber mais sobre os passeios em Bonito-MS', '_blank')}
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </Button>
          </div>
        </div>

        <hr className="my-8 border-white/20" />
        
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-sm opacity-75 text-center md:text-left">
            <p>© 2024 Ecoturismo Bonito XP. Todos os direitos reservados.</p>
            <p className="mt-1">
              Desenvolvido por{" "}
              <a 
                href="https://www.bonitodigital.com.br" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-accent hover:text-white transition-colors underline"
              >
                Bonito Digital Marketing
              </a>
            </p>
          </div>
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-6 text-sm">
            <a 
              href="/politica-privacidade" 
              className="hover:text-accent transition-colors text-center"
            >
              Política de Privacidade
            </a>
            <a 
              href="/termos-uso" 
              className="hover:text-accent transition-colors text-center"
            >
              Termos de Uso
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;