import { Button } from '@/components/ui/button';
import { ArrowRight, Shield, Lock, Zap } from 'lucide-react';

/**
 * Design Philosophy: Premium Legal Tech
 * - High-end, professional aesthetic for digital law services
 * - Animated elements within the background image
 * - Clean, focused layout with comprehensive service descriptions
 * - Subtle animations that convey sophistication
 */

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Hero Section with Background Image */}
      <section
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: 'url(https://files.manuscdn.com/user_upload_by_module/session_file/310519663055993587/znoyCDoothwUkjew.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      >
        {/* Subtle overlay only for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-transparent" />

        {/* Animated hologram effect on the image - pulsing glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/4 w-32 h-32 animate-hologram-pulse" />
        </div>

        {/* Animated airship effect on the image - floating motion */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 right-1/3 w-24 h-24 animate-airship-float" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 container mx-auto px-4 py-20">
          <div className="grid grid-cols-1 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8 text-white" style={{
              textShadow: '2px 2px 8px rgba(0, 0, 0, 0.7), 0px 0px 20px rgba(0, 0, 0, 0.5)'
            }}>
              <div className="space-y-4">
                <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                  Direito Digital
                </h1>
                <p className="text-xl lg:text-2xl text-gray-100 max-w-lg">
                  Soluções jurídicas inovadoras para o mundo digital. Proteção de dados, compliance e segurança cibernética.
                </p>
              </div>

              <div className="flex flex-wrap gap-4 pt-4">
                <Button
                  size="lg"
                  className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg"
                >
                  Advogados
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-white/10 hover:bg-white/20 text-white border-white/30"
                >
                  Saiba Mais
                </Button>
              </div>

              {/* Features */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
                <div className="flex items-start space-x-3">
                  <Shield className="h-6 w-6 text-blue-300 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold">Proteção</h3>
                    <p className="text-sm text-gray-200">Dados seguros</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Lock className="h-6 w-6 text-blue-300 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold">Compliance</h3>
                    <p className="text-sm text-gray-200">Regulamentação</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Zap className="h-6 w-6 text-blue-300 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold">Inovação</h3>
                    <p className="text-sm text-gray-200">Tech + Law</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Nossos Serviços
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Atuação estratégica e multidisciplinar, com sólida base técnica e foco em proteção de dados, conformidade regulatória e segurança jurídica, tanto no contencioso quanto na esfera consultiva.
            </p>
          </div>

          {/* Main Services Grid */}
          <div className="space-y-12">
            {/* Direito do Consumidor */}
            <div className="bg-white p-8 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Direito do Consumidor</h3>
              <p className="text-gray-700 mb-6">
                Representação em demandas judiciais e administrativas, com ênfase na reparação integral de danos e na responsabilização de fornecedores.
              </p>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="font-semibold text-gray-900 mb-3">Principais atuações:</p>
                <ul className="space-y-2 text-gray-700">
                  <li>• Indenizações por danos morais e materiais</li>
                  <li>• Cobranças indevidas e repetição de indébito</li>
                  <li>• Litígios envolvendo instituições financeiras</li>
                  <li>• Problemas com telefonia, internet e serviços essenciais</li>
                  <li>• Atrasos e cancelamentos de voos</li>
                </ul>
              </div>
            </div>

            {/* Direito do Trabalho */}
            <div className="bg-white p-8 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Direito do Trabalho</h3>
              <p className="text-gray-700 mb-6">
                Atuação técnica em demandas trabalhistas, tanto na defesa de direitos do empregado quanto na assessoria preventiva a empregadores.
              </p>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="font-semibold text-gray-900 mb-3">Principais atuações:</p>
                <ul className="space-y-2 text-gray-700">
                  <li>• Verbas rescisórias (férias, 13º salário, FGTS)</li>
                  <li>• Reconhecimento de vínculo empregatício</li>
                  <li>• Horas extras e adicionais legais</li>
                  <li>• Indenizações por assédio ou condições inadequadas de trabalho</li>
                </ul>
              </div>
            </div>

            {/* Direito Civil – Família e Sucessões */}
            <div className="bg-white p-8 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Direito Civil – Família e Sucessões</h3>
              <p className="text-gray-700 mb-6">
                Assessoria jurídica em questões patrimoniais e familiares, com condução estratégica e sensível às especificidades de cada caso.
              </p>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="font-semibold text-gray-900 mb-3">Principais atuações:</p>
                <ul className="space-y-2 text-gray-700">
                  <li>• Divórcios consensuais e litigiosos</li>
                  <li>• Pensão alimentícia</li>
                  <li>• Guarda e regulamentação de convivência</li>
                  <li>• Inventários judiciais e extrajudiciais</li>
                </ul>
              </div>
            </div>

            {/* Direito Previdenciário */}
            <div className="bg-white p-8 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Direito Previdenciário</h3>
              <p className="text-gray-700 mb-6">
                Atuação perante o INSS e a Justiça Federal, com foco na correta concessão e revisão de benefícios.
              </p>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="font-semibold text-gray-900 mb-3">Principais atuações:</p>
                <ul className="space-y-2 text-gray-700">
                  <li>• Aposentadorias</li>
                  <li>• Auxílio-doença</li>
                  <li>• Revisões de benefícios</li>
                  <li>• Benefício de Prestação Continuada (BPC/LOAS)</li>
                </ul>
              </div>
            </div>

            {/* Direito Digital, Tecnologia e Compliance */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-xl border border-blue-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Direito Digital, Tecnologia e Compliance</h3>
              <p className="text-gray-700 mb-8">
                Estrutura especializada para atender empresas e profissionais que operam em ambiente digital e necessitam de governança jurídica sólida.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Direito Contratual */}
                <div className="bg-white p-6 rounded-lg border border-blue-200">
                  <h4 className="text-lg font-bold text-gray-900 mb-3">Direito Contratual</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Elaboração e revisão de contratos</li>
                    <li>• Criação de Políticas Internas e Políticas de Privacidade</li>
                    <li>• Estruturação de Programas de Compliance</li>
                    <li>• Adequação à LGPD</li>
                  </ul>
                </div>

                {/* Prevenção à Fraudes */}
                <div className="bg-white p-6 rounded-lg border border-blue-200">
                  <h4 className="text-lg font-bold text-gray-900 mb-3">Prevenção à Fraudes</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Investigação forense</li>
                    <li>• Coleta, preservação e análise de provas digitais</li>
                    <li>• Estruturação de cadeia de custódia</li>
                  </ul>
                </div>

                {/* LGPD & Compliance */}
                <div className="bg-white p-6 rounded-lg border border-blue-200">
                  <h4 className="text-lg font-bold text-gray-900 mb-3">LGPD & Compliance</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Implementação de programas de conformidade</li>
                    <li>• Auditorias e diagnóstico de risco</li>
                    <li>• Mapeamento de dados e governança informacional</li>
                  </ul>
                </div>

                {/* Cibersegurança Jurídica */}
                <div className="bg-white p-6 rounded-lg border border-blue-200">
                  <h4 className="text-lg font-bold text-gray-900 mb-3">Cibersegurança Jurídica</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Estratégias legais de prevenção a incidentes</li>
                    <li>• Resposta jurídica a vazamentos de dados</li>
                    <li>• Mitigação de riscos regulatórios</li>
                  </ul>
                </div>

                {/* Contratos Digitais */}
                <div className="bg-white p-6 rounded-lg border border-blue-200">
                  <h4 className="text-lg font-bold text-gray-900 mb-3">Contratos Digitais</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Elaboração de contratos SaaS</li>
                    <li>• Estruturação de termos de uso e licenças</li>
                    <li>• Modelagem contratual para produtos digitais</li>
                  </ul>
                </div>

                {/* Blockchain & Web3 */}
                <div className="bg-white p-6 rounded-lg border border-blue-200">
                  <h4 className="text-lg font-bold text-gray-900 mb-3">Blockchain & Web3</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Consultoria jurídica em criptoativos</li>
                    <li>• Estruturação de projetos descentralizados</li>
                    <li>• Análise regulatória de ativos digitais</li>
                  </ul>
                </div>

                {/* IA Regulamentada */}
                <div className="bg-white p-6 rounded-lg border border-blue-200">
                  <h4 className="text-lg font-bold text-gray-900 mb-3">IA Regulamentada</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Avaliação de riscos jurídicos em sistemas de IA</li>
                    <li>• Conformidade com marcos regulatórios</li>
                    <li>• Governança algorítmica e responsabilidade civil</li>
                  </ul>
                </div>

                {/* Perícia Digital */}
                <div className="bg-white p-6 rounded-lg border border-blue-200">
                  <h4 className="text-lg font-bold text-gray-900 mb-3">Perícia Digital</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Produção de prova técnica</li>
                    <li>• Análise forense de dispositivos e sistemas</li>
                    <li>• Suporte técnico-jurídico em processos judiciais</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Pronto para Proteger Seus Direitos?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Entre em contato conosco para uma consulta sobre suas necessidades jurídicas
          </p>
          <Button
            size="lg"
            className="bg-white text-blue-600 hover:bg-gray-100 shadow-lg"
          >
            Agende uma Consulta
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-white font-bold mb-4">Direito Digital</h3>
              <p className="text-sm">Soluções jurídicas para o mundo digital</p>
            </div>
            <div>
              <h3 className="text-white font-bold mb-4">Serviços</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Direito Digital</a></li>
                <li><a href="#" className="hover:text-white transition">Compliance</a></li>
                <li><a href="#" className="hover:text-white transition">Cibersegurança</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-bold mb-4">Sobre</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Quem Somos</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
                <li><a href="#" className="hover:text-white transition">Contato</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-bold mb-4">Legal</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Privacidade</a></li>
                <li><a href="#" className="hover:text-white transition">Termos</a></li>
                <li><a href="#" className="hover:text-white transition">Cookies</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>&copy; 2026 Direito Digital. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes hologramPulse {
          0%, 100% {
            opacity: 0.3;
            box-shadow: 0 0 10px rgba(59, 130, 246, 0.3), inset 0 0 10px rgba(59, 130, 246, 0.2);
          }
          50% {
            opacity: 0.6;
            box-shadow: 0 0 30px rgba(59, 130, 246, 0.6), inset 0 0 20px rgba(59, 130, 246, 0.4);
          }
        }

        @keyframes airshipFloat {
          0%, 100% {
            transform: translateX(0) translateY(0px);
            opacity: 0.4;
          }
          25% {
            transform: translateX(20px) translateY(-10px);
            opacity: 0.6;
          }
          50% {
            transform: translateX(40px) translateY(0px);
            opacity: 0.8;
          }
          75% {
            transform: translateX(20px) translateY(10px);
            opacity: 0.6;
          }
        }

        .animate-hologram-pulse {
          animation: hologramPulse 3s ease-in-out infinite;
        }

        .animate-airship-float {
          animation: airshipFloat 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
