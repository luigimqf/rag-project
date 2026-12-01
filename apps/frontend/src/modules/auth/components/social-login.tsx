"use client";

import { useState, useTransition } from "react";
import { Button } from "@/ui/button";
import { Spinner } from "@/ui/spinner";
import { SOCIAL_PROVIDERS } from "../constants/social-providers";
import { signInWithProvider } from "../services/auth.service";
import type { SocialProvider } from "../types/auth";
import { SOCIAL_ICONS } from "./social-icons";

type SocialLoginProps = {
  callbackUrl?: string | null;
  disabled?: boolean;
};

export function SocialLogin({ callbackUrl, disabled = false }: SocialLoginProps) {
  const [isPending, startTransition] = useTransition();
  const [pendingProvider, setPendingProvider] = useState<SocialProvider | null>(null);

  const handleSignIn = (provider: SocialProvider) => {
    setPendingProvider(provider);
    startTransition(async () => {
      await signInWithProvider(provider, callbackUrl);
      setPendingProvider(null);
    });
  };

  return (
    <div className="grid grid-cols-3 gap-3">
      {SOCIAL_PROVIDERS.map(({ id, label }) => {
        const Icon = SOCIAL_ICONS[id];
        const isLoading = isPending && pendingProvider === id;

        return (
          <Button
            key={id}
            type="button"
            variant="outline"
            size="lg"
            aria-label={`Entrar com ${label}`}
            disabled={disabled || isPending}
            onClick={() => handleSignIn(id)}
          >
            {isLoading ? <Spinner /> : <Icon className="size-4" />}
            <span className="sr-only sm:not-sr-only">{label}</span>
          </Button>
        );
      })}
    </div>
  );
}
