import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "@/components/ui/Button";
import { ConfirmModal } from "./ConfirmModal";

// 화면 확인용 예시 조건
const CONDITIONS = [
  { label: "여행 시기", value: "1월 둘째 주" },
  { label: "동행 및 인원", value: "친구 4명" },
  { label: "여행 기간", value: "2박 3일" },
  { label: "여행 스타일", value: "휴양 · 미식" },
];

const meta = {
  title: "Chat/ConfirmModal",
  component: ConfirmModal,
  args: {
    open: true,
    conditions: CONDITIONS,
    onCancel: () => undefined,
    onConfirm: () => undefined,
  },
} satisfies Meta<typeof ConfirmModal>;

export default meta;
type Story = StoryObj<typeof meta>;

// 모달 열기, 취소 및 추천 시작 테스트
function ConfirmPreview() {
  const [open, setOpen] = useState(true);
  const [requesting, setRequesting] = useState(false);
  const [message, setMessage] = useState("");

  async function handleConfirm() {
    setRequesting(true);
    await new Promise<void>((resolve) => setTimeout(resolve, 700));
    setRequesting(false);
    setOpen(false);
    setMessage("추천 시작 요청을 확인했어요.");
  }

  return (
    <div className="mx-auto flex max-w-md flex-col gap-4 p-6">
      <Button onClick={() => setOpen(true)}>여행 조건 확인</Button>
      <p role="status" className="text-center text-sm text-muted">
        {message}
      </p>

      <ConfirmModal
        open={open}
        conditions={CONDITIONS}
        requesting={requesting}
        onCancel={() => {
          setOpen(false);
          setMessage("추천을 취소했어요.");
        }}
        onConfirm={handleConfirm}
      />
    </div>
  );
}

export const Default: Story = {
  render: () => <ConfirmPreview />,
};

export const Loading: Story = {
  args: { requesting: true },
};

export const Closed: Story = {
  args: { open: false },
};
