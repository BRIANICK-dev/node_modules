import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const TermsOfUse = () => {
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
          <h1 className="text-4xl font-bold text-primary mb-8">Termos de Uso</h1>
          
          <div className="prose prose-lg max-w-none text-foreground">
            <p className="text-lg text-muted-foreground mb-8">
              Última atualização: [DATA_ATUALIZACAO]
            </p>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-primary mb-4">1. Aceitação dos Termos</h2>
              <p>
                Ao acessar e utilizar os serviços da [NOME_DA_EMPRESA], você concorda em cumprir 
                e estar vinculado aos presentes Termos de Uso. Se você não concordar com qualquer 
                parte destes termos, não deverá utilizar nossos serviços.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-primary mb-4">2. Descrição dos Serviços</h2>
              <p className="mb-4">
                A [NOME_DA_EMPRESA] oferece serviços de:
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>Informações turísticas sobre Bonito-MS e Pantanal</li>
                <li>Orientações sobre passeios ecológicos</li>
                <li>Dicas de hospedagens e atividades</li>
                <li>Intermediação de contatos para serviços turísticos</li>
                <li>Conteúdo educativo sobre ecoturismo</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-primary mb-4">3. Uso Adequado</h2>
              <p className="mb-4">Você se compromete a utilizar nossos serviços de forma adequada e concorda em:</p>
              <ul className="list-disc list-inside space-y-2">
                <li>Fornecer informações verdadeiras e atualizadas</li>
                <li>Não utilizar o serviço para fins ilegais ou não autorizados</li>
                <li>Não transmitir conteúdo ofensivo, spam ou malicioso</li>
                <li>Respeitar os direitos de propriedade intelectual</li>
                <li>Não interferir no funcionamento dos serviços</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-primary mb-4">4. Propriedade Intelectual</h2>
              <p>
                Todo o conteúdo presente em nosso site, incluindo textos, imagens, logotipos, 
                design e código-fonte, é protegido por direitos autorais e outras leis de 
                propriedade intelectual, sendo de propriedade da [NOME_DA_EMPRESA] ou de terceiros licenciados.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-primary mb-4">5. Limitação de Responsabilidade</h2>
              <p className="mb-4">
                A [NOME_DA_EMPRESA] atua como intermediária na divulgação de informações turísticas. 
                Nossa responsabilidade é limitada ao fornecimento de informações precisas e atualizadas.
              </p>
              <p className="mb-4">Não nos responsabilizamos por:</p>
              <ul className="list-disc list-inside space-y-2">
                <li>Serviços prestados por terceiros (hotéis, operadoras, etc.)</li>
                <li>Condições climáticas ou ambientais</li>
                <li>Alterações em preços ou disponibilidade</li>
                <li>Problemas técnicos ou interrupções do serviço</li>
                <li>Decisões tomadas com base nas informações fornecidas</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-primary mb-4">6. Política de Cancelamento</h2>
              <p>
                Para serviços de intermediação ou orientação personalizada, nossa política de 
                cancelamento será informada no momento da contratação específica do serviço. 
                [INSERIR_DETALHES_CANCELAMENTO]
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-primary mb-4">7. Privacidade</h2>
              <p>
                O tratamento de seus dados pessoais está regulamentado em nossa Política de Privacidade, 
                que faz parte integrante destes Termos de Uso.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-primary mb-4">8. Modificações dos Termos</h2>
              <p>
                Reservamo-nos o direito de modificar estes Termos de Uso a qualquer momento. 
                As alterações entrarão em vigor imediatamente após sua publicação no site. 
                O uso continuado dos serviços após as modificações constituirá aceitação dos novos termos.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-primary mb-4">9. Suspensão e Encerramento</h2>
              <p>
                Podemos suspender ou encerrar seu acesso aos nossos serviços a qualquer momento, 
                com ou sem aviso prévio, caso haja violação destes termos ou uso inadequado dos serviços.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-primary mb-4">10. Lei Aplicável</h2>
              <p>
                Estes Termos de Uso são regidos pelas leis brasileiras. Qualquer disputa será 
                resolvida no foro da comarca de [CIDADE_SEDE], Estado de [ESTADO].
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-primary mb-4">11. Contato</h2>
              <p className="mb-4">
                Para dúvidas sobre estes Termos de Uso, entre em contato conosco:
              </p>
              <div className="bg-muted p-4 rounded-lg">
                <p><strong>E-mail:</strong> [EMAIL_CONTATO]</p>
                <p><strong>Telefone:</strong> [TELEFONE_CONTATO]</p>
                <p><strong>Endereço:</strong> [ENDERECO_COMPLETO]</p>
                <p><strong>CNPJ:</strong> [CNPJ]</p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-primary mb-4">12. Disposições Finais</h2>
              <p>
                Se qualquer disposição destes Termos for considerada inválida ou inexequível, 
                as demais disposições permanecerão em pleno vigor. A falha em fazer cumprir 
                qualquer direito ou disposição não constitui renúncia a tais direitos.
              </p>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};

export default TermsOfUse;