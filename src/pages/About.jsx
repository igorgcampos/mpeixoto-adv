import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/button';
import { ArrowRight, Phone } from 'lucide-react';
import Footer from '../components/layout/Footer';
import aboutBackground from '../assets/about_background.png';

const About = () => {
  const values = [
    "Ética", "Profissionalismo", "Respeito", "Excelência", 
    "Parceria", "Criatividade", "Inovação", "Eficiência", 
    "Motivação", "Aprimoramento constante"
  ];

  const expertise = [
    "Consultoria jurídica e orientação preventiva",
    "Elaboração de pareceres",
    "Acompanhamento de processos judiciais",
    "Realização de audiência em todas as esferas"
  ];

  const services = [
    "Direito Internacional de Família",
    "Uniões Civis",
    "Divórcio",
    "Acordos Pré-Nupciais",
    "Acordos de Divórcio",
    "Acordos Financeiros"
  ];

  const team = [
    {
      name: "Marcelo Peixoto da Silva",
      role: "Advogado",
      image: "https://mpeixotoadvogados.com.br/wp-content/uploads/2023/10/IMG-20230825-WA00064.png"
    },
    {
      name: "Ana Paula P. Monteiro",
      role: "Advogado Associado",
      image: "https://mpeixotoadvogados.com.br/wp-content/uploads/2019/10/image_team_08-1.jpg"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-br from-primary/10 to-accent/10 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src={aboutBackground} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6">
              A virtude da <span className="text-accent">justiça</span> consiste na{' '}
              <span className="text-primary">moderação</span>,<br />
              conforme regulada pela <span className="text-accent">sabedoria</span>.
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              — ARISTÓTELES
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-8">
                <span className="text-primary">Conheça um pouco</span> da nossa Missão, Visão e Valores
              </h2>
              
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-bold text-primary mb-4">Missão</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Prover serviços jurídicos de qualidade, a fim de auxiliar os clientes a alcançar seus objetivos de forma eficaz e inovadora. Isto, através de advogados e colaboradores qualificados, valorizados e dedicados à preservação da credibilidade construída nos mais de 15 anos de atuação do escritório.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-primary mb-4">Visão</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Atuar nacionalmente, primando pela qualidade e soluções jurídicas para nossos clientes, a fim de alcançar resultados que excedam suas expectativas, tanto na esfera judicial como na extrajudicial. Acreditamos que a assessoria preventiva jurídica é a chave para evitar litígios desnecessários.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-primary mb-4">Valores</h3>
                  <div className="flex flex-wrap gap-2">
                    {values.map((value, index) => (
                      <span 
                        key={index} 
                        className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                      >
                        {value}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-muted/50 p-8 rounded-lg"
            >
              <p className="text-lg text-foreground leading-relaxed">
                Sabemos que cada situação é única, e nossos advogados dedicados estão prontos para ouvir sua história e criar estratégias jurídicas personalizadas que atendam às suas necessidades.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent text-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                <span className="text-white/80">CONHEÇA NOSSA EXPERTISE</span><br />
                <span className="text-white">Temos ampla experiência</span> em diversas áreas, incluindo:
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
                    <div className="w-full bg-white/20 rounded-full h-2">
                      <div className="bg-accent h-2 rounded-full w-full"></div>
                    </div>
                    <span className="text-white/90 whitespace-nowrap">100%</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="grid grid-cols-2 gap-4">
                {services.map((service, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-white/10 p-4 rounded-lg text-center hover:bg-white/20 transition-colors duration-300"
                  >
                    <h4 className="font-semibold text-white text-sm">{service}</h4>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Conheça a Equipe
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="text-center group"
              >
                <div className="relative overflow-hidden rounded-lg mb-4">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-lg font-bold text-accent mb-2">{member.name}</h3>
                <p className="text-muted-foreground">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto"
          >
            <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-6">
              Pronto para uma Consulta?
            </h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Nossa equipe está pronta para atendê-lo com a experiência e dedicação que você merece.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg">
                Agendar Consulta
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="outline" size="lg">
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

export default About;