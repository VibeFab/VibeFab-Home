interface Profile {
  introduction: string
  stack: string[]
  experience: { title: string; description: string }[]
  awards: { title: string; description: string }[]
}

export const profile: Profile = {
  introduction: 'VibeFab은 반도체 제조 현장의 문제 해결 경험과 소프트웨어 개발 과정을 기록하는 개인 기술 블로그이자 포트폴리오입니다. 현장 엔지니어링(FDE), Manufacturing Agentic AI, Vibe Coding을 다룹니다.',
  stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'Cloudflare Workers'],
  experience: [],
  awards: [],
}
