'use client';

import { useState } from 'react';
import { App } from 'antd';
import { CheckOutlined, CopyOutlined } from '@ant-design/icons';
import { copyToClipboard } from '@/lib/utils';

interface CopyButtonProps {
  text: string;
  label?: string;
  successMessage?: string;
  className?: string;
  ariaLabel?: string;
}

export function CopyButton({
  text,
  label = 'Copy',
  successMessage = 'Copied to clipboard',
  className,
  ariaLabel,
}: CopyButtonProps) {
  const { message } = App.useApp();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await copyToClipboard(text);
      setCopied(true);
      message.success(successMessage);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      message.error('Could not copy to clipboard');
    }
  };

  return (
    <button
      type="button"
      className={className}
      onClick={handleCopy}
      aria-label={ariaLabel ?? label}
    >
      {copied ? <CheckOutlined /> : <CopyOutlined />}
      <span>{copied ? 'Copied' : label}</span>
    </button>
  );
}
