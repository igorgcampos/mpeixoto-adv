import React from 'react';
import logoMpMain from '../../assets/logo_mp_main.png';

const Footer = () => {
  return (
    <footer className="bg-background border-t py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-primary/10 p-2 rounded-lg">
                <img src={logoMpMain} alt="MPeixoto Advogados" className="h-8 w-auto" />
              </div>
              <span className="text-2xl font-bold text-primary">MPeixoto Advogados</span>
            </div>
            <p className="text-muted-foreground mb-4">
              MPeixoto Advogados - Escritório especializado em soluções jurídicas completas e personalizadas para empresas e pessoas físicas.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Serviços</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>Direito Trabalhista</li>
              <li>Direito Tributário</li>
              <li>Direito de Família</li>
              <li>Direito do Consumidor</li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Empresa</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>Sobre Nós</li>
              <li>Nossa Equipe</li>
              <li>Casos de Sucesso</li>
              <li>Blog</li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Contato</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>(21) 2210-5300</li>
              <li>(21) 99999-9999</li>
              <li>contato@mpeixotoadvogados.com.br</li>
              <li>Rua do Mercado, 11 - 16º andar</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t mt-8 pt-8 text-center text-muted-foreground">
          <p>&copy; 2024 MPeixoto Advogados. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;