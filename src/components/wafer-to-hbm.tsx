import illustration from '@/assets/wafer-to-hbm-v2.webp'

export function WaferToHbm() {
  return (
    <figure className="hero-art">
      <img src={illustration} width={1200} height={800}
        alt="웨이퍼에서 분리한 세 개의 다이가 곡선 화살표를 따라 반도체 패키지의 HBM 스택으로 이어지는 모습"
        fetchPriority="high" />
    </figure>
  )
}
