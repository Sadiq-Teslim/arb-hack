"use client";

import { useState } from "react";
import { EyeIcon, EyeOffIcon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/Icon";

export function PasswordInput({
  name = "password",
  placeholder = "Enter your password",
  required = true
}: {
  name?: string;
  placeholder?: string;
  required?: boolean;
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="password-wrap">
      <input
        name={name}
        type={visible ? "text" : "password"}
        placeholder={placeholder}
        required={required}
      />
      <button
        aria-label={visible ? "Hide password" : "Show password"}
        className="password-toggle"
        onClick={() => setVisible((current) => !current)}
        type="button"
      >
        <Icon icon={visible ? EyeOffIcon : EyeIcon} size={20} />
      </button>
    </div>
  );
}
