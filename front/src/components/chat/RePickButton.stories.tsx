import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { RePickButton } from "./RePickButton";

const meta = {
  title: "Chat/RePickButton",
  component: RePickButton,
  args: {
    remainingCount: 3,
    onRePick: () => undefined,
  },
} satisfies Meta<typeof RePickButton>;

export default meta;
type Story = StoryObj<typeof meta>;

// 서버 응답을 가정한 재추천 동작 테스트
function RePickPreview({ success }: { success: boolean }) {
  const [remainingCount, setRemainingCount] = useState(3);
  const [requesting, setRequesting] = useState(false);
  const [message, setMessage] = useState("");

  async function handleRePick() {
    setRequesting(true);
    setMessage("");

    await new Promise<void>((resolve) => setTimeout(resolve, 700));

    if (success) {
      setRemainingCount((count) => count - 1);
      setMessage("재추천에 성공했어요.");
    } else {
      setMessage("재추천에 실패했어요. 다시 시도해 주세요.");
    }

    setRequesting(false);
  }

  return (
    <div className="mx-auto flex max-w-md flex-col gap-4 p-6">
      <RePickButton
        remainingCount={remainingCount}
        requesting={requesting}
        onRePick={handleRePick}
      />
      <p role="status" className="text-center text-sm text-muted">
        {message}
      </p>
    </div>
  );
}

export const Default: Story = {
  render: () => <RePickPreview success />,
};

export const Failure: Story = {
  render: () => <RePickPreview success={false} />,
};

export const Loading: Story = {
  args: { requesting: true },
};

export const Exhausted: Story = {
  args: { remainingCount: 0 },
};
