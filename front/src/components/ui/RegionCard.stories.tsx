import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { RegionCard, type RegionCardData } from "./RegionCard";

const meta = {
  title: "UI/RegionCard",
  component: RegionCard,
  decorators: [
    (Story) => (
      <div className="w-full max-w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof RegionCard>;

export default meta;
type Story = StoryObj<typeof meta>;

const sampleData: RegionCardData = {
  no: "01",
  area: "강원 · 국내",
  city: "양양",
  summary: "서핑과 해변 휴식을 한 곳에서",
  fits: ["예산 적합", "시간 적합"],
  tastes: (
    <>
      <b className="text-primary">액티비티</b> 서핑 체험
      <br />
      <b className="text-primary">휴양</b> 해변 카페, 숙소 휴식
    </>
  ),
  activities: "서핑 · 해변 카페 · 일몰 산책",
  costPerPerson: "30~45만 원",
  costTotal: "120~180만 원",
  caution: "겨울 바다는 바람이 세요",
};

// 이미지가 없는 카드
export const Default: Story = {
  args: {
    data: sampleData,
  },
};

// 정상 이미지 표시
export const WithImage: Story = {
  args: {
    data: {
      ...sampleData,
      imageUrl:
        "https://upload.wikimedia.org/wikipedia/commons/4/40/%EC%96%91%EC%96%91_%EC%9D%B8%EA%B5%AC%ED%95%B4%EB%B3%80.jpg",
    },
  },
  render: ({ data }) => (
    <>
      <RegionCard data={data} />
      <p className="mt-2 text-xs text-muted">
        사진:{" "}
        <a
          href="https://commons.wikimedia.org/wiki/File:양양_인구해변.jpg"
          target="_blank"
          rel="noreferrer"
        >
          Yunjinlee / Wikimedia Commons
        </a>
        {" · "}
        <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>
      </p>
    </>
  ),
};

// 이미지 로딩 실패
export const BrokenImage: Story = {
  args: {
    data: {
      ...sampleData,
      imageUrl: "/missing-region-image.jpg",
    },
  },
};
