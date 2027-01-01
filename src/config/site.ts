import { Blocks, ChartNoAxesCombined, CodeXml, Cpu, Workflow } from 'lucide-react'

export const site = {
  name: 'VibeFab',
  description: '반도체 제조 현장의 문제를 SW와 AI로 풀어가는 기술 블로그이자 포트폴리오입니다.',
  navigation: [
    { to: '/', label: 'Home' },
    { to: '/blog', label: 'Blog' },
    { to: '/lectures', label: 'Lectures' },
    { to: '/projects', label: 'Projects' },
    { to: '/about', label: 'About' },
  ],
  topics: [
    { label: 'Semiconductor Manufacturing', icon: Cpu },
    { label: 'Forward Deployed Engineering', icon: Workflow },
    { label: 'VibeCoding', icon: CodeXml },
    { label: 'Agentic AI', icon: Blocks },
    { label: 'Data Science', icon: ChartNoAxesCombined },
  ],
}
