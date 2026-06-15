'use client'

import { motion } from 'framer-motion'
import { Code, Palette, Zap, Users, CheckCircle } from 'lucide-react'

const servicesData = [
  {
    icon: Code,
    title: 'Web Development',
    description: 'Full-stack web applications built with modern technologies and best practices.',
    features: [
      'React & Next.js development',
      'API design and implementation',
      'Database architecture',
      'Performance optimization',
      'Security best practices',
      'Responsive design',
    ],
  },
  {
    icon: Palette,
    title: 'Design',
    description: 'Beautiful, user-centric designs that drive engagement and conversion.',
    features: [
      'UI/UX design',
      'Brand identity design',
      'Wireframing & prototyping',
      'User research',
      'Interaction design',
      'Design systems',
    ],
  },
  {
    icon: Zap,
    title: 'Strategy',
    description: 'Strategic planning to align technology with your business goals.',
    features: [
      'Digital strategy',
      'Technology stack selection',
      'Roadmap planning',
      'Market analysis',
      'Competitive research',
      'Growth consulting',
    ],
  },
  {
    icon: Users,
    title: 'Consulting',
    description: 'Expert guidance on digital transformation and modernization.',
    features: [
      'Technical consulting',
      'Digital transformation',
      'Team augmentation',
      'Code review & optimization',
      'Best practices training',
      'Architecture guidance',
    ],
  },
]

export default function ServicesPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <main>
      <section className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-background via-background to-muted/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Our Services
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive digital solutions tailored to your business needs
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          >
            {servicesData.map((service, index) => {
              const Icon = service.icon
              return (
                <motion.div key={index} variants={itemVariants}>
                  <div className="bg-card border border-border rounded-lg p-8 h-full">
                    <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6 text-primary">
                      <Icon size={32} />
                    </div>
                    <h2 className="text-2xl font-bold text-foreground mb-3">
                      {service.title}
                    </h2>
                    <p className="text-muted-foreground mb-6">{service.description}</p>
                    <div className="space-y-3">
                      {service.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-start gap-3">
                          <CheckCircle size={20} className="text-primary mt-0.5 flex-shrink-0" />
                          <span className="text-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      <section className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-primary">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-primary-foreground mb-6">
              Let&apos;s Start Your Project
            </h2>
            <p className="text-lg text-primary-foreground/90 mb-8">
              Contact us today to discuss how we can help transform your vision.
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-3 bg-primary-foreground text-primary rounded-lg font-semibold hover:opacity-90 transition-opacity"
            >
              Get in Touch
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
