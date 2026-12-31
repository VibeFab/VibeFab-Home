---
title: Markdown으로 기술 블로그를 관리하는 방법
date: 2026-12-16
description: 글의 메타데이터와 본문을 Git에서 관리해 변경을 쉽게 검토하는 흐름을 소개합니다.
category: Vibe Coding
tags: [Markdown, TypeScript]
---

> 예시 글입니다. VibeFab에서 사용하는 콘텐츠 구성 방식을 설명합니다.

## 글 하나를 파일 하나로 관리하기

파일명으로 게시글 주소가 정해집니다. 제목을 수정해도 기존 링크를 유지하려면 파일명은 그대로 둡니다.

## 변경을 배포 전에 확인하기

```bash
npm run lint
npm run build
npm run preview
```

프리뷰에서 게시글 주소로 직접 이동해 본문, 표, 코드 블록, 목차를 확인합니다.
