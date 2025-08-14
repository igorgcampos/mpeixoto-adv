import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { ArrowRight, Phone, MapPin, Mail, Clock, Calculator, Shield, CheckCircle, TrendingUp } from 'lucide-react';
import Footer from '../components/layout/Footer';
import heroBackground1 from '../assets/hero_background_1.jpg';

const DireitoTributario = () => {
  const services = [
    {
      title: "Planejamento Tributário",
      description: "Estratégias personalizadas para otimizar a carga tributária de empresas e pessoas físicas.",
      details: "Análise detalhada da situação fiscal para identificar oportunidades de economia legal de impostos através de estruturações tributárias eficientes."
    },
    {
      title: "Defesa Fiscal",
      description: "Representação em processos administrativos e judiciais envolvendo questões tributárias.",
      details: "Defesa especializada em autuações fiscais, auto de infração, processos de execução fiscal e recursos administrativos."
    },
    {
      title: "Recuperação de Créditos Tributários",
      description: "Identificação e recuperação de valores pagos indevidamente ou a maior ao fisco.",
      details: "Análise de recolhimentos e identificação de créditos para compensação ou restituição, incluindo precatórios."
    }
  ];

  const expertise = [
    "Consultoria em tributos federais, estaduais e municipais",
    "Revisão de auto de infração e notificações fiscais", 
    "Mandado de segurança tributário",
    "Parcelamento de débitos fiscais",
    "Consultoria em ICMS, IPI, PIS/COFINS",
    "Imposto de Renda Pessoa Física e Jurídica"
  ];

  const benefits = [
    {
      title: "Redução da Carga Tributária",
      description: "Estratégias legais para diminuir o pagamento de impostos",
      icon: TrendingUp
    },
    {
      title: "Conformidade Fiscal",
      description: "Garantia de cumprimento das obrigações tributárias",
      icon: Shield
    },
    {
      title: "Assessoria Especializada",
      description: "Acompanhamento contínuo das mudanças na legislação",
      icon: Calculator
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-br from-green-600 to-blue-600 text-white relative overflow-hidden">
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
              Otimização Fiscal
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-bold mb-8">
              Direito Tributário
            </h1>
            <p className="text-xl text-white/90 mb-8 leading-relaxed max-w-2xl mx-auto">
              Soluções estratégicas em tributação para empresas e pessoas físicas, 
              com foco na otimização fiscal e conformidade legal
            </p>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Por que escolher nossa assessoria tributária?
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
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
              Nossos Serviços Tributários
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Assessoria completa em direito tributário para otimizar sua situação fiscal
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
                Nossa Expertise Tributária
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
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                    <span className="text-foreground">{item}</span>
                  </motion.div>
                ))}
              </div>
              
              <div className="mt-8">
                <Button size="lg">
                  Consulta Tributária
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="bg-gradient-to-br from-green-50 to-blue-50 p-8 rounded-lg">
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  Economia Tributária Comprovada
                </h3>
                <p className="text-muted-foreground mb-6">
                  Nossa assessoria tributária tem histórico comprovado de redução significativa 
                  na carga tributária de nossos clientes, sempre dentro da legalidade.
                </p>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-white rounded-lg">
                    <div className="text-2xl font-bold text-green-600">30%</div>
                    <div className="text-sm text-muted-foreground">Redução média de impostos</div>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">100%</div>
                    <div className="text-sm text-muted-foreground">Conformidade legal</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                Precisa de Consultoria Tributária?
              </h2>
              <p className="text-xl text-primary-foreground/80 mb-8 leading-relaxed">
                Nossa equipe especializada está pronta para otimizar sua situação tributária 
                e garantir conformidade fiscal total.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
                  Análise Fiscal Gratuita
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
                  <Phone className="mr-2 h-5 w-5" />
                  (21) 99999-9999
                </Button>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Card className="bg-background text-foreground">
                <CardHeader>
                  <CardTitle className="text-2xl">Contato Tributário</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <Calculator className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold">Consultoria Especializada</div>
                      <div className="text-muted-foreground">Análise personalizada da sua situação tributária</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <Phone className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold">Atendimento Rápido</div>
                      <div className="text-muted-foreground">(21) 99999-9999 (WhatsApp)</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <Mail className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold">E-mail</div>
                      <div className="text-muted-foreground">tributario@mpeixotoadvogados.com.br</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default DireitoTributario;