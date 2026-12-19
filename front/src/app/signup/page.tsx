"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export default function SignupPage() {
  const [errors, setErrors] = useState<{
    username?: string;
    password?: string;
    confirmPassword?: string;
  }>({});
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const username = String(data.get("username") ?? "").trim();
    const password = String(data.get("password") ?? "");
    const confirmPassword = String(data.get("confirmPassword") ?? "");

    const nextErrors = {
      username: /^[\p{L}\p{N}_]{2,20}$/u.test(username)
        ? undefined
        : "아이디는 문자, 숫자, 밑줄을 사용해 2~20자로 입력해 주세요.",
      password:
        password.length >= 8 && password.length <= 128
          ? undefined
          : "비밀번호는 8~128자로 입력해 주세요.",
      confirmPassword:
        confirmPassword && password === confirmPassword
          ? undefined
          : "비밀번호가 일치하지 않습니다.",
    };

    setErrors(nextErrors);
    setMessage("");

    if (nextErrors.username || nextErrors.password || nextErrors.confirmPassword) return;

    setMessage("입력 확인 완료. 실제 회원가입은 API 연동 후 가능합니다.");
  }

  return (
    <AuthLayout
      title="회원가입"
      subtitle="SIGN UP"
      slogan={"친구와 가는 여행도\n혼자 가는 여행도\n한 번의 대화로"}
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
          autoComplete="new-password"
          placeholder="8자 이상"
          error={errors.password}
        />

        <Input
          label="비밀번호 확인"
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          placeholder="한 번 더 입력해 주세요"
          error={errors.confirmPassword}
        />

        <Button type="submit" fullWidth>
          회원가입
        </Button>

        {message && (
          <p role="status" className="text-sm text-muted">
            {message}
          </p>
        )}
      </form>

      <p className="mt-5 text-center text-sm text-muted">
        이미 계정이 있나요?{" "}
        <Link href="/login" className="font-bold text-primary">
          로그인
        </Link>
      </p>
    </AuthLayout>
  );
}
