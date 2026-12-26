'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CopyEmailButtonProps {
  email: string;
}

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? 'Email address copied' : 'Copy email address'}
      className="mt-2 inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border border-border/80 bg-card px-3 py-1 text-xs font-medium text-muted-foreground transition hover:border-primary/40 hover:text-primary"
    >
      {copied ? (
        <>
          <Check aria-hidden="true" className="size-3.5 text-primary" />
          <span className="text-primary">Copied</span>
        </>
      ) : (
        <>
          <Copy aria-hidden="true" className="size-3.5" />
          <span>Copy email</span>
        </>
      )}
    </button>
  );
}
