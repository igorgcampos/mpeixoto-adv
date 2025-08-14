import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { ArrowRight, Phone, MapPin, Mail, Clock, Scale, Shield, CheckCircle } from 'lucide-react';
import Footer from '../components/layout/Footer';
import heroBackground1 from '../assets/hero_background_1.jpg';

const DireitoCivil = () => {
  const services = [
    {
      title: "Responsabilidade Civil",
      description: "Estamos comprometidos em ajudar nossos clientes a entender e lidar com questões que envolvem responsabilidade por atos e danos.",
      details: "Isso abrange desde acidentes de trânsito até responsabilidade contratual e extracontratual. Estamos preparados para representar seus interesses de maneira eficaz, seja na negociação de acordos ou no contencioso, com o objetivo de garantir que seus direitos estejam protegidos."
    },
    {
      title: "Adimplemento e Inadimplemento Contratual", 
      description: "Lidamos com adimplemento (cumprimento) e inadimplemento (descumprimento) de obrigações contratuais.",
      details: "Nossa equipe especializada está pronta para orientá-lo em todas as etapas de transações contratuais. Seja na elaboração, revisão ou execução de contratos, trabalhamos para garantir que seus acordos sejam justos e eficazes. Quando surgem disputas contratuais, oferecemos representação sólida para proteger seus interesses e buscar resoluções justas."
    },
    {
      title: "Validade e Invalidade de Negócios Jurídicos",
      description: "Orientamos nossos clientes na avaliação da legalidade e eficácia de seus acordos e transações.",
      details: "Nossa equipe está comprometida em garantir que seus negócios sejam juridicamente válidos, evitando futuros litígios relacionados à validade."
    }
  ];

  const preventiveServices = [
    {
      title: "Orientação Jurídica para Evitar Conflitos",
      description: "Nossa missão é ajudar nossos clientes a evitar conflitos. Oferecemos orientação jurídica especializada para garantir que suas ações estejam em conformidade com a lei.",
      details: "Isso inclui revisão e elaboração de documentos, consultas sobre decisões de negócios e aconselhamento para cumprir as regulamentações. Estamos aqui para ajudar a manter sua jornada empresarial suave e livre de complicações legais."
    },
    {
      title: "Decisões Informadas para um Futuro Sólido",
      description: "Tomar decisões informadas é essencial em qualquer área do Direito Civil. Oferecemos suporte consultivo que permite que nossos clientes façam escolhas embasadas.",
      details: "Seja em questões contratuais, transações imobiliárias ou conformidade regulatória, nossa equipe está pronta para fornecer insights jurídicos que ajudarão você a tomar decisões estratégicas e evitar armadilhas legais."
    },
    {
      title: "Proteção Abrangente para Seus Interesses",
      description: "Nossa abordagem consultiva abrange todas as áreas do Direito Civil para garantir que seus interesses estejam totalmente protegidos.",
      details: "Desde a negociação de contratos comerciais até a resolução de disputas, nosso compromisso é proporcionar aconselhamento jurídico que o ajudará a alcançar seus objetivos e evitar desafios legais imprevistos."
    }
  ];

  const expertise = [
    "Responsabilidade civil",
    "Elaboração e revisão de contratos", 
    "Direitos e danos materiais e imateriais",
    "Validade e invalidade de negócios jurídicos",
    "Parcerias civis"
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-br from-primary to-accent text-white relative overflow-hidden">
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
              Experiência em
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-bold mb-8">
              Direito Civil
            </h1>
            <p className="text-xl text-white/90 mb-8 leading-relaxed max-w-2xl mx-auto">
              Protegendo seus interesses com expertise jurídica abrangente em todas as áreas do Direito Civil
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Service Description */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative">
                <img 
                  src={heroBackground1} 
                  alt="Direito Civil" 
                  className="w-full h-[400px] object-cover rounded-lg shadow-lg"
                />
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Scale className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-3xl font-bold text-foreground">
                  Direito Civil: Protegendo Seus Interesses
                </h2>
              </div>
              
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Nossa atuação abrange uma ampla variedade de relações e negócios jurídicos relacionados ao Direito Civil. 
                Isso inclui responsabilidade civil, adimplemento e inadimplemento de obrigações contratuais, validade e 
                invalidade de negócios jurídicos, elaboração e revisão de contratos, direitos e danos materiais e imateriais.
              </p>
              
              <Button size="lg" className="mb-8">
                Entre em contato
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>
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
              Uma Visão Detalhada
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Conheça nossas principais áreas de atuação em Direito Civil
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

      {/* Preventive Legal Services */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-8">
                Direito Civil Preventivo e Consultivo
              </h2>
              
              <div className="space-y-6">
                {preventiveServices.map((service, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="border-l-4 border-primary pl-6"
                  >
                    <h3 className="text-lg font-bold text-primary mb-2">{service.title}</h3>
                    <p className="text-muted-foreground mb-2">{service.description}</p>
                    <p className="text-sm text-muted-foreground">{service.details}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 p-8 rounded-lg">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                    <Shield className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">
                    Expertise em diversos aspectos do Direito Civil
                  </h3>
                </div>
                
                <p className="text-muted-foreground mb-6">
                  Confira um pouco da nossa experiência abrangente
                </p>
                
                <div className="space-y-3">
                  {expertise.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="flex items-center space-x-3"
                    >
                      <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                      <span className="text-foreground">{item}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Additional Information Section */}
      <section className="py-20 bg-gradient-to-r from-primary/5 to-accent/5">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-12 text-center">
              Informações Importantes sobre Direito Civil
            </h2>
            
            <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="bg-white p-8 rounded-lg shadow-md"
              >
                <h3 className="text-xl font-bold text-primary mb-4">Elaboração e Revisão de Contratos</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Ao elaborar ou revisar um contrato no Direito Civil, é fundamental considerar elementos essenciais, como as partes envolvidas, o objeto do contrato e as condições de pagamento. Além disso, é importante garantir que o contrato esteja em conformidade com as leis aplicáveis e que todas as cláusulas sejam claras e precisas. Nossa equipe jurídica pode orientá-lo na elaboração e revisão de contratos para garantir que eles sejam justos e eficazes.
                </p>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-white p-8 rounded-lg shadow-md"
              >
                <h3 className="text-xl font-bold text-primary mb-4">Prevenção de Conflitos Legais</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Para evitar conflitos legais no Direito Civil, é fundamental buscar orientação jurídica preventiva. Isso envolve a revisão de transações e acordos por um advogado experiente, bem como a conformidade com as regulamentações aplicáveis. Tomar decisões informadas e buscar aconselhamento jurídico em todas as etapas de negócios e relações contratuais pode ajudar a evitar litígios futuros.
                </p>
              </motion.div>
            </div>
          </motion.div>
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
                Precisa de Orientação em Direito Civil?
              </h2>
              <p className="text-xl text-primary-foreground/80 mb-8 leading-relaxed">
                Nossa equipe especializada está pronta para atendê-lo com a experiência que você precisa em questões de Direito Civil.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
                  Agendar Consulta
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
                  <CardTitle className="text-2xl">Contato</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <MapPin className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold">Escritório</div>
                      <div className="text-muted-foreground">Rua do Mercado, 11 - 16º andar</div>
                      <div className="text-muted-foreground">Centro, Rio de Janeiro - RJ</div>
                      <div className="text-muted-foreground">CEP: 20010-120</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <Phone className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold">Telefones</div>
                      <div className="text-muted-foreground">(21) 2210-5300</div>
                      <div className="text-muted-foreground">(21) 99999-9999 (WhatsApp)</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <Mail className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold">E-mail</div>
                      <div className="text-muted-foreground">contato@mpeixotoadvogados.com.br</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <Clock className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold">Horário de Atendimento</div>
                      <div className="text-muted-foreground">Segunda a Sexta: 09:00 às 18:00</div>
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

export default DireitoCivil;