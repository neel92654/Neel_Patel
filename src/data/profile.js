/**
 * Centralized personal profile, about content, skills, and contact configuration.
 */

export const PROFILE = {
  name: 'Neel Patel',
  heroEyebrow: 'NEEL PATEL · PORTFOLIO',
  heroSubheadline:
    "I'm a Computer Engineering student interested in software development, machine learning and creative expression. I enjoy building projects, experimenting with ideas and learning through implementation.",
  links: {
    github: 'https://github.com/neel92654',
    linkedin: 'https://www.linkedin.com/in/neel-patel-284aa3384',
    /**
     * Set your preferred contact email address here when ready to publish
     * (e.g. 'hello@yourdomain.com'). Leave empty to avoid exposing an unverified address.
     */
    email: 'neel92654@gmail.com',
  },
};

export const ABOUT_CONTENT = {
  summary:
    "I'm a Computer Engineering student interested in building software, exploring machine learning and experimenting with creative ideas.",
  technologiesLabel: "A few technologies I've worked with:",
  technologies: ['Python', 'Java', 'JavaScript', 'C++', 'TensorFlow'],
};

export const SKILL_CATEGORIES = [
  {
    category: 'Programming',
    items: ['Python', 'Java', 'C++', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    category: 'AI / Machine Learning',
    items: ['TensorFlow', 'Keras', 'TensorFlow.js', 'ResNet50', 'Scikit-learn'],
  },
  {
    category: 'Generative AI & RAG',
    items: ['LangChain', 'FAISS', 'Hugging Face Embeddings', 'Ollama'],
  },
  {
    category: 'Development',
    items: ['Flask', 'FastAPI', 'React'],
  },
  {
    category: 'Tools & Platforms',
    items: ['Git', 'GitHub', 'Render', 'Hugging Face Hub'],
  },
];
