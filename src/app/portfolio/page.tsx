'use client';

import { motion } from 'framer-motion';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';

export default function Portfolio() {
  const projects = [
    {
      id: 1,
      title: 'E-commerce Premium',
      category: 'E-commerce',
      image: 'https://images.unsplash.com/photo-1661956600684-40bab6e3b289?w=500&q=80',
      technologies: ['Next.js', 'React', 'TypeScript', 'PostgreSQL'],
      results: ['300% aumento em conversão', '500k+ visitantes/mês', '4.8★ rating'],
    },
    {
      id: 2,
      title: 'SaaS Analytics',
      category: 'SaaS',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&q=80',
      technologies: ['Next.js', 'React', 'Node.js', 'MongoDB'],
      results: ['10k+ usuários ativos', '99.9% uptime', '10M+ eventos/dia'],
    },
    {
      id: 3,
      title: 'Portal Corporativo',
      category: 'Corporativo',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&q=80',
      technologies: ['React', 'Node.js', 'PostgreSQL', 'Docker'],
      results: ['5000+ usuários', '99.99% uptime', '45% eficiência'],
    },
    {
      id: 4,
      title: 'App Mobile Fitness',
      category: 'Mobile',
      image: 'https://images.unsplash.com/photo-1460925895917-adf4e565db18?w=500&q=80',
      technologies: ['React Native', 'Firebase', 'Node.js'],
      results: ['500k+ downloads', '4.9★ rating', '50k+ usuários ativos'],
    },
  ];

  const categories = ['Todos', 'E-commerce', 'SaaS', 'Corporativo', 'Mobile'];

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      {/* Hero Section */}
      <motion.section
        className="relative flex min-h-[60vh] items-center justify-center overflow-hidden px-4 pt-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
        </div>

        <motion.div
          className="relative max-w-3xl space-y-6 text-center"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h1 className="text-5xl font-bold sm:text-6xl">
            Nosso <span className="text-primary">Portfólio</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            Projetos que transformaram visões em realidades digitais extraordinárias
          </p>
        </motion.div>
      </motion.section>

      {/* Portfolio Grid */}
      <motion.section
        className="py-20"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <motion.div
            className="mb-12 flex flex-wrap justify-center gap-3"
            initial={{ y: -20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            {categories.map((category, index) => (
              <motion.button
                key={index}
                className="rounded-full border border-border/50 bg-card/50 px-6 py-2 font-semibold transition-all hover:border-primary/50 hover:bg-primary hover:text-primary-foreground"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                className="group cursor-pointer rounded-xl overflow-hidden border border-border/50 bg-card/50 backdrop-blur-sm transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                {/* Image */}
                <div className="aspect-video overflow-hidden bg-gradient-to-r from-primary/20 to-secondary/20">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform group-hover:scale-110"
                  />
                </div>

                {/* Content */}
                <div className="space-y-4 p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>

                  <div>
                    <p className="mb-2 text-xs font-semibold text-muted-foreground">
                      Tecnologias
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          className="rounded-md bg-primary/10 px-2 py-1 text-xs text-primary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="mb-2 text-xs font-semibold text-muted-foreground">
                      Resultados
                    </p>
                    <ul className="space-y-1">
                      {project.results.map((result, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                          {result}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button className="w-full rounded-lg bg-primary/10 py-2 font-semibold text-primary transition-all hover:bg-primary hover:text-primary-foreground">
                    Ver Detalhes
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      <Footer />
    </div>
  );
}
