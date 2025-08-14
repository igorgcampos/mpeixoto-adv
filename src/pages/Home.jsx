import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { 
  Scale, 
  Shield, 
  Users, 
  Phone, 
  Mail, 
  MapPin, 
  Clock,
  CheckCircle,
  Star,
  ArrowRight
} from 'lucide-react';
import { motion } from 'framer-motion';
import Footer from '../components/layout/Footer';

import logoMpMain from '../assets/logo_mp_main.png';
import heroVideo from '../assets/hero_video.mp4';
import heroBackground1 from '../assets/hero_background_1.jpg';
import officeImage1 from '../assets/office_image_1.jpg';
import serviceCard1 from '../assets/service_card_1.jpg';
import counterIcon1 from '../assets/counter_icon_1.png';
import counterIcon2 from '../assets/counter_icon_2.png';
import counterIcon3 from '../assets/counter_icon_3.png';
import counterIcon4 from '../assets/counter_icon_4.png';
import requestIcon1 from '../assets/request_icon_1.png';
import requestIcon2 from '../assets/request_icon_2.png';
import aboutBackground from '../assets/about_background.png';

const Home = () => {
  const services = [
    {
      icon: Scale,
      title: "Direito Trabalhista",
      description: "Atuamos na esfera preventiva e contenciosa, com foco na eliminação ou mitigação dos riscos trabalhistas, garantindo tranquilidade e segurança para nossos clientes.",
      features: ["Consultoria preventiva", "Defesa em processos", "Negociação sindical", "Compliance trabalhista"]
    },
    {
      icon: Shield,
      title: "Direito Tributário",
      description: "Uma assessoria tributária eficiente pode beneficiar empresas e pessoas físicas, otimizando suas obrigações fiscais e financeiras com estratégias personalizadas.",
      features: ["Planejamento tributário", "Defesa fiscal", "Recuperação de créditos", "Consultoria fiscal"]
    },
    {
      icon: Users,
      title: "Direito de Família",
      description: "O Direito de Família aborda questões legais relacionadas a casamento, divórcio, guarda de filhos, pensão alimentícia e outros aspectos das relações familiares.",
      features: ["Divórcio consensual", "Guarda de filhos", "Pensão alimentícia", "Inventário e partilha"]
    },
    {
      icon: CheckCircle,
      title: "Direito do Consumidor",
      description: "Proteção integral dos direitos do consumidor, com atuação especializada em relações de consumo e defesa contra práticas abusivas.",
      features: ["Defesa do consumidor", "Indenizações", "Contratos abusivos", "Recall de produtos"]
    }
  ];

  const stats = [
    { number: "500+", label: "Casos Resolvidos", icon: counterIcon1 },
    { number: "15+", label: "Anos de Experiência", icon: counterIcon2 },
    { number: "50+", label: "Clientes Satisfeitos", icon: counterIcon3 },
    { number: "98%", label: "Taxa de Sucesso", icon: counterIcon4 }
  ];

  const testimonials = [
    {
      name: "Maria Silva",
      role: "Empresária",
      content: "Excelente atendimento e resultados excepcionais. O escritório resolveu minha questão trabalhista com muita competência.",
      rating: 5
    },
    {
      name: "João Santos",
      role: "Contador",
      content: "Profissionais altamente qualificados. A consultoria tributária me ajudou a economizar milhares em impostos.",
      rating: 5
    },
    {
      name: "Ana Costa",
      role: "Médica",
      content: "Atendimento humanizado e eficiente. Recomendo para qualquer questão jurídica familiar.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section id="home" className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10" />
        <div className="container mx-auto px-4 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Badge className="mb-4" variant="secondary">
                Mais de 15 anos de experiência
              </Badge>
              <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6">
                Abordagem <span className="text-accent">Especializada</span>,
                <br />
                Advogados <span className="text-primary">Dedicados</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                O escritório M.Peixoto Advogados Associados conta com profissionais de experiência consolidada há mais de 15 anos. 
                Com atividades jurídicas preventivas e contenciosas voltadas para empresas e pessoas físicas, 
                atuamos com agilidade e eficiência. Nosso propósito é solucionar rapidamente os problemas e questionamentos trazidos
                pelos nossos clientes
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="text-lg px-8">
                  Consulta Gratuita
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button variant="outline" size="lg" className="text-lg px-8">
                  <Phone className="mr-2 h-5 w-5" />
                  (21) 99999-9999
                </Button>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <video 
                  autoPlay 
                  loop 
                  muted 
                  playsInline 
                  className="w-full h-[500px] object-cover"
                >
                  <source src={heroVideo} type="video/mp4" />
                  <img 
                    src={heroBackground1} 
                    alt="Escritório MPeixoto Advogados" 
                    className="w-full h-[500px] object-cover"
                  />
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-primary opacity-90" />
        <div className="container mx-auto px-4 relative">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="mb-4 flex justify-center">
                  <div className="w-16 h-16 p-3 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-white/20 transition-colors duration-300">
                    <img src={stat.icon} alt={stat.label} className="w-8 h-8 brightness-0 invert" />
                  </div>
                </div>
                <div className="text-4xl lg:text-5xl font-bold mb-2 group-hover:scale-110 transition-transform duration-300">{stat.number}</div>
                <div className="text-primary-foreground/80 text-sm lg:text-base">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <Badge className="mb-4" variant="secondary">Nossos Serviços</Badge>
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-4">
              Áreas de Atuação
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Oferecemos soluções jurídicas completas e personalizadas para empresas e pessoas físicas, 
              com atuação preventiva e contenciosa em diversas áreas do direito.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-lg transition-all duration-300 group hover:-translate-y-2 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <CardHeader className="relative">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="p-3 bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg group-hover:from-primary/20 group-hover:to-accent/20 transition-all duration-300">
                        <service.icon className="h-8 w-8 text-primary group-hover:scale-110 transition-transform duration-300" />
                      </div>
                      <CardTitle className="text-2xl group-hover:text-primary transition-colors duration-300">{service.title}</CardTitle>
                    </div>
                    <CardDescription className="text-base leading-relaxed">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="relative">
                    <ul className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <motion.li 
                          key={featureIndex} 
                          className="flex items-center space-x-2"
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: featureIndex * 0.1 }}
                        >
                          <CheckCircle className="h-4 w-4 text-accent group-hover:text-primary transition-colors duration-300" />
                          <span className="text-sm">{feature}</span>
                        </motion.li>
                      ))}
                    </ul>
                    <div className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Button variant="outline" className="w-full">
                        Saiba Mais
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-accent/90 to-primary/90 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src={aboutBackground} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto px-4 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center lg:text-left"
            >
              <div className="flex items-center justify-center lg:justify-start mb-6">
                <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mr-4">
                  <img src={requestIcon1} alt="Consultoria" className="w-10 h-10 brightness-0 invert" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Consultoria Gratuita</h3>
                  <p className="text-white/80">Análise inicial do seu caso</p>
                </div>
              </div>
              <p className="text-lg text-white/90 mb-6">
                Oferecemos uma consulta inicial gratuita para analisar seu caso e apresentar as melhores estratégias jurídicas.
              </p>
              <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
                Agendar Consulta
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-center lg:text-left"
            >
              <div className="flex items-center justify-center lg:justify-start mb-6">
                <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mr-4">
                  <img src={requestIcon2} alt="Atendimento 24h" className="w-10 h-10 brightness-0 invert" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Atendimento Rápido</h3>
                  <p className="text-white/80">Resposta em até 24 horas</p>
                </div>
              </div>
              <p className="text-lg text-white/90 mb-6">
                Nossa equipe está preparada para dar retorno rápido às suas demandas jurídicas com total profissionalismo.
              </p>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
                Entre em Contato
                <Phone className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="grid grid-cols-2 gap-4">
                <img 
                  src={officeImage1} 
                  alt="Escritório MPeixoto" 
                  className="rounded-lg shadow-lg h-48 object-cover"
                />
                <img 
                  src={serviceCard1} 
                  alt="Serviços Jurídicos" 
                  className="rounded-lg shadow-lg h-48 object-cover mt-8"
                />
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Badge className="mb-4" variant="secondary">Sobre Nós</Badge>
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
                Experiência e Excelência em Advocacia
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                O escritório MPeixoto Advogados conta com profissionais de experiência consolidada há mais de 15 anos. 
                Com atividades jurídicas preventivas e contenciosas voltadas para empresas e pessoas físicas, 
                atuamos com agilidade e eficiência.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Nosso propósito é solucionar rapidamente os problemas e questionamentos trazidos pelos nossos clientes, 
                sempre com foco na excelência e na satisfação total.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg">
                  Conheça Nossa Equipe
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button variant="outline" size="lg">
                  Nossa História
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <Badge className="mb-4" variant="secondary">Depoimentos</Badge>
            <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-4">
              O que nossos clientes dizem
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              A satisfação dos nossos clientes é nossa maior conquista. Veja alguns depoimentos de quem confia em nosso trabalho.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full">
                  <CardContent className="p-6">
                    <div className="flex mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 text-accent fill-current" />
                      ))}
                    </div>
                    <p className="text-muted-foreground mb-6 italic">
                      "{testimonial.content}"
                    </p>
                    <div>
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Badge className="mb-4 bg-primary-foreground text-primary">Entre em Contato</Badge>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                Precisa de Ajuda Jurídica?
              </h2>
              <p className="text-xl text-primary-foreground/80 mb-8 leading-relaxed">
                Nossa equipe está pronta para atendê-lo. Entre em contato conosco e agende uma consulta gratuita 
                para discutir seu caso.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-primary-foreground/10 rounded-lg">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="font-semibold">Telefones</div>
                    <div className="text-primary-foreground/80">(21) 2210-5300</div>
                    <div className="text-primary-foreground/80">(21) 99999-9999 (WhatsApp)</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-primary-foreground/10 rounded-lg">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="font-semibold">E-mail</div>
                    <div className="text-primary-foreground/80">contato@mpeixotoadvogados.com.br</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-primary-foreground/10 rounded-lg">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="font-semibold">Endereço</div>
                    <div className="text-primary-foreground/80">Rua do Mercado, 11 - 16º andar</div>
                    <div className="text-primary-foreground/80">Centro, Rio de Janeiro - RJ</div>
                    <div className="text-primary-foreground/80">CEP: 20010-120</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-primary-foreground/10 rounded-lg">
                    <Clock className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="font-semibold">Horário de Atendimento</div>
                    <div className="text-primary-foreground/80">Segunda a Sexta: 09:00 às 18:00</div>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Card className="bg-background text-foreground">
                <CardHeader>
                  <CardTitle className="text-2xl">Solicite uma Consulta</CardTitle>
                  <CardDescription>
                    Preencha o formulário abaixo e entraremos em contato em até 24 horas.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium">Nome</label>
                      <input 
                        type="text" 
                        className="w-full mt-1 px-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="Seu nome"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Telefone</label>
                      <input 
                        type="tel" 
                        className="w-full mt-1 px-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="(21) 99999-9999"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium">E-mail</label>
                    <input 
                      type="email" 
                      className="w-full mt-1 px-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="seu@email.com"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Área de Interesse</label>
                    <select className="w-full mt-1 px-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary">
                      <option>Selecione uma área</option>
                      <option>Direito Trabalhista</option>
                      <option>Direito Tributário</option>
                      <option>Direito de Família</option>
                      <option>Direito do Consumidor</option>
                      <option>Outros</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Mensagem</label>
                    <textarea 
                      rows="4"
                      className="w-full mt-1 px-3 py-2 border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Descreva brevemente seu caso..."
                    ></textarea>
                  </div>
                  <Button className="w-full" size="lg">
                    Enviar Solicitação
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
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

export default Home;