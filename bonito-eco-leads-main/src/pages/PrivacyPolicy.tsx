import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const PrivacyPolicy = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Header simples */}
      <header className="bg-white/95 backdrop-blur-sm shadow-soft sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-purple rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">E</span>
              </div>
              <h1 className="text-xl font-bold text-primary">Ecoturismo Bonito XP</h1>
            </div>
            <Button 
              variant="outline" 
              onClick={() => navigate('/')}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar
            </Button>
          </div>
        </div>
      </header>

      {/* Conteúdo */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-primary mb-8">Política de Privacidade</h1>
          
          <div className="prose prose-lg max-w-none text-foreground">
            <p className="text-lg text-muted-foreground mb-8">
              Última atualização: [DATA_ATUALIZACAO]
            </p>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-primary mb-4">1. Informações Gerais</h2>
              <p className="mb-4">
                A [NOME_DA_EMPRESA], inscrita no CNPJ sob o nº [CNPJ], com sede em [ENDERECO_COMPLETO], 
                está comprometida em proteger a privacidade e os dados pessoais de seus usuários.
              </p>
              <p>
                Esta Política de Privacidade descreve como coletamos, usamos, armazenamos e protegemos 
                suas informações pessoais quando você utiliza nossos serviços de ecoturismo.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-primary mb-4">2. Informações que Coletamos</h2>
              <h3 className="text-xl font-medium text-primary mb-2">2.1 Informações Fornecidas por Você</h3>
              <ul className="list-disc list-inside mb-4 space-y-2">
                <li>Nome completo</li>
                <li>Endereço de e-mail</li>
                <li>Número de telefone</li>
                <li>Informações sobre interesse em passeios e hospedagens</li>
                <li>Outras informações fornecidas voluntariamente</li>
              </ul>
              
              <h3 className="text-xl font-medium text-primary mb-2">2.2 Informações Coletadas Automaticamente</h3>
              <ul className="list-disc list-inside mb-4 space-y-2">
                <li>Endereço IP</li>
                <li>Tipo de navegador e dispositivo</li>
                <li>Páginas visitadas e tempo de permanência</li>
                <li>Cookies e tecnologias similares</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-primary mb-4">3. Como Utilizamos suas Informações</h2>
              <ul className="list-disc list-inside space-y-2">
                <li>Para responder às suas solicitações e fornecer informações sobre nossos serviços</li>
                <li>Para enviar materiais promocionais e informativos sobre ecoturismo</li>
                <li>Para melhorar nossos serviços e experiência do usuário</li>
                <li>Para cumprir obrigações legais e regulamentares</li>
                <li>Para análise estatística e pesquisa de mercado</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-primary mb-4">4. Compartilhamento de Informações</h2>
              <p className="mb-4">
                Não vendemos, alugamos ou compartilhamos suas informações pessoais com terceiros, 
                exceto nas seguintes situações:
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>Com prestadores de serviços que nos auxiliam na operação do negócio</li>
                <li>Quando exigido por lei ou autoridades competentes</li>
                <li>Para proteger nossos direitos legais</li>
                <li>Com seu consentimento expresso</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-primary mb-4">5. Segurança dos Dados</h2>
              <p>
                Implementamos medidas de segurança técnicas e administrativas adequadas para proteger 
                suas informações pessoais contra acesso não autorizado, alteração, divulgação ou destruição.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-primary mb-4">6. Seus Direitos</h2>
              <p className="mb-4">De acordo com a LGPD, você tem os seguintes direitos:</p>
              <ul className="list-disc list-inside space-y-2">
                <li>Confirmação da existência de tratamento de dados pessoais</li>
                <li>Acesso aos seus dados pessoais</li>
                <li>Correção de dados incompletos, inexatos ou desatualizados</li>
                <li>Anonimização, bloqueio ou eliminação de dados</li>
                <li>Portabilidade dos dados</li>
                <li>Eliminação dos dados tratados com seu consentimento</li>
                <li>Revogação do consentimento</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-primary mb-4">7. Cookies</h2>
              <p>
                Utilizamos cookies para melhorar sua experiência em nosso site. Você pode configurar 
                seu navegador para recusar cookies, mas isso pode afetar a funcionalidade do site.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-primary mb-4">8. Alterações nesta Política</h2>
              <p>
                Podemos atualizar esta Política de Privacidade ocasionalmente. Recomendamos que 
                você revise periodicamente esta página para se manter informado sobre nossas práticas.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-primary mb-4">9. Contato</h2>
              <p className="mb-4">
                Para exercer seus direitos ou esclarecer dúvidas sobre esta Política de Privacidade, 
                entre em contato conosco:
              </p>
              <div className="bg-muted p-4 rounded-lg">
                <p><strong>E-mail:</strong> [EMAIL_CONTATO]</p>
                <p><strong>Telefone:</strong> [TELEFONE_CONTATO]</p>
                <p><strong>Endereço:</strong> [ENDERECO_COMPLETO]</p>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PrivacyPolicy;