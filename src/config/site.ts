import { Blocks, Cpu, Workflow } from 'lucide-react'

export const site = {
  name: 'VibeFab',
  description: '반도체 제조 현장의 문제를 소프트웨어와 AI로 풀어가는 기술 블로그이자 포트폴리오입니다.',
  navigation: [
    { to: '/', label: 'Home' },
    { to: '/blog', label: 'Blog' },
    { to: '/projects', label: 'Projects' },
    { to: '/about', label: 'About' },
  ],
  topics: [
    { label: '반도체 제조', icon: Cpu },
    { label: 'Forward Deployed Engineering', icon: Workflow },
    { label: 'Manufacturing Agentic AI', icon: Blocks },
  ],
}
