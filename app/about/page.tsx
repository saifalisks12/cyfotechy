'use client'

import { motion } from 'framer-motion'
import { Target, Lightbulb, Heart, Globe } from 'lucide-react'

const values = [
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'We constantly push boundaries and explore new technologies to stay ahead.',
  },
  {
    icon: Heart,
    title: 'Quality',
    description: 'Excellence is non-negotiable. We deliver exceptional results every time.',
  },
  {
    icon: Globe,
    title: 'Collaboration',
    description: 'We work closely with clients, understanding their vision and goals.',
  },
  {
    icon: Target,
    title: 'Results',
    description: 'Our focus is always on delivering measurable business impact.',
  },
]

const teamMembers = [
  { name: 'Alex Johnson', role: 'CEO & Founder', image: '/team-1.jpg' },
  { name: 'Maria Garcia', role: 'CTO', image: '/team-2.jpg' },
  { name: 'David Lee', role: 'Design Director', image: '/team-3.jpg' },
  { name: 'Sarah Brown', role: 'Project Manager', image: '/team-4.jpg' },
]

export default function AboutPage() {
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
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">About Cyfotechy</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We&apos;re a team of creative technologists dedicated to transforming digital
              experiences.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg h-96 flex items-center justify-center">
                <div className="text-center">
                  <Globe size={64} className="mx-auto mb-4 text-primary opacity-20" />
                  <p className="text-muted-foreground">Company Overview Image</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="space-y-6">
                <div>
                  <h2 className="text-3xl font-bold text-foreground mb-4">Our Story</h2>
                  <p className="text-muted-foreground mb-4">
                    Founded in 2015, Cyfotechy emerged from a passion to blend creativity with
                    technology. We started with a small team and have grown into a trusted partner
                    for businesses seeking digital transformation.
                  </p>
                  <p className="text-muted-foreground">
                    Today, we pride ourselves on delivering innovative solutions that combine
                    strategic thinking, cutting-edge design, and robust development practices.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-4">
                  <div>
                    <p className="text-2xl font-bold text-primary">50+</p>
                    <p className="text-sm text-muted-foreground">Projects Delivered</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-primary">30+</p>
                    <p className="text-sm text-muted-foreground">Team Members</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-primary">98%</p>
                    <p className="text-sm text-muted-foreground">Client Satisfaction</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-muted/20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Core Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <motion.div key={index} variants={itemVariants}>
                  <div className="bg-card border border-border rounded-lg p-6 text-center h-full">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4 text-primary">
                      <Icon size={24} />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">{value.title}</h3>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      <section className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Meet Our Team</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Talented professionals dedicated to excellence
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {teamMembers.map((member, index) => (
              <motion.div key={index} variants={itemVariants}>
                <div className="bg-card border border-border rounded-lg overflow-hidden h-full">
                  <div className="bg-gradient-to-br from-primary/20 to-accent/20 h-48 flex items-center justify-center">
                    <div className="text-center">
                      <Globe size={48} className="mx-auto text-muted-foreground opacity-20" />
                    </div>
                  </div>
                  <div className="p-6 text-center">
                    <h3 className="text-lg font-semibold text-foreground mb-1">{member.name}</h3>
                    <p className="text-sm text-muted-foreground">{member.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </main>
  )
}
