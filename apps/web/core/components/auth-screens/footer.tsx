/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

import React from "react";

export function AuthFooter() {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <span className="text-13 font-medium text-tertiary">Sportix · Kết nối cộng đồng thể thao</span>
      <div className="flex items-center justify-center gap-6 text-13 text-tertiary">
        <a
          href="https://sportix.vn/dieu-khoan/chinh-sach-bao-mat"
          className="transition-colors hover:text-primary"
        >
          Chính sách bảo mật
        </a>
        <a
          href="https://sportix.vn/dieu-khoan/dieu-khoan-su-dung"
          className="transition-colors hover:text-primary"
        >
          Điều khoản
        </a>
        <a href="https://sportix.vn/lien-he" className="transition-colors hover:text-primary">
          Liên hệ
        </a>
      </div>
    </div>
  );
}
