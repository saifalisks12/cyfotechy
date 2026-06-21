import type { Service } from '@/types'

export const services: Service[] = [
  {
    id: 'ai',
    title: 'AI Services',
    slug: 'ai',
    shortDescription: 'Custom AI solutions, intelligent agents, LLM applications, and automation.',
    description:
      'From strategic consulting to full-scale implementation, we help organizations harness the power of artificial intelligence. Our AI services cover the entire lifecycle of AI adoption and deployment.',
    category: 'ai',
    features: [
      { title: 'AI Consulting', description: 'Strategic guidance on AI adoption, technology selection, and implementation roadmaps.' },
      { title: 'AI Agents', description: 'Autonomous AI agents for workflow automation, data processing, and complex task execution.' },
      { title: 'LLM Applications', description: 'Custom applications powered by large language models for your specific use cases.' },
      { title: 'RAG Systems', description: 'Retrieval-augmented generation systems that connect LLMs to your enterprise knowledge.' },
      { title: 'AI Automation', description: 'End-to-end business process automation using AI and machine learning.' },
      { title: 'AI Product Development', description: 'Full-cycle AI product development from concept to deployment.' },
    ],
    deliverables: ['AI Strategy Roadmap', 'Proof of Concept', 'Production AI System', 'Documentation & Training', 'Ongoing Support & Optimization'],
    technologies: ['GPT-4 / Claude / Gemini', 'LangChain / LlamaIndex', 'Hugging Face', 'TensorFlow / PyTorch', 'RAG / Vector Databases', 'AWS SageMaker'],
    process: [
      { step: 1, title: 'Discovery', description: 'Deep dive into your business needs, data landscape, and AI opportunities.' },
      { step: 2, title: 'Strategy', description: 'Develop a comprehensive AI strategy and solution architecture.' },
      { step: 3, title: 'Development', description: 'Agile development with continuous integration and testing.' },
      { step: 4, title: 'Deployment', description: 'Seamless deployment with monitoring and optimization.' },
    ],
  },
  {
    id: 'technology',
    title: 'Technology',
    slug: 'technology',
    shortDescription: 'SaaS, web applications, mobile apps, cloud infrastructure, and platform engineering.',
    description:
      'We build high-performance digital products using modern architectures and best practices. From scalable SaaS platforms to mobile applications, our technology team delivers production-grade software.',
    category: 'technology',
    features: [
      { title: 'SaaS Development', description: 'Scalable SaaS platforms built with modern cloud-native architectures.' },
      { title: 'Web Applications', description: 'High-performance web applications with exceptional user experiences.' },
      { title: 'Mobile Applications', description: 'Native and cross-platform mobile applications for iOS and Android.' },
      { title: 'Cloud Infrastructure', description: 'Cloud architecture, migration, and infrastructure optimization.' },
      { title: 'API Development', description: 'Robust, well-documented APIs for seamless system integration.' },
      { title: 'Platform Engineering', description: 'Internal developer platforms and infrastructure tooling.' },
    ],
    deliverables: ['Architecture Design', 'MVP Development', 'Production System', 'DevOps Setup', 'Technical Documentation'],
    technologies: ['Next.js / React', 'TypeScript / Node.js', 'Python / FastAPI', 'PostgreSQL / MongoDB', 'AWS / GCP / Azure', 'Docker / Kubernetes'],
    process: [
      { step: 1, title: 'Architecture', description: 'Design scalable architecture aligned with your business goals.' },
      { step: 2, title: 'Build', description: 'Iterative development with daily builds and reviews.' },
      { step: 3, title: 'Launch', description: 'Production deployment with automated CI/CD pipelines.' },
      { step: 4, title: 'Scale', description: 'Performance optimization and infrastructure scaling.' },
    ],
  },
  {
    id: 'research',
    title: 'Research',
    slug: 'research',
    shortDescription: 'Equity research, market analysis, competitive intelligence, and due diligence.',
    description:
      'Our research team combines traditional financial analysis with AI-powered data processing to deliver comprehensive market intelligence, equity research, and competitive analysis.',
    category: 'research',
    features: [
      { title: 'Equity Research Reports', description: 'In-depth equity research with financial modeling and valuation analysis.' },
      { title: 'Market Analysis', description: 'Comprehensive market sizing, segmentation, and trend analysis.' },
      { title: 'Competitive Intelligence', description: 'Deep-dive competitive analysis and strategic positioning assessments.' },
      { title: 'Industry Research', description: 'Sector-specific research reports and industry landscape analysis.' },
      { title: 'Investment Research', description: 'Pre-investment due diligence and opportunity assessment.' },
      { title: 'Financial Modeling', description: 'Complex financial models for valuation, forecasting, and scenario analysis.' },
    ],
    deliverables: ['Research Reports', 'Financial Models', 'Market Sizing', 'Competitive Analysis', 'Executive Summaries'],
    technologies: ['AI-powered Analysis', 'Natural Language Processing', 'Predictive Analytics', 'Data Visualization', 'Financial Databases', 'Proprietary Models'],
    process: [
      { step: 1, title: 'Scoping', description: 'Define research objectives, methodology, and deliverables.' },
      { step: 2, title: 'Research', description: 'Deep primary and secondary research with AI-enhanced analysis.' },
      { step: 3, title: 'Analysis', description: 'Rigorous analysis, modeling, and insight generation.' },
      { step: 4, title: 'Delivery', description: 'Comprehensive reports with actionable recommendations.' },
    ],
  },
  {
    id: 'strategy',
    title: 'Strategy',
    slug: 'strategy',
    shortDescription: 'Product strategy, AI adoption, digital transformation, and growth strategy.',
    description:
      'We help organizations navigate complexity and make strategic decisions that drive growth. Our strategy services combine deep industry expertise with data-driven analysis.',
    category: 'strategy',
    features: [
      { title: 'Product Strategy', description: 'End-to-end product strategy from vision to execution roadmap.' },
      { title: 'AI Adoption Strategy', description: 'Strategic planning for enterprise AI adoption and integration.' },
      { title: 'Digital Transformation', description: 'Comprehensive digital transformation programs and change management.' },
      { title: 'Growth Strategy', description: 'Data-driven growth strategies and go-to-market planning.' },
      { title: 'Technology Roadmapping', description: 'Strategic technology roadmaps aligned with business objectives.' },
    ],
    deliverables: ['Strategy Document', 'Implementation Roadmap', 'Business Case', 'Risk Assessment', 'KPIs & Metrics Framework'],
    technologies: ['Strategic Frameworks', 'Market Analysis Tools', 'Financial Modeling', 'Data Analytics', 'Project Management', 'Change Management'],
    process: [
      { step: 1, title: 'Assessment', description: 'Comprehensive assessment of current state and opportunities.' },
      { step: 2, title: 'Strategy', description: 'Develop strategic options and recommend optimal path forward.' },
      { step: 3, title: 'Planning', description: 'Detailed implementation plan with milestones and resources.' },
      { step: 4, title: 'Execution', description: 'Support execution with monitoring and course correction.' },
    ],
  },
]
