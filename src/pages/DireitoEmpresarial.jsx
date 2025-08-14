import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { ArrowRight, Phone, Mail, Building, Briefcase, CheckCircle, Users, FileText } from 'lucide-react';
import Footer from '../components/layout/Footer';
import heroBackground1 from '../assets/hero_background_1.jpg';

const DireitoEmpresarial = () => {
  const services = [
    {
      title: "Constituição de Empresas",
      description: "Assessoria completa na abertura e estruturação jurídica de empresas de todos os portes.",
      details: "Definição do tipo societário mais adequado, elaboração de contratos sociais, registro na Junta Comercial e demais órgãos competentes."
    },
    {
      title: "Contratos Empresariais",
      description: "Elaboração e revisão de contratos comerciais, parcerias e acordos empresariais.",
      details: "Contratos de fornecimento, distribuição, franquia, joint ventures, fusões e aquisições com segurança jurídica total."
    },
    {
      title: "Compliance Corporativo",
      description: "Implementação de programas de conformidade e governança corporativa.",
      details: "Desenvolvimento de políticas internas, códigos de conduta e procedimentos para mitigar riscos legais e reputacionais."
    }
  ];

  const areas = [
    {
      title: "Societário",
      description: "Alterações contratuais, entrada e saída de sócios",
      icon: Users
    },
    {
      title: "Contratos",
      description: "Elaboração e negociação de contratos comerciais",
      icon: FileText
    },
    {
      title: "M&A",
      description: "Fusões, aquisições e reestruturações societárias",
      icon: Building
    },
    {
      title: "Compliance",
      description: "Programas de conformidade e governança",
      icon: Briefcase
    }
  ];

  const expertise = [
    "Abertura e fechamento de empresas",
    "Alterações de contratos sociais",
    "Due diligence empresarial",
    "Contratos de distribuição e franquia",
    "Reorganização societária",
    "Resolução de conflitos societários",
    "Propriedade intelectual empresarial",
    "Contratos internacionais"
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-br from-blue-600 to-indigo-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={heroBackground1} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <Badge className="mb-4 bg-white/20 text-white" variant="secondary">
              Soluções Corporativas
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-bold mb-8">
              Direito Empresarial
            </h1>
            <p className="text-xl text-white/90 mb-8 leading-relaxed max-w-2xl mx-auto">
              Assessoria jurídica especializada para empresas, desde a constituição 
              até operações complexas de M&A e compliance corporativo
            </p>
          </motion.div>
        </div>
      </section>

      {/* Areas Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Principais Áreas de Atuação
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {areas.map((area, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center p-6 border rounded-lg hover:shadow-lg transition-shadow duration-300"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <area.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{area.title}</h3>
                <p className="text-muted-foreground text-sm">{area.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Details */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Nossos Serviços Empresariais
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Soluções jurídicas completas para empresas de todos os segmentos e portes
            </p>
          </motion.div>

          <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <CardTitle className="text-xl text-primary">{service.title}</CardTitle>
                    <CardDescription className="text-base">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {service.details}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-8">
                Experiência Empresarial Consolidada
              </h2>
              
              <div className="space-y-4">
                {expertise.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-center space-x-3"
                  >
                    <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0" />
                    <span className="text-foreground">{item}</span>
                  </motion.div>
                ))}
              </div>
              
              <div className="mt-8">
                <Button size="lg">
                  Consultoria Empresarial
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-lg">
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  Parceiro Estratégico do Seu Negócio
                </h3>
                <p className="text-muted-foreground mb-6">
                  Oferecemos assessoria jurídica estratégica para empresas que buscam 
                  crescimento sustentável e conformidade legal em todas as suas operações.
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Building className="h-5 w-5 text-blue-600" />
                    <span className="text-foreground">Empresas de todos os portes</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Briefcase className="h-5 w-5 text-blue-600" />
                    <span className="text-foreground">Assessoria preventiva e contenciosa</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Users className="h-5 w-5 text-blue-600" />
                    <span className="text-foreground">Equipe multidisciplinar</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto"
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Sua Empresa Precisa de Assessoria Jurídica?
            </h2>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              Conte com nossa experiência para estruturar, proteger e fazer crescer seu negócio 
              com total segurança jurídica.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-white/90">
                Diagnóstico Empresarial
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                <Phone className="mr-2 h-5 w-5" />
                (21) 99999-9999
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default DireitoEmpresarial;