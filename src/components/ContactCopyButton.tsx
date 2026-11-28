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
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback for older browsers / restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <div className="relative inline-flex items-center">
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-2.5 rounded-full border border-[#E6E2DA] bg-white hover:border-[#0B1120] px-5 py-2.5 text-sm font-medium text-[#0F172A] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6B472]"
      >
        {copied ? (
          <Check className="h-4 w-4 text-emerald-600" />
        ) : (
          <Copy className="h-4 w-4 text-[#475569]" />
        )}
        <span>{copied ? copiedLabel : copyLabel}</span>
        <span className="hidden sm:inline font-mono text-xs text-[#64748B]">· {email}</span>
      </button>

      {/* Accessible toast feedback */}
      <span
        role="status"
        aria-live="polite"
        className={`pointer-events-none absolute -top-11 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#0B1120] px-3 py-1 font-mono text-xs text-[#D6B472] shadow-lg transition-all duration-200 ${
          copied ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1'
        }`}
      >
        {copiedLabel}
      </span>
    </div>
  );
}
