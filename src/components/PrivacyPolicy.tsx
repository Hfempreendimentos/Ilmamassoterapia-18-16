import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const PrivacyPolicy = () => {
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
            Política de Privacidade
          </h1>
          
          <div className="prose prose-lg max-w-none">
            <h2 className="text-2xl font-semibold text-[#2b2b2b] mb-4 font-poppins">1. Informações Gerais</h2>
            <p className="text-[#6b6b6b] mb-6 font-inter leading-relaxed">
              Esta Política de Privacidade descreve como o Rai Day Massagem coleta, usa e protege as informações pessoais dos usuários de nosso site e serviços.
            </p>
            
            <h2 className="text-2xl font-semibold text-[#2b2b2b] mb-4 font-poppins">2. Informações Coletadas</h2>
            <p className="text-[#6b6b6b] mb-4 font-inter leading-relaxed">Coletamos informações quando você:</p>
            <ul className="list-disc list-inside text-[#6b6b6b] mb-6 font-inter space-y-2">
              <li>Entra em contato conosco através do WhatsApp ou e-mail</li>
              <li>Agenda um serviço de massoterapia</li>
              <li>Navega em nosso site (através de cookies e tecnologias similares)</li>
            </ul>
            
            <h2 className="text-2xl font-semibold text-[#2b2b2b] mb-4 font-poppins">3. Uso das Informações</h2>
            <p className="text-[#6b6b6b] mb-4 font-inter leading-relaxed">Utilizamos suas informações para:</p>
            <ul className="list-disc list-inside text-[#6b6b6b] mb-6 font-inter space-y-2">
              <li>Fornecer e melhorar nossos serviços de massoterapia</li>
              <li>Comunicar sobre agendamentos e serviços</li>
              <li>Responder às suas dúvidas e solicitações</li>
              <li>Melhorar a experiência do usuário em nosso site</li>
            </ul>
            
            <h2 className="text-2xl font-semibold text-[#2b2b2b] mb-4 font-poppins">4. Proteção de Dados</h2>
            <p className="text-[#6b6b6b] mb-6 font-inter leading-relaxed">
              Implementamos medidas de segurança adequadas para proteger suas informações pessoais contra acesso não autorizado, alteração, divulgação ou destruição.
            </p>
            
            <h2 className="text-2xl font-semibold text-[#2b2b2b] mb-4 font-poppins">5. Compartilhamento de Informações</h2>
            <p className="text-[#6b6b6b] mb-6 font-inter leading-relaxed">
              Não vendemos, trocamos ou transferimos suas informações pessoais para terceiros, exceto quando necessário para fornecer nossos serviços ou quando exigido por lei.
            </p>
            
            <h2 className="text-2xl font-semibold text-[#2b2b2b] mb-4 font-poppins">6. Cookies</h2>
            <p className="text-[#6b6b6b] mb-6 font-inter leading-relaxed">
              Nosso site pode usar cookies para melhorar sua experiência de navegação. Você pode configurar seu navegador para recusar cookies, mas isso pode afetar a funcionalidade do site.
            </p>
            
            <h2 className="text-2xl font-semibold text-[#2b2b2b] mb-4 font-poppins">7. Seus Direitos</h2>
            <p className="text-[#6b6b6b] mb-4 font-inter leading-relaxed">Você tem o direito de:</p>
            <ul className="list-disc list-inside text-[#6b6b6b] mb-6 font-inter space-y-2">
              <li>Acessar suas informações pessoais</li>
              <li>Corrigir informações incorretas</li>
              <li>Solicitar a exclusão de suas informações</li>
              <li>Retirar seu consentimento a qualquer momento</li>
            </ul>
            
            <h2 className="text-2xl font-semibold text-[#2b2b2b] mb-4 font-poppins">8. Contato</h2>
            <p className="text-[#6b6b6b] mb-4 font-inter leading-relaxed">Para questões sobre esta Política de Privacidade, entre em contato conosco:</p>
            <ul className="list-disc list-inside text-[#6b6b6b] mb-6 font-inter space-y-2">
              <li>E-mail: massoterapiassp@gmail.com</li>
              <li>WhatsApp: (11) 94300-2722</li>
              <li>Endereço: Alameda Santos, 1470 - Conj 411 - 4º andar, Jardim Paulista - São Paulo – SP</li>
            </ul>
            
            <h2 className="text-2xl font-semibold text-[#2b2b2b] mb-4 font-poppins">9. Alterações</h2>
            <p className="text-[#6b6b6b] mb-6 font-inter leading-relaxed">
              Esta Política de Privacidade pode ser atualizada periodicamente. Recomendamos que você revise esta página regularmente para se manter informado sobre nossas práticas de privacidade.
            </p>
            
            <p className="text-[#6b6b6b] font-inter italic text-center mt-8">
              Última atualização: Janeiro de 2025
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;