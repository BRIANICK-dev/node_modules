import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MessageCircle, MapPin } from "lucide-react";
import balneario1 from "@/assets/balneario-1.jpg";
import balneario2 from "@/assets/balneario-2.jpg";
import balneario3 from "@/assets/balneario-3.jpg";

const BalnearioCards = () => {
  const balnearios = [
    {
      name: "Balneário Municipal",
      image: balneario1,
      description: "Águas cristalinas com estrutura completa para toda a família. Ideal para relaxar e curtir um banho refrescante no centro de Bonito.",
      highlights: ["Águas cristalinas", "Estrutura familiar", "Centro da cidade"]
    },
    {
      name: "Balneário do Sol",
      image: balneario2,
      description: "Piscinas naturais de águas termais em meio à natureza preservada. Perfeito para momentos de tranquilidade e conexão com a natureza.",
      highlights: ["Águas termais", "Natureza preservada", "Relaxamento"]
    },
    {
      name: "Balneário Águas Claras",
      image: balneario3,
      description: "Rio de águas transparentes com fundo de areia branca. Excelente para flutuação e observação da vida aquática em ambiente natural.",
      highlights: ["Águas transparentes", "Areia branca", "Vida aquática"]
    }
  ];

  return (
    <section id="balnearios" className="py-16 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Os 3 Melhores Balneários de Bonito-MS
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Conheça os balneários mais paradisíacos da região, com águas cristalinas 
            e estrutura perfeita para momentos inesquecíveis
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {balnearios.map((balneario, index) => (
            <Card key={index} className="shadow-soft hover:shadow-nature transition-all duration-300 overflow-hidden group">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={balneario.image} 
                  alt={balneario.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              </div>
              
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-primary">
                  <MapPin className="w-5 h-5" />
                  {balneario.name}
                </CardTitle>
                <CardDescription>{balneario.description}</CardDescription>
              </CardHeader>
              
              <CardContent>
                <div className="space-y-3 mb-6">
                  <h4 className="font-semibold text-sm text-primary">Destaques:</h4>
                  <div className="flex flex-wrap gap-2">
                    {balneario.highlights.map((highlight, highlightIndex) => (
                      <span 
                        key={highlightIndex}
                        className="bg-accent/20 text-accent-foreground px-3 py-1 rounded-full text-xs font-medium"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>
                
                <Button 
                  variant="water" 
                  className="w-full"
                  onClick={() => window.open(`https://wa.me/5567999999999?text=Olá! Gostaria de visitar o ${balneario.name} em Bonito-MS. Podem me ajudar?`, '_blank')}
                >
                  <MessageCircle className="w-4 h-4" />
                  Quero Visitar
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Button 
            variant="nature" 
            size="lg"
            onClick={() => window.open('https://wa.me/5567999999999?text=Olá! Gostaria de conhecer todos os balneários de Bonito-MS. Podem me ajudar com um roteiro?', '_blank')}
          >
            <MessageCircle className="w-5 h-5" />
            Monte seu Roteiro Completo
          </Button>
        </div>
      </div>
    </section>
  );
};

export default BalnearioCards;