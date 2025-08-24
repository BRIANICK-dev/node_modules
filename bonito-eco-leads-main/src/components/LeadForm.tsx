import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Mail, Phone, User, Gift } from "lucide-react";

const LeadForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    interest: ""
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulating form submission
    toast({
      title: "Obrigado pelo seu interesse!",
      description: "Em breve você receberá nossas dicas exclusivas por e-mail.",
    });

    // Reset form
    setFormData({ name: "", phone: "", email: "", interest: "" });
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <section id="leads" className="py-16 bg-gradient-earth">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Receba Dicas Exclusivas de Bonito-MS
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Cadastre-se gratuitamente e receba as melhores dicas sobre passeios, 
              hospedagens e roteiros personalizados para sua viagem dos sonhos!
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Benefits Card */}
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-primary">
                  <Gift className="w-6 h-6" />
                  O que você vai receber:
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2"></div>
                  <p className="text-sm">Guia completo dos melhores pontos de flutuação</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2"></div>
                  <p className="text-sm">Dicas de hospedagens com melhor custo-benefício</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2"></div>
                  <p className="text-sm">Roteiros exclusivos para o Pantanal</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2"></div>
                  <p className="text-sm">Promoções e descontos especiais</p>
                </div>
              </CardContent>
            </Card>

            {/* Form */}
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle className="text-primary">Cadastre-se Gratuitamente</CardTitle>
                <CardDescription>
                  Preencha os dados abaixo e comece a planejar sua aventura
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      Nome Completo
                    </Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Seu nome completo"
                      value={formData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className="flex items-center gap-2">
                      <Phone className="w-4 h-4" />
                      Telefone
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="(67) 99999-9999"
                      value={formData.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      E-mail
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="seu@email.com"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="interest">Interesse Principal</Label>
                    <Select value={formData.interest} onValueChange={(value) => handleInputChange("interest", value)} required>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione seu interesse" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="passeios">Passeios</SelectItem>
                        <SelectItem value="hospedagens">Hospedagens</SelectItem>
                        <SelectItem value="ambos">Ambos</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button type="submit" variant="nature" className="w-full" size="lg">
                    Receber Dicas Exclusivas
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeadForm;