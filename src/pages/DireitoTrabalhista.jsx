import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { ArrowRight, Phone, Mail, Users, Shield, CheckCircle, Briefcase, Scale, FileText } from 'lucide-react';
import Footer from '../components/layout/Footer';
import heroBackground1 from '../assets/hero_background_1.jpg';

const DireitoTrabalhista = () => {
  const services = [
    {
      title: "Ações Trabalhistas",
      description: "Defesa em processos judiciais trabalhistas e representação em audiências.",
      details: "Acompanhamento completo de ações de verbas rescisórias, horas extras, adicional de insalubridade, periculosidade e demais direitos trabalhistas."
    },
    {
      title: "Consultoria Preventiva",
      description: "Orientação empresarial para prevenir problemas trabalhistas futuros.",
      details: "Análise de contratos de trabalho, políticas internas, adequação às normas regulamentadoras e estruturação de departamento pessoal."
    },
    {
      title: "Acordos e Negociações",
      description: "Mediação e elaboração de acordos trabalhistas vantajosos para ambas as partes.",
      details: "Negociações coletivas, acordos de compensação de jornada, PLR e estruturação de benefícios trabalhistas."
    }
  ];

  const areas = [
    {
      title: "Empregado",
      description: "Defesa dos direitos dos trabalhadores",
      icon: Users
    },
    {
      title: "Empregador",
      description: "Consultoria e defesa empresarial",
      icon: Briefcase
    },
    {
      title: "Sindicatos",
      description: "Assessoria a entidades sindicais",
      icon: Scale
    },
    {
      title: "Compliance",
      description: "Adequação às normas trabalhistas",
      icon: Shield
    }
  ];

  const expertise = [
    "Verbas rescisórias e indenizações",
    "Horas extras e adicional noturno",
    "Insalubridade e periculosidade",
    "Assédio moral e discriminação",
    "Estabilidade e reintegração",
    "Terceirização e quarteirização",
    "Teletrabalho e home office",
    "Normas regulamentadoras (NRs)"
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-br from-red-600 to-orange-600 text-white relative overflow-hidden">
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
              Direitos Trabalhistas
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-bold mb-8">
              Direito Trabalhista
            </h1>
            <p className="text-xl text-white/90 mb-8 leading-relaxed max-w-2xl mx-auto">
              Defesa especializada dos direitos trabalhistas para empregados e consultoria 
              preventiva para empregadores em todas as esferas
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
              Áreas de Atuação Trabalhista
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
              Nossos Serviços Trabalhistas
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Assessoria completa em direito do trabalho para garantir seus direitos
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
                Experiência em Direito do Trabalho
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
                    <CheckCircle className="h-5 w-5 text-red-600 flex-shrink-0" />
                    <span className="text-foreground">{item}</span>
                  </motion.div>
                ))}
              </div>
              
              <div className="mt-8">
                <Button size="lg">
                  Consultoria Trabalhista
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="bg-gradient-to-br from-red-50 to-orange-50 p-8 rounded-lg">
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  Proteção Integral dos Direitos Trabalhistas
                </h3>
                <p className="text-muted-foreground mb-6">
                  Atuamos na defesa dos direitos dos trabalhadores e oferecemos consultoria 
                  preventiva para empregadores, sempre buscando soluções equilibradas e justas.
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Users className="h-5 w-5 text-red-600" />
                    <span className="text-foreground">Defesa do trabalhador</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Briefcase className="h-5 w-5 text-red-600" />
                    <span className="text-foreground">Consultoria empresarial</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <FileText className="h-5 w-5 text-red-600" />
                    <span className="text-foreground">Contratos e acordos</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-red-600 to-orange-600 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto"
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Seus Direitos Trabalhistas Estão Sendo Respeitados?
            </h2>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              Nossa equipe especializada está pronta para defender seus direitos trabalhistas 
              ou orientar sua empresa na gestão de pessoas.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="bg-white text-red-600 hover:bg-white/90">
                Análise do Caso
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-red-600">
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

export default DireitoTrabalhista;