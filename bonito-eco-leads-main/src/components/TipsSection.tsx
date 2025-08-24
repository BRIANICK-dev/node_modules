import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Fish, Droplets, Trees, MessageCircle } from "lucide-react";

const TipsSection = () => {
  const tips = [
    {
      icon: Fish,
      title: "Dicas de Flutuações",
      description: "Experiências únicas nadando com peixes em águas cristalinas",
      content: [
        "Melhor horário: manhã cedo, entre 7h e 9h",
        "Leve máscara e snorkel (alguns locais fornecem)",
        "Use protetor solar biodegradável",
        "Reserve com antecedência, especialmente na alta temporada",
        "Principais locais: Rio da Prata, Aquário Natural, Rio Sucuri"
      ]
    },
    {
      icon: Droplets,
      title: "Dicas de Cachoeiras",
      description: "Refrescantes quedas d'água em cenários paradisíacos",
      content: [
        "Cachoeira do Rio do Peixe: trilha leve, ideal para famílias",
        "Boca da Onça: maior cachoeira de MS com 156m",
        "Estância Mimosa: complexo com 8 cachoeiras",
        "Leve calçado antiderrapante para trilhas",
        "Hidrate-se bastante durante os percursos"
      ]
    },
    {
      icon: Trees,
      title: "Dicas para o Pantanal",
      description: "A maior planície alagável do mundo te aguarda",
      content: [
        "Melhor época: seca (maio a setembro) para avistar animais",
        "Safari fotográfico: onças, jacarés, araras e tuiuiús",
        "Leve repelente, chapéu e roupas leves",
        "Pesca esportiva: dourado, pintado e pacu",
        "Hospedagem em fazendas para experiência completa"
      ]
    }
  ];

  return (
    <section id="dicas" className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Dicas Exclusivas para sua Aventura
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Descubra os segredos dos destinos mais incríveis de Mato Grosso do Sul
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {tips.map((tip, index) => (
            <Card key={index} className="shadow-soft hover:shadow-nature transition-all duration-300 group">
              <CardHeader className="text-center">
                <div className="mx-auto w-16 h-16 bg-gradient-nature rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <tip.icon className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-xl text-primary">{tip.title}</CardTitle>
                <CardDescription>{tip.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {tip.content.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-2 text-sm">
                      <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Button 
                  variant="water" 
                  className="w-full mt-6"
                  onClick={() => window.open('https://wa.me/5567999999999?text=Olá! Gostaria de saber mais sobre ' + tip.title.toLowerCase() + ' em Bonito-MS', '_blank')}
                >
                  <MessageCircle className="w-4 h-4" />
                  Saiba Mais
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TipsSection;