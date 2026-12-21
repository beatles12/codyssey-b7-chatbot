import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { RegionCardData } from "@/components/ui/RegionCard";
import { RegionResults } from "./RegionResults";

const meta = {
  title: "Chat/RegionResults",
  component: RegionResults,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof RegionResults>;

export default meta;
type Story = StoryObj<typeof meta>;

// 화면 확인용 예시 데이터
const SAMPLE_REGIONS: RegionCardData[] = [
  {
    no: "01",
    area: "강원 · 국내",
    city: "양양",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/4/40/%EC%96%91%EC%96%91_%EC%9D%B8%EA%B5%AC%ED%95%B4%EB%B3%80.jpg",
    summary: "서핑과 해변 휴식을 한 곳에서",
    fits: ["예산 적합", "액티비티"],
    activities: "서핑 · 해변 카페 · 산책",
    costPerPerson: "30~45만 원",
    costTotal: "120~180만 원",
    caution: "날씨에 따라 서핑이 제한될 수 있어요.",
  },
  {
    no: "02",
    area: "강원 · 국내",
    city: "강릉",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/1/1f/Gyeongpo_Beach_20220502_025.jpg",
    summary: "바다와 커피를 즐기는 여유로운 여행",
    fits: ["시간 적합", "휴양"],
    activities: "경포해변 · 카페 · 산책",
    costPerPerson: "25~40만 원",
    costTotal: "100~160만 원",
    caution: "주말에는 관광객이 많을 수 있어요.",
  },
  {
    no: "03",
    area: "강원 · 국내",
    city: "속초",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/5/55/Sokcho_Beach_20221210_001.jpg",
    summary: "산과 바다, 먹거리를 함께 즐기는 여행",
    fits: ["예산 적합", "미식"],
    activities: "속초해변 · 시장 · 산책",
    costPerPerson: "28~42만 원",
    costTotal: "112~168만 원",
    caution: "이동 시간을 미리 확인해 주세요.",
  },
];

// 추천 지역 선택 테스트
function ResultsPreview() {
  const [selectedNo, setSelectedNo] = useState<string>();

  return (
    <>
      <p className="px-6 pt-4 text-sm text-muted">
        테스트용 예시입니다. 지역과 비용은 실제 AI 추천 결과가 아닙니다.
      </p>

      <RegionResults
        regions={SAMPLE_REGIONS}
        selectedNo={selectedNo}
        onSelect={(region) => setSelectedNo(region.no)}
      />

      <p role="status" className="px-6 pb-4 text-sm text-primary">
        {selectedNo
          ? `선택 지역: ${SAMPLE_REGIONS.find((region) => region.no === selectedNo)?.city}`
          : "선택한 지역이 없어요."}
      </p>

      <p className="px-6 pb-4 text-xs text-muted">
        사진:{" "}
        <a href="https://commons.wikimedia.org/wiki/File:양양_인구해변.jpg">양양(Yunjinlee)</a>
        {" · "}
        <a href="https://commons.wikimedia.org/wiki/File:Gyeongpo_Beach_20220502_025.jpg">
          강릉(Mobius6)
        </a>
        {" · "}
        <a href="https://commons.wikimedia.org/wiki/File:Sokcho_Beach_20221210_001.jpg">
          속초(Mobius6)
        </a>
        {" / Wikimedia Commons · "}
        <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>
      </p>
    </>
  );
}

export const Default: Story = {
  args: {
    regions: SAMPLE_REGIONS,
    onSelect: () => undefined,
  },
  render: () => <ResultsPreview />,
};

export const Empty: Story = {
  args: {
    regions: [],
    onSelect: () => undefined,
  },
};
