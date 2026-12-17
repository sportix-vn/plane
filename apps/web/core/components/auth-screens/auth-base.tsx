/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

import React from "react";
import Link from "next/link";
import { LayoutGrid, ListChecks, Trophy, Users } from "lucide-react";
import { AuthRoot } from "@/components/account/auth-forms/auth-root";
import "@/styles/sportix-auth.css";
import { EAuthModes } from "@/helpers/authentication.helper";
import { AuthFooter } from "./footer";
import { AuthHeader } from "./header";

type AuthBaseProps = {
  authType: EAuthModes;
};

const FEATURES = [
  {
    icon: ListChecks,
    title: "Quản lý công việc",
    detail: "Một nơi cho task, deadline và người phụ trách.",
  },
  {
    icon: LayoutGrid,
    title: "Rõ tiến độ",
    detail: "Theo dõi kế hoạch, cycle và kết quả theo tuần.",
  },
  {
    icon: Users,
    title: "Đồng bộ đội ngũ",
    detail: "Kết nối sản phẩm, vận hành, marketing và kinh doanh.",
  },
  {
    icon: Trophy,
    title: "Vận hành giải đấu",
    detail: "Theo dõi công việc triển khai giải và cộng đồng.",
  },
];

export function AuthBase({ authType }: AuthBaseProps) {
  const isSignUp = authType === EAuthModes.SIGN_UP;
  const brandTitle = isSignUp ? "Bắt đầu hành trình" : "Kết nối cộng đồng";
  const brandTitleAccent = isSignUp ? "cùng Sportix" : "thể thao";
  const brandDescription = isSignUp
    ? "Tạo tài khoản để cùng đội ngũ Sportix vận hành và phát triển."
    : "Không gian làm việc chung của đội ngũ Sportix.";

  return (
    <div className="sportix-auth relative grid min-h-screen w-full grid-cols-1 bg-[#F5F4F0] dark:bg-[#0D0D0C] lg:grid-cols-2">
      <aside className="relative hidden overflow-hidden bg-[#0A0A0A] p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <img
          src="/login-banner.jpg?v=2"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[#161512]/85" />

        <div className="relative z-10 flex items-center">
          <Link href="/" aria-label="Sportix">
            <img
              src="/sportix-logo-slogan-white.svg?v=2"
              alt="Sportix - Kết nối cộng đồng thể thao"
              width={180}
              height={58}
              className="h-auto w-[180px]"
            />
          </Link>
        </div>

        <div className="relative z-10 flex flex-1 flex-col justify-center py-12">
          <div className="max-w-lg space-y-8">
            <div>
              <h1 className="mb-4 text-4xl font-black tracking-tight xl:text-5xl">
                {brandTitle}
                <br />
                {brandTitleAccent}
              </h1>
              <p className="max-w-md text-lg leading-relaxed text-white/80">{brandDescription}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {FEATURES.map(({ icon: Icon, title, detail }) => (
                <div key={title} className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                  <div className="mb-3 flex size-10 items-center justify-center rounded-xl bg-white/10">
                    <Icon className="size-5" />
                  </div>
                  <p className="mb-1 text-sm font-bold">{title}</p>
                  <p className="text-xs leading-relaxed text-white/65">{detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-center gap-8 border-t border-white/10 pt-6 text-sm text-white/70">
          <a href="https://sportix.vn/dieu-khoan/chinh-sach-bao-mat" className="transition-colors hover:text-white">
            Chính sách bảo mật
          </a>
          <a href="https://sportix.vn/dieu-khoan/dieu-khoan-su-dung" className="transition-colors hover:text-white">
            Điều khoản
          </a>
          <a href="https://sportix.vn/lien-he" className="transition-colors hover:text-white">
            Liên hệ
          </a>
        </div>
      </aside>

      <div className="relative flex min-h-screen flex-col overflow-y-auto px-6 py-6 sm:px-10 lg:px-16">
        <AuthHeader type={authType} hideBrandOnDesktop />
        <div className="flex flex-1 items-center justify-center py-8">
          <div className="w-full max-w-[420px] rounded-2xl border border-[#E7E2DA] bg-white p-6 shadow-[0_1px_2px_rgba(22,21,18,0.04)] sm:p-8 dark:border-white/[0.08] dark:bg-[#161614] dark:shadow-none">
            <AuthRoot authMode={authType} />
          </div>
        </div>
        <AuthFooter />
      </div>
    </div>
  );
}
