import illustration from '@/assets/hbm-production-analytics-v2.webp'

export function WaferToHbm() {
  return (
    <figure className="hero-art">
      <img src={illustration} width={1440} height={720}
        alt="HBM 생산 데이터가 분석 대시보드로 전송되어 공정 이상을 표시하고, 하단에는 워터폴·생키·군집형 산점도가 나란히 있는 모습"
        fetchPriority="high" />
    </figure>
  )
}
