import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { ChatError, SaveFailureBanner, getErrorMessage } from "./ChatError";

const meta = {
  title: "Chat/ErrorStates",
  component: ChatError,
  args: { code: "AI_TIMEOUT" },
} satisfies Meta<typeof ChatError>;

export default meta;

type Story = StoryObj<typeof meta>;

function RetryPreview() {
  const [retrying, setRetrying] = useState(false);

  return (
    <ChatError
      code="AI_TIMEOUT"
      requestId="req_example"
      onRetry={() => setRetrying(true)}
      retrying={retrying}
    />
  );
}

export const Timeout: Story = {
  render: () => <RetryPreview />,
};

export const AiError: Story = {
  args: { code: "AI_ERROR" },
};

export const CardError: Story = {
  args: { code: "CARD_FORMAT_ERROR" },
};

export const LoginRequired: Story = {
  args: { code: "UNAUTHORIZED" },
};

export const SaveFailure: Story = {
  render: () => <SaveFailureBanner />,
};

export const InputValidation: Story = {
  render: () => (
    <div className="flex max-w-md flex-col gap-4">
      <Input label="직접 입력" error={getErrorMessage("EMPTY_MESSAGE")} />
      <Input label="인원" defaultValue="0" error={getErrorMessage("INVALID_ANSWER")} />
      <Button disabled>다음</Button>
    </div>
  ),
};
