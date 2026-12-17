/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

import React from "react";
import Link from "next/link";
import { EAuthModes } from "@plane/constants";

interface TermsAndConditionsProps {
  authType?: EAuthModes;
}

const LEGAL_LINKS = {
  termsOfService: "https://sportix.vn/dieu-khoan/dieu-khoan-su-dung",
  privacyPolicy: "https://sportix.vn/dieu-khoan/chinh-sach-bao-mat",
} as const;

const MESSAGES = {
  [EAuthModes.SIGN_UP]: "Bằng cách tạo tài khoản, bạn đồng ý với",
  [EAuthModes.SIGN_IN]: "Bằng cách đăng nhập, bạn đồng ý với",
} as const;

function LegalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="text-secondary" target="_blank" rel="noopener noreferrer">
      <span className="text-13 font-medium underline hover:cursor-pointer">{children}</span>
    </Link>
  );
}

export function TermsAndConditions({ authType = EAuthModes.SIGN_IN }: TermsAndConditionsProps) {
  return (
    <div className="flex items-center justify-center">
      <p className="text-center text-13 text-tertiary">
        {MESSAGES[authType]}{" "}
        <LegalLink href={LEGAL_LINKS.termsOfService}>Điều khoản dịch vụ</LegalLink> và{" "}
        <LegalLink href={LEGAL_LINKS.privacyPolicy}>Chính sách bảo mật</LegalLink> của Sportix.
      </p>
    </div>
  );
}
