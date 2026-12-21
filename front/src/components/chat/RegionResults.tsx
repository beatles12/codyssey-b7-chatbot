"use client";

import { Button } from "@/components/ui/Button";
import { RegionCard, type RegionCardData } from "@/components/ui/RegionCard";

type RegionResultsProps = {
  regions: RegionCardData[];
  selectedNo?: string;
  onSelect: (region: RegionCardData) => void;
};

// 추천 지역 비교 및 선택 화면
export function RegionResults({ regions, selectedNo, onSelect }: RegionResultsProps) {
  return (
    <section className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6">
      <header>
        <h2 className="text-2xl font-extrabold">추천 여행지 {regions.length}곳</h2>
        <p className="mt-2 text-sm text-muted">
          여행지별 활동과 예상 비용을 비교하고 원하는 지역을 선택해 주세요.
        </p>
      </header>

      {regions.length === 0 ? (
        <p role="status" className="rounded-card bg-surface p-8 text-center text-muted">
          아직 추천 지역이 없어요.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {regions.map((region) => (
            <div key={region.no} className="grid min-w-0 grid-rows-[1fr_auto] gap-3">
              <RegionCard data={region} />
              <Button
                fullWidth
                variant={selectedNo === region.no ? "primary" : "secondary"}
                aria-pressed={selectedNo === region.no}
                onClick={() => onSelect(region)}
              >
                {selectedNo === region.no ? `${region.city} 선택됨` : `${region.city} 선택`}
              </Button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
