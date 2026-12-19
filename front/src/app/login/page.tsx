"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export default function LoginPage() {
  const [errors, setErrors] = useState<{ username?: string; password?: string }>({});
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const username = String(data.get("username") ?? "").trim();
    const password = String(data.get("password") ?? "");

    const nextErrors = {
      username: username ? undefined : "아이디를 입력해 주세요.",
      password: password ? undefined : "비밀번호를 입력해 주세요.",
    };

    setErrors(nextErrors);
    setMessage("");

    if (nextErrors.username || nextErrors.password) return;

    setMessage("입력 확인 완료. 실제 로그인은 API 연동 후 가능합니다.");
  }

  return (
    <AuthLayout
      title="로그인"
      subtitle="SIGN IN"
      slogan={"질문에 답하면\n이미지 카드로\n정리해 드려요"}
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
        <Input
          label="아이디"
          name="username"
          autoComplete="username"
          placeholder="아이디를 입력해 주세요"
          error={errors.username}
        />

        <Input
          label="비밀번호"
          name="password"
          type="password"
          autoComplete="current-password"
          error={errors.password}
        />

        <Button type="submit" fullWidth>
          로그인
        </Button>

        {message && (
          <p role="status" className="text-sm text-muted">
            {message}
          </p>
        )}
      </form>

      <p className="mt-5 text-center text-sm text-muted">
        계정이 없나요?{" "}
        <Link href="/signup" className="font-bold text-primary">
          회원가입
        </Link>
      </p>
    </AuthLayout>
  );
}
