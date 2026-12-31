export const profile = {
  name: '장용철',
  roles: ['Forward Deployed Engineer (Agentic AI)', 'Data Scientist'],
  organization: 'TSP Center, Samsung Electronics',
  location: 'Asan, South Korea',
  email: 'jaoneol@gmail.com',
  links: [
    { name: 'GitHub', url: 'https://github.com/vibefab' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/vibefab' },
  ] as const,
  experience: [
    { period: '2005.12~Present', name: 'Test & System Package Center, Samsung Electronics (Semiconductor)' },
    { period: '1998.02~2006.01', name: 'Hanyang University, ERICA' },
    { period: '1995.02~1998.02', name: 'Kongju National University High School' },
  ],
  projects: [
    {
      year: 2023,
      field: 'AI',
      name: 'ML/Statistics-based Machine Failure Prediction',
      description: 'Used exploratory data analysis on test equipment data with design rules, then applied statistics and machine learning to estimate failure probabilities in advance for the LOP and LPR areas.',
    },
    {
      year: 2020,
      field: 'AI',
      name: 'Pre-Crack Detection System for Wheel Mark Wafers Using Deep Learning',
      description: 'Used exploratory data analysis on die-attach and BackLap equipment logs, then applied deep learning to detect early signs of cracking and prevent quality defects in wheel mark wafers.',
    },
    {
      year: 2017,
      field: 'SW',
      name: 'Development of Machine Analysis System',
      description: 'Planned and improved a system that analyzes equipment performance using logs produced by the equipment.',
    },
    {
      year: 2013,
      field: 'SW',
      name: 'Automated Program for Package Chip Data Conversion',
      description: 'Developed a system that converts chip data within a package using EDS data, making it possible to trace EDS records to package data.',
    },
    {
      year: 2010,
      field: 'SW',
      name: 'Multi-Lot Processing in Back-End Test Equipment',
      description: 'Enabled consecutive processing of same-type lots to reduce lot processing time and established the basis for tracing package chip data.',
    },
  ],
  lectures: [
    { period: '2026~Present', name: 'AI Development Training: Hands-on LLM Application Development with OpenCode' },
    { period: '2021~Present', name: 'T-Expert Program: Applied Statistics Training' },
    { period: '2019~Present', name: 'Statistics Training: Practical Statistics Using Equipment Data' },
  ],
  awards: [
    {
      year: 2023,
      name: 'Data Science Festival',
      host: 'Samsung Electronics Memory Division, led by the Division Head',
      topic: 'ML/Statistics-based Machine Failure Prediction',
      award: 'Good Practice',
    },
    {
      year: 2017,
      name: 'TSP Paper Competition',
      host: 'Samsung Electronics TSP Division',
      topic: 'Development of Machine Analysis System',
      award: 'Bronze',
    },
  ],
  stack: [
    {
      title: 'AI Coding / Agentic Development',
      badges: [
        { name: 'Claude Code', path: 'Claude_Code-D97757?style=flat-square&logo=claude&logoColor=white' },
        { name: 'OpenAI Codex', path: 'OpenAI_Codex-000000?style=flat-square&logo=openai&logoColor=white' },
        { name: 'OpenCode', path: 'OpenCode-555555?style=flat-square&logo=opencode&logoColor=white' },
      ],
    },
    {
      title: 'AI / Data Science',
      badges: [
        { name: 'Python', path: 'Python-3776AB?style=flat-square&logo=python&logoColor=white' },
        { name: 'PyTorch', path: 'PyTorch-EE4C2C?style=flat-square&logo=pytorch&logoColor=white' },
        { name: 'Scikit-learn', path: 'Scikit--learn-F7931E?style=flat-square&logo=scikitlearn&logoColor=white' },
        { name: 'Pandas', path: 'Pandas-150458?style=flat-square&logo=pandas&logoColor=white' },
        { name: 'LangChain', path: 'LangChain-1C3C3C?style=flat-square' },
        { name: 'LangGraph', path: 'LangGraph-1C3C3C?style=flat-square' },
        { name: 'Ollama', path: 'Ollama-000000?style=flat-square' },
        { name: 'MCP', path: 'MCP-555555?style=flat-square' },
      ],
    },
    {
      title: 'Backend / Infrastructure',
      badges: [
        { name: 'FastAPI', path: 'FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white' },
        { name: 'Docker', path: 'Docker-2496ED?style=flat-square&logo=docker&logoColor=white' },
        { name: 'Kubernetes', path: 'Kubernetes-326CE5?style=flat-square&logo=kubernetes&logoColor=white' },
        { name: 'MySQL', path: 'MySQL-4479A1?style=flat-square&logo=mysql&logoColor=white' },
        { name: 'Oracle', path: 'Oracle-F80000?style=flat-square&logo=oracle&logoColor=white' },
        { name: 'Neo4j', path: 'Neo4j-4581C3?style=flat-square&logo=neo4j&logoColor=white' },
        { name: 'Elasticsearch', path: 'Elasticsearch-005571?style=flat-square&logo=elasticsearch&logoColor=white' },
        { name: 'Git', path: 'Git-F05032?style=flat-square&logo=git&logoColor=white' },
      ],
    },
    {
      title: 'Frontend / Development',
      badges: [
        { name: 'React', path: 'React-20232A?style=flat-square&logo=react&logoColor=61DAFB' },
        { name: 'TypeScript', path: 'TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white' },
        { name: 'Vite', path: 'Vite-646CFF?style=flat-square&logo=vite&logoColor=white' },
        { name: 'HTML5', path: 'HTML5-E34F26?style=flat-square&logo=html5&logoColor=white' },
        { name: 'CSS3', path: 'CSS3-1572B6?style=flat-square&logo=css3&logoColor=white' },
      ],
    },
  ],
}
