import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const TermsOfUse = () => {
  return (
    <div className="min-h-screen bg-[#fffaf7] pt-32 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link 
            to="/" 
            className="inline-flex items-center space-x-2 bg-[#f4c8af] text-[#2b2b2b] px-6 py-3 rounded-full hover:bg-[#e9b79b] transition-colors duration-300 font-medium"
          >
            <ArrowLeft size={20} />
            <span>Voltar ao Site</span>
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 md:p-12">
          <h1 className="text-4xl font-bold text-[#f4c8af] mb-8 font-titulos text-center">
            Termos de Uso
          </h1>
          
          <div className="prose prose-lg max-w-none">
            <h2 className="text-2xl font-semibold text-[#2b2b2b] mb-4 font-poppins">1. Aceitação dos Termos</h2>
            <p className="text-[#6b6b6b] mb-6 font-inter leading-relaxed">
              Ao acessar e usar o site do Rai Day Massagem, você concorda em cumprir e estar vinculado a estes Termos de Uso. Se você não concordar com qualquer parte destes termos, não deve usar nosso site ou serviços.
            </p>
            
            <h2 className="text-2xl font-semibold text-[#2b2b2b] mb-4 font-poppins">2. Descrição dos Serviços</h2>
            <p className="text-[#6b6b6b] mb-4 font-inter leading-relaxed">O Rai Day Massagem oferece serviços de massoterapia, incluindo mas não limitado a:</p>
            <ul className="list-disc list-inside text-[#6b6b6b] mb-6 font-inter space-y-2">
              <li>Massagem terapêutica e relaxante</li>
              <li>Tui-ná cervicalgia e lombalgia</li>
              <li>Reflexologia podal</li>
              <li>Liberação miofascial</li>
              <li>Shiatsu</li>
              <li>Massagem desportiva</li>
            </ul>
            
            <h2 className="text-2xl font-semibold text-[#2b2b2b] mb-4 font-poppins">3. Agendamentos e Cancelamentos</h2>
            <ul className="list-disc list-inside text-[#6b6b6b] mb-6 font-inter space-y-2">
              <li>Os agendamentos devem ser feitos através do WhatsApp ou telefone</li>
              <li>Cancelamentos devem ser comunicados com pelo menos 2 horas de antecedência</li>
              <li>Não comparecimento sem aviso prévio pode resultar em cobrança da sessão</li>
            </ul>
            
            <h2 className="text-2xl font-semibold text-[#2b2b2b] mb-4 font-poppins">4. Responsabilidades do Cliente</h2>
            <p className="text-[#6b6b6b] mb-4 font-inter leading-relaxed">O cliente deve:</p>
            <ul className="list-disc list-inside text-[#6b6b6b] mb-6 font-inter space-y-2">
              <li>Fornecer informações precisas sobre seu estado de saúde</li>
              <li>Informar sobre condições médicas, lesões ou medicamentos</li>
              <li>Chegar pontualmente aos agendamentos</li>
              <li>Respeitar as normas do estabelecimento</li>
            </ul>
            
            <h2 className="text-2xl font-semibold text-[#2b2b2b] mb-4 font-poppins">5. Limitações de Responsabilidade</h2>
            <ul className="list-disc list-inside text-[#6b6b6b] mb-6 font-inter space-y-2">
              <li>Os serviços de massoterapia não substituem tratamento médico</li>
              <li>Recomendamos consultar um médico antes de iniciar qualquer terapia</li>
              <li>O Rai Day Massagem não se responsabiliza por reações adversas não comunicadas previamente</li>
            </ul>
            
            <h2 className="text-2xl font-semibold text-[#2b2b2b] mb-4 font-poppins">6. Propriedade Intelectual</h2>
            <p className="text-[#6b6b6b] mb-6 font-inter leading-relaxed">
              Todo o conteúdo deste site, incluindo textos, imagens, logos e design, é propriedade do Rai Day Massagem e está protegido por leis de direitos autorais.
            </p>
            
            <h2 className="text-2xl font-semibold text-[#2b2b2b] mb-4 font-poppins">7. Privacidade</h2>
            <p className="text-[#6b6b6b] mb-6 font-inter leading-relaxed">
              O uso de suas informações pessoais é regido por nossa Política de Privacidade, que faz parte integrante destes Termos de Uso.
            </p>
            
            <h2 className="text-2xl font-semibold text-[#2b2b2b] mb-4 font-poppins">8. Modificações dos Termos</h2>
            <p className="text-[#6b6b6b] mb-6 font-inter leading-relaxed">
              Reservamo-nos o direito de modificar estes Termos de Uso a qualquer momento. As alterações entrarão em vigor imediatamente após a publicação no site.
            </p>
            
            <h2 className="text-2xl font-semibold text-[#2b2b2b] mb-4 font-poppins">9. Lei Aplicável</h2>
            <p className="text-[#6b6b6b] mb-6 font-inter leading-relaxed">
              Estes Termos de Uso são regidos pelas leis brasileiras. Qualquer disputa será resolvida nos tribunais competentes de São Paulo, SP.
            </p>
            
            <h2 className="text-2xl font-semibold text-[#2b2b2b] mb-4 font-poppins">10. Contato</h2>
            <p className="text-[#6b6b6b] mb-4 font-inter leading-relaxed">Para questões sobre estes Termos de Uso, entre em contato conosco:</p>
            <ul className="list-disc list-inside text-[#6b6b6b] mb-6 font-inter space-y-2">
              <li>E-mail: massoterapiassp@gmail.com</li>
              <li>WhatsApp: (11) 94300-2722</li>
              <li>Endereço: Alameda Santos, 1470 - Conj 411 - 4º andar, Jardim Paulista - São Paulo – SP</li>
            </ul>
            
            <p className="text-[#6b6b6b] font-inter italic text-center mt-8">
              Última atualização: Janeiro de 2025
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsOfUse;