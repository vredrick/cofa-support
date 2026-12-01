'use client';

import Icon from '@/components/Icon';

import { useState } from 'react';

export default function PrivacyNotice() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="bg-white rounded-2xl border border-ocean/8 shadow-card p-4 flex items-start gap-3">
      <Icon name="shield_lock" size={22} className="text-ocean flex-shrink-0 mt-0.5" />
      <div className="flex-1">
        <p className="text-base text-ink">
          <strong>Your data stays private.</strong> All information is processed locally in your browser. Nothing is sent to any server.
        </p>
      </div>
      <button
        onClick={() => setDismissed(true)}
        className="text-muted hover:text-ink p-1 rounded-lg hover:bg-surface transition-all"
        aria-label="Dismiss notice"
      >
        <Icon name="close" size={20} />
      </button>
    </div>
  );
}
