"use client";

import { useEffect, useId, useRef } from "react";
import { Button } from "@/components/ui/Button";

type Condition = {
  label: string;
  value: string;
};

type ConfirmModalProps = {
  open: boolean;
  conditions: Condition[];
  requesting?: boolean;
  onCancel: () => void;
  onConfirm: () => void;
};

// 추천 시작 전 여행 조건 확인
export function ConfirmModal({
  open,
  conditions,
  requesting = false,
  onCancel,
  onConfirm,
}: ConfirmModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        if (!requesting) onCancel();
      }}
      className="fixed inset-0 m-auto max-h-[90vh] w-11/12 max-w-md overflow-y-auto rounded-card border border-line bg-background p-6 text-foreground shadow-xl backdrop:bg-black/40"
    >
      <h2 id={titleId} className="text-xl font-bold">
        여행 조건을 확인해 주세요
      </h2>
      <p className="mt-2 text-sm text-muted">입력한 조건으로 여행지를 추천해 드릴게요.</p>

      <dl className="my-6 divide-y divide-line">
        {conditions.map((condition) => (
          <div key={condition.label} className="flex justify-between gap-4 py-3 text-sm">
            <dt className="text-muted">{condition.label}</dt>
            <dd className="text-right font-semibold">{condition.value}</dd>
          </div>
        ))}
      </dl>

      <div className="grid grid-cols-2 gap-3">
        <Button variant="secondary" disabled={requesting} onClick={onCancel}>
          취소
        </Button>
        <Button disabled={requesting} onClick={onConfirm}>
          {requesting ? "추천 요청 중..." : "추천 시작"}
        </Button>
      </div>
    </dialog>
  );
}
