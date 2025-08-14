import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { ArrowRight, Phone, Mail, Home, Key, CheckCircle, Building, MapPin, FileText } from 'lucide-react';
import Footer from '../components/layout/Footer';
import heroBackground1 from '../assets/hero_background_1.jpg';

const DireitoImobiliario = () => {
  const services = [
    {
      title: "Compra e Venda de Imóveis",
      description: "Assessoria completa em transações imobiliárias para garantir segurança jurídica.",
      details: "Análise de documentação, elaboração de contratos, acompanhamento de financiamentos e regularização de certidões para transações seguras."
    },
    {
      title: "Locação e Administração",
      description: "Contratos de locação e gestão de relacionamento entre locadores e locatários.",
      details: "Elaboração de contratos de locação, revisão de valores, ações de despejo, cobrança e regularização de imóveis para locação."
    },
    {
      title: "Regularização Imobiliária",
      description: "Solução de problemas de documentação e registro de propriedades.",
      details: "Usucapião, retificação de área, unificação de matrículas, desmembramento e incorporação imobiliária."
    }
  ];

  const areas = [
    {
      title: "Residencial",
      description: "Imóveis residenciais e habitação",
      icon: Home
    },
    {
      title: "Comercial",
      description: "Propriedades comerciais e corporativas",
      icon: Building
    },
    {
      title: "Rural",
      description: "Propriedades rurais e agronegócio",
      icon: MapPin
    },
    {
      title: "Cartório",
      description: "Registros e cartórios imobiliários",
      icon: FileText
    }
  ];

  const expertise = [
    "Contratos de compra e venda",
    "Financiamento imobiliário e SFH",
    "Condomínios e administração predial",
    "Loteamento e incorporação",
    "Usucapião urbano e rural",
    "Ações possessórias e reivindicatórias",
    "ITBI e questões tributárias",
    "Regularização fundiária"
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-br from-purple-600 to-pink-600 text-white relative overflow-hidden">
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
              Propriedades e Patrimônio
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-bold mb-8">
              Direito Imobiliário
            </h1>
            <p className="text-xl text-white/90 mb-8 leading-relaxed max-w-2xl mx-auto">
              Assessoria jurídica especializada em transações imobiliárias, 
              regularização de propriedades e solução de conflitos patrimoniais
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
              Segmentos de Atuação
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
              Nossos Serviços Imobiliários
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Soluções completas para todas as suas necessidades imobiliárias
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
                Experiência Comprovada no Mercado Imobiliário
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
                    <CheckCircle className="h-5 w-5 text-purple-600 flex-shrink-0" />
                    <span className="text-foreground">{item}</span>
                  </motion.div>
                ))}
              </div>
              
              <div className="mt-8">
                <Button size="lg">
                  Consultoria Imobiliária
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-lg">
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  Seu Patrimônio Imobiliário em Segurança
                </h3>
                <p className="text-muted-foreground mb-6">
                  Oferecemos assessoria jurídica completa para proteger seus investimentos 
                  imobiliários e garantir que todas as transações sejam realizadas com total segurança.
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Key className="h-5 w-5 text-purple-600" />
                    <span className="text-foreground">Transações seguras</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Home className="h-5 w-5 text-purple-600" />
                    <span className="text-foreground">Regularização de propriedades</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Building className="h-5 w-5 text-purple-600" />
                    <span className="text-foreground">Assessoria em investimentos</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto"
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Precisa de Assessoria Imobiliária?
            </h2>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              Proteja seu patrimônio e realize negócios imobiliários com total segurança jurídica. 
              Nossa equipe está pronta para atendê-lo.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="bg-white text-purple-600 hover:bg-white/90">
                Análise Imobiliária
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-purple-600">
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

export default DireitoImobiliario;