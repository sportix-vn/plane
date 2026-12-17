/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

import React from "react";
import { observer } from "mobx-react";
import Link from "next/link";
import { AUTH_TRACKER_ELEMENTS } from "@plane/constants";
import { PageHead } from "@/components/core/page-title";
import { EAuthModes } from "@/helpers/authentication.helper";
import { useInstance } from "@/hooks/store/use-instance";

const authContentMap = {
  [EAuthModes.SIGN_IN]: {
    pageTitle: "Đăng nhập",
    text: "Chưa có tài khoản?",
    linkText: "Đăng ký",
    linkHref: "/sign-up",
  },
  [EAuthModes.SIGN_UP]: {
    pageTitle: "Đăng ký",
    text: "Đã có tài khoản?",
    linkText: "Đăng nhập",
    linkHref: "/sign-in",
  },
};

type AuthHeaderProps = {
  type: EAuthModes;
  hideBrandOnDesktop?: boolean;
};

export const AuthHeader = observer(function AuthHeader({ type, hideBrandOnDesktop = false }: AuthHeaderProps) {
  // store
  const { config } = useInstance();
  // derived values
  const enableSignUpConfig = config?.enable_signup ?? false;
  const content = authContentMap[type];

  return (
    <AuthHeaderBase
      pageTitle={content.pageTitle}
      hideBrandOnDesktop={hideBrandOnDesktop}
      additionalAction={
        enableSignUpConfig && (
          <div className="flex flex-col items-end text-center text-13 font-medium text-tertiary sm:flex-row sm:items-center sm:gap-2">
            <span className="text-body-sm-regular text-tertiary">{content.text}</span>
            <Link
              data-ph-element={AUTH_TRACKER_ELEMENTS.NAVIGATE_TO_SIGN_UP}
              href={content.linkHref}
              className="text-body-sm-semibold text-accent-primary hover:underline"
            >
              {content.linkText}
            </Link>
          </div>
        )
      }
    />
  );
});

type TAuthHeaderBase = {
  pageTitle: string;
  additionalAction?: React.ReactNode;
  hideBrandOnDesktop?: boolean;
};

export function AuthHeaderBase(props: TAuthHeaderBase) {
  const { pageTitle, additionalAction, hideBrandOnDesktop = false } = props;
  return (
    <>
      <PageHead title={pageTitle + " - Sportix"} />
      <div className="sticky top-0 flex w-full flex-shrink-0 items-center justify-between gap-6">
        <Link href="/" aria-label="Sportix" className={hideBrandOnDesktop ? "lg:hidden" : undefined}>
          <img
            src="/sportix-logo-dark.svg?v=2"
            alt="Sportix"
            width={111}
            height={23}
            className="h-5 w-auto dark:hidden"
          />
          <img
            src="/sportix-logo-white.svg?v=2"
            alt=""
            width={111}
            height={23}
            className="hidden h-5 w-auto dark:block"
          />
        </Link>
        {additionalAction}
      </div>
    </>
  );
}
