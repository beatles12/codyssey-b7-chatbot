"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { Card } from "./Card";
import { Chip } from "./Chip";

export type RegionCardData = {
  no: string;
  area: string;
  city: string;
  imageUrl?: string | null;
  summary: string;
  fits: string[];
  tastes?: ReactNode;
  activities: string;
  costPerPerson: string;
  costTotal: string;
  caution: string;
};

// 지역 이미지 표시 및 로딩 실패 처리
function RegionImage({ url, city }: { url?: string | null; city: string }) {
  const [failed, setFailed] = useState(false);

  if (!url || failed) {
    return (
      <div className="flex aspect-video items-center justify-center rounded-control bg-surface text-sm text-muted">
        {failed ? "이미지를 불러올 수 없어요." : "지역 이미지 준비 중"}
      </div>
    );
  }

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-control">
      <Image
        src={url}
        alt={`${city} 대표 이미지`}
        fill
        unoptimized
        sizes="(max-width: 640px) 100vw, 320px"
        className="object-cover"
        onError={() => setFailed(true)}
      />
    </div>
  );
}

// 여행지 추천 결과 카드
export function RegionCard({ data }: { data: RegionCardData }) {
  return (
    <Card className="flex flex-col gap-3 p-6">
      <div className="flex justify-between font-mono text-xs tracking-wide text-muted">
        <span>{data.no}</span>
        <span>{data.area}</span>
      </div>

      <RegionImage key={data.imageUrl ?? ""} url={data.imageUrl} city={data.city} />

      <h3 className="text-4xl font-extrabold tracking-tight">{data.city}</h3>
      <p className="text-base leading-normal">{data.summary}</p>

      <div className="flex flex-wrap gap-1.5">
        {data.fits.map((fit) => (
          <Chip key={fit} variant="primary">
            {fit}
          </Chip>
        ))}
      </div>

      {data.tastes && (
        <div className="rounded-control bg-surface px-3.5 py-2.5 text-[13.5px] leading-relaxed">
          {data.tastes}
        </div>
      )}

      <dl className="flex justify-between gap-3 border-t border-line pt-3 text-sm">
        <dt className="shrink-0 text-muted">활동</dt>
        <dd className="text-right font-bold">{data.activities}</dd>
      </dl>

      <div className="mt-auto border-t border-line pt-3 text-sm leading-relaxed">
        <p className="text-muted">
          예상 비용 <Chip variant="warning">추정</Chip>
        </p>
        <p>
          <b className="text-[17px]">{data.costPerPerson}</b>{" "}
          <span className="text-muted">1인</span>
        </p>
        <p>
          <b className="text-[17px]">{data.costTotal}</b> <span className="text-muted">총액</span>
        </p>
        <p className="mt-1 text-[13px] text-muted">유의 · {data.caution}</p>
      </div>
    </Card>
  );
}
