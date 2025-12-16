export type NavItem = {
  label: string
  href: string
}

export type Skill = {
  name: string
  category?: string
}

export type Education = {
  degree: string
  institution: string
  period: string
  details?: string
}

export type Project = {
  title: string
  description: string
  tags: string[]
  href: string
  image?: string // Placeholder for card images
}

export type BlogPost = {
  title: string
  description: string
  date: string
  tags: string[]
  href: string
}

export const navItems: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

export const personalInfo = {
  name: 'Alex Rivera',
  role: 'AI Engineer & Data Scientist',
  tagline: 'Building the future with Artificial Intelligence',
  subtagline: 'I\'m Alex Rivera, an AI Developer & Machine Learning Engineer specializing in Deep Learning, NLP, and transforming data into intelligent solutions.',
  about: 'I am dedicated to building intelligent systems that solve real-world problems. With a background in theoretical physics, I bring a unique analytical perspective to data science and machine learning development. My passion lies in bridging the gap between abstract mathematical concepts and tangible software solutions, creating AI that is not just powerful, but interpretable and efficient.',
  email: 'alex.rivera@example.com',
  social: {
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    twitter: 'https://twitter.com',
  }
}

export const skills: Skill[] = [
  { name: 'Python' },
  { name: 'TensorFlow' },
  { name: 'PyTorch' },
  { name: 'NLP' },
  { name: 'Computer Vision' },
  { name: 'SQL' },
  { name: 'Docker' },
  { name: 'AWS' },
]

export const education: Education[] = [
  {
    degree: 'MSc Data Science',
    institution: 'University of Technology',
    period: '2021 - 2023',
    details: 'Specialization in Deep Learning & Neural Networks'
  },
  {
    degree: 'BSc Physics',
    institution: 'State University',
    period: '2017 - 2021',
    details: 'Focus on Computational Physics & Statistical Mechanics'
  }
]

export const projects: Project[] = [
  {
    title: 'Sentiment Analysis Bot',
    description: 'Analyzing customer feedback streams in real-time to detect emotional tone and urgency using NLTK.',
    tags: ['Python', 'NLTK'],
    href: '/projects/sentiment-analysis',
  },
  {
    title: 'Object Detection API',
    description: 'Identifying defects in manufacturing output with high precision using custom-trained YOLO models.',
    tags: ['PyTorch', 'OpenCV'],
    href: '/projects/object-detection',
  },
  {
    title: 'Style Transfer Engine',
    description: 'Applying artistic styles from Van Gogh to Picasso to live video feeds in real-time via TensorFlow.',
    tags: ['TensorFlow', 'Keras'],
    href: '/projects/style-transfer',
  },
  {
    title: 'Market Trend Predictor',
    description: 'A robust forecasting model for stock trends using historical data analysis, indicators/feature engineering pipelines and automated re-training triggers based on market volatility index.',
    tags: ['Scikit-learn', 'Pandas'],
    href: '/projects/market-trend',
  },
  {
    title: 'LLM Fine-Tuning',
    description: 'Fine-tuning LLaMA 2 on medical datasets to improve diagnostic suggestion accuracy.',
    tags: ['HuggingFace', 'Transformers'],
    href: '/projects/llm-fine-tuning',
  },
]

export const blogPosts: BlogPost[] = [
  {
    title: 'The Uncanny Valley of Code Generation',
    description: 'An exploration of how code generation tools are changing the way we think about syntax and semantic errors in modern development workflows. Are we becoming architects or just prompt engineers?',
    date: 'Oct 24, 2023',
    tags: ['NLP', 'Coding'],
    href: '/blog/uncanny-valley',
  },
  {
    title: 'Why Transformers aren\'t the end of the road',
    description: 'Looking beyond the current architecture to what might come next in the world of sequence modeling and attention mechanisms. What does post-Transformer AI look like?',
    date: 'Sep 15, 2023',
    tags: ['Research', 'Architecture'],
    href: '/blog/beyond-transformers',
  },
  {
    title: 'Designing UI for Agents',
    description: 'When software acts on your behalf, the interface changes from a control panel to a dialogue. How to design trust and transparency into autonomous agent interactions.',
    date: 'Aug 05, 2023',
    tags: ['UX', 'Agents'],
    href: '/blog/ui-for-agents',
  },
  {
    title: 'Reflections on AGI alignment',
    description: 'Alignment isn\'t just a technical problem, it\'s a philosophical one. Discussing the orthogonality thesis and why values are harder to encode than goals.',
    date: 'July 20, 2023',
    tags: ['Ethics', 'Safety'],
    href: '/blog/agi-alignment',
  },
]
