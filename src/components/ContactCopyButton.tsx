import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface ContactCopyButtonProps {
  email: string;
  copyLabel: string;
  copiedLabel: string;
}

export default function ContactCopyButton({
  email,
  copyLabel,
  copiedLabel,
}: ContactCopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(email);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2400);
        return;
      } catch {
        // Fall through to selection copy below
      }
    }

    const textarea = document.createElement('textarea');
    textarea.value = email;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const copyFn = (document as Document & { execCommand?: (cmd: string) => boolean }).execCommand;
    copyFn?.call(document, 'copy');
    document.body.removeChild(textarea);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  };

  return (
    <div className="relative inline-flex items-center">
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white hover:bg-[#FAFAFA] hover:border-zinc-300 px-4 py-2.5 text-sm font-medium text-[#0F172A] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A]"
      >
        {copied ? (
          <Check className="h-4 w-4 text-emerald-600" />
        ) : (
          <Copy className="h-4 w-4 text-slate-500" />
        )}
        <span>{copied ? copiedLabel : copyLabel}</span>
        <span className="hidden sm:inline font-mono text-xs text-slate-500">· {email}</span>
      </button>

      <span
        role="status"
        aria-live="polite"
        className={`pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#0F172A] px-2.5 py-1 font-mono text-xs text-white shadow-md transition-all duration-150 ${
          copied ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1'
        }`}
      >
        {copiedLabel}
      </span>
    </div>
  );
}
