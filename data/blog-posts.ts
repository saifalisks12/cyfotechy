import type { BlogPost } from '@/types'

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    slug: 'future-of-ai-agents',
    title: 'The Future of AI Agents in Enterprise',
    excerpt: 'How autonomous AI agents are transforming business operations and decision-making across industries.',
    author: { name: 'Alex Chen', role: 'CEO & Founder', bio: 'Former AI research scientist with 15+ years in technology and strategy.' },
    publishedAt: '2024-12-15',
    categories: ['AI'],
    tags: ['AI Agents', 'Enterprise', 'Automation'],
    readTime: '5 min',
    content: `
      <p>AI agents are rapidly evolving from experimental technology to enterprise-grade tools that drive real business value. In 2025, we're seeing a fundamental shift in how organizations approach AI — moving from simple chatbots to autonomous agents that can plan, execute, and iterate on complex tasks.</p>
      <h2>What Are AI Agents?</h2>
      <p>Unlike traditional AI systems that respond to prompts, AI agents are autonomous systems that can:</p>
      <ul>
        <li>Break down complex objectives into actionable steps</li>
        <li>Use tools and APIs to interact with external systems</li>
        <li>Learn from feedback and improve over time</li>
        <li>Collaborate with other agents to solve larger problems</li>
      </ul>
      <h2>Enterprise Applications</h2>
      <p>We're seeing AI agents deployed across customer service, software development, data analysis, and business process automation. Organizations that adopt agent-based architectures early are gaining significant competitive advantages.</p>
    `,
    featured: true,
  },
  {
    id: '2',
    slug: 'equity-research-ai',
    title: 'How AI is Transforming Equity Research',
    excerpt: 'Machine learning and NLP are revolutionizing how investment research is conducted and analyzed.',
    author: { name: 'James Wilson', role: 'Head of Research', bio: 'CFA charterholder with deep expertise in equity research and market analysis.' },
    publishedAt: '2024-12-10',
    categories: ['Research'],
    tags: ['Equity Research', 'AI', 'NLP'],
    readTime: '7 min',
    content: `
      <p>The integration of AI into equity research represents one of the most significant shifts in investment analysis since the advent of financial modeling. Modern AI tools are augmenting — not replacing — the deep expertise of human analysts.</p>
      <h2>AI-Powered Analysis</h2>
      <p>Natural language processing now enables analysts to process earnings calls, SEC filings, and news articles at unprecedented scale, extracting sentiment, key themes, and anomalies that would take humans days to identify.</p>
    `,
    featured: true,
  },
  {
    id: '3',
    slug: 'rag-systems-guide',
    title: 'Building Effective RAG Systems: A Practical Guide',
    excerpt: 'Best practices for implementing retrieval-augmented generation in your organization.',
    author: { name: 'Maria Santos', role: 'CTO', bio: 'Expert in AI/ML architecture, distributed systems, and platform engineering.' },
    publishedAt: '2024-12-05',
    categories: ['AI'],
    tags: ['RAG', 'LLM', 'Enterprise AI'],
    readTime: '8 min',
    content: `
      <p>Retrieval-Augmented Generation (RAG) has emerged as the dominant architecture for enterprise AI applications. By connecting LLMs to your organization's knowledge base, RAG systems deliver accurate, contextual responses grounded in your data.</p>
      <h2>Key Components</h2>
      <p>A production RAG system requires careful consideration of document chunking, embedding models, vector databases, and retrieval strategies. We've built dozens of RAG systems and identified patterns that consistently deliver superior results.</p>
    `,
  },
  {
    id: '4',
    slug: 'market-analysis-2025',
    title: 'Market Analysis 2025: Key Trends and Opportunities',
    excerpt: 'Comprehensive analysis of emerging market trends shaping the business landscape.',
    author: { name: 'James Wilson', role: 'Head of Research' },
    publishedAt: '2024-11-28',
    categories: ['Research'],
    tags: ['Market Analysis', 'Trends', '2025'],
    readTime: '6 min',
  },
  {
    id: '5',
    slug: 'ai-strategy-framework',
    title: 'A Framework for Enterprise AI Strategy',
    excerpt: 'How to develop and execute an effective AI strategy for your organization.',
    author: { name: 'Alex Chen', role: 'CEO & Founder' },
    publishedAt: '2024-11-20',
    categories: ['Strategy'],
    tags: ['AI Strategy', 'Enterprise', 'Digital Transformation'],
    readTime: '10 min',
  },
  {
    id: '6',
    slug: 'building-ai-products',
    title: 'From Concept to Launch: Building AI Products',
    excerpt: 'A comprehensive guide to the AI product development lifecycle.',
    author: { name: 'Priya Patel', role: 'Design Director' },
    publishedAt: '2024-11-15',
    categories: ['Technology'],
    tags: ['AI Products', 'Development', 'Product Management'],
    readTime: '6 min',
  },
]
