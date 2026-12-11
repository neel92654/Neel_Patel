/**
 * Centralized software projects data for the horizontal card showcase.
 */

export const PROJECTS = [
  {
    id: 'medicrop',
    index: '01',
    title: 'MediCrop',
    status: 'Live',
    statusTone: 'live',
    category: 'Computer Vision',
    description:
      "A plant disease screening prototype using a ResNet50 image classifier, with TensorFlow.js enabling image analysis directly in the user's browser.",
    liveUrl: 'https://medicrop.onrender.com',
    githubUrl: 'https://github.com/neel92654/MediCrop',
  },
  {
    id: 'orbit',
    index: '02',
    title: 'ORBIT',
    status: 'Live',
    statusTone: 'live',
    category: 'Intelligent Systems',
    description:
      'A multi-agent decision-support prototype that combines specialized analysis, risk assessment and uncertainty handling to produce structured recommendations from provided inputs.',
    liveUrl: 'https://orbit-p85p.onrender.com',
    githubUrl: 'https://github.com/neel92654/ORBIT',
  },
  {
    id: 'semantic-seekers',
    index: '03',
    title: 'Semantic Seekers',
    status: 'Team Project',
    statusTone: 'team',
    category: 'Retrieval-Augmented Generation',
    description:
      'A team project exploring document-based question answering with retrieval-augmented generation, vector search and locally run language models for context-grounded responses.',
    liveUrl: null,
    githubUrl: 'https://github.com/neel92654/semantic_seekers',
  },
  {
    id: 'gearguard',
    index: '04',
    title: 'GearGuard',
    status: 'GitHub Project',
    statusTone: 'repo',
    category: 'Maintenance Management',
    description:
      'An equipment maintenance management project focused on tracking assets, organizing maintenance tasks, assigning technicians and presenting work through calendar and Kanban views.',
    liveUrl: null,
    githubUrl: 'https://github.com/neel92654/GearGuard-Maintainance_Tracker',
  },
];
