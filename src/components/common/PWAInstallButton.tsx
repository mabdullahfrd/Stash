/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Download, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'compact' | 'card';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  variant = 'compact',
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) return null;

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => void install()}
        className={
          variant === 'card'
            ? 'w-full min-h-[44px] py-2.5 px-3.5 rounded-xl bg-night hover:bg-graphite dark:bg-lime dark:hover:bg-lime-press text-white dark:text-ink text-xs font-semibold flex items-center justify-center gap-2 transition whitespace-nowrap'
            : 'h-9 px-3 rounded-xl bg-lime hover:bg-lime-press text-ink text-xs font-semibold flex items-center gap-1.5 transition whitespace-nowrap shrink-0'
        }
      >
        <Download className="w-3.5 h-3.5 shrink-0" />
        <span>Install App</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className={
            variant === 'card'
              ? 'w-full min-h-[44px] py-2.5 px-3.5 rounded-xl bg-paper dark:bg-white/[0.06] hover:bg-black/[0.06] dark:hover:bg-white/[0.1] text-ink dark:text-paper text-xs font-semibold flex items-center justify-center gap-2 transition whitespace-nowrap'
              : 'h-9 px-3 rounded-xl bg-white dark:bg-night-card border border-black/[0.07] dark:border-white/[0.08] text-xs font-semibold text-ink dark:text-paper flex items-center gap-1.5 transition whitespace-nowrap shrink-0'
          }
        >
          <Smartphone className="w-3.5 h-3.5 shrink-0" />
          <span>Install App</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
            <div className="w-full max-w-sm rounded-[24px] bg-white dark:bg-night-card p-6 border border-black/[0.08] dark:border-white/[0.08] shadow-2xl space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-ink dark:text-paper">
                  Install Stash on iPhone
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Close install instructions"
                  className="w-8 h-8 rounded-full bg-paper dark:bg-white/[0.06] flex items-center justify-center text-sage-600 dark:text-sage-300"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs text-sage-600 dark:text-sage-300 leading-relaxed">
                1. Tap the <strong>Share</strong> icon in Safari.<br />
                2. Scroll down and tap <strong>Add to Home Screen</strong>.
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="w-full min-h-[44px] rounded-xl bg-night dark:bg-lime text-white dark:text-ink text-xs font-semibold"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
