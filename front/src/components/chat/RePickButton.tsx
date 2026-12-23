"use client";

import { Button } from "@/components/ui/Button";

type RePickButtonProps = {
  remainingCount: number;
  requesting?: boolean;
  onRePick: () => void;
};

// 재추천 버튼과 남은 횟수 표시
export function RePickButton({ remainingCount, requesting = false, onRePick }: RePickButtonProps) {
  const exhausted = remainingCount <= 0;

  return (
    <div className="flex flex-col items-center gap-3">
      <Button variant="secondary" fullWidth disabled={exhausted || requesting} onClick={onRePick}>
        {requesting ? "다시 추천 중..." : "다른 여행지 추천받기"}
      </Button>
      <p role="status" className="text-sm text-muted">
        {exhausted ? "재추천 횟수를 모두 사용했어요." : `남은 재추천 횟수 ${remainingCount}/3회`}
      </p>
    </div>
  );
}
