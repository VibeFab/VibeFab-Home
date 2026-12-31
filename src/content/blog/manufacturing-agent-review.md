---
title: 제조 AI 에이전트에 검토 단계를 두는 이유
date: 2026-12-22
description: 확인된 사실, 제안, 사람의 승인을 구분하는 제조 의사결정 지원 흐름입니다.
category: Manufacturing AI
tags: [Agentic AI, 반도체]
---

> 예시 글입니다. 실제 운영 시스템의 구성이나 성과를 나타내지 않습니다.

## 근거를 먼저 보여주기

교대 보고서 요약에 출처와 기록 시각을 함께 제시하면, 검토자는 요약의 근거를 빠르게 확인할 수 있습니다. 필수 자료가 누락되면 그 상태를 보고서에 표시합니다.

## 검토 상태를 데이터로 표현하기

```typescript
type ReviewState =
  | { status: 'needs-evidence'; missing: string[] }
  | { status: 'ready-for-review'; evidenceIds: string[] }
  | { status: 'approved'; reviewer: string }
```

### 승인 전후를 기록하기

제안과 승인 기록을 연결해 두면 나중에 누가 어떤 자료를 토대로 판단했는지 추적할 수 있습니다.
