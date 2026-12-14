import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import type { ButtonProps } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { track } from "@/lib/analytics";

type RegisterButtonProps = {
  children?: ReactNode;
  /** Where on the site the button sits; sent with the analytics event. */
  location: string;
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  className?: string;
  arrow?: boolean;
};

/** Sends the visitor to the existing Naesten registration flow. */
export function RegisterButton({
  children = "Maak je kluis aan",
  location,
  variant = "hero",
  size = "xl",
  className,
  arrow = true,
}: RegisterButtonProps) {
  return (
    <Button asChild variant={variant} size={size} className={className}>
      <a
        href={siteConfig.links.register}
        onClick={() => track("registration_cta_click", { location })}
      >
        {children}
        {arrow ? <ArrowRight aria-hidden="true" /> : null}
      </a>
    </Button>
  );
}

export function LoginLink({ className, location }: { className?: string; location: string }) {
  return (
    <a
      href={siteConfig.links.login}
      className={className}
      onClick={() => track("login_click", { location })}
    >
      Inloggen
    </a>
  );
}
