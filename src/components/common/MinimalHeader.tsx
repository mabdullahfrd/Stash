/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useFinanceData, useFinanceUI } from '../../context/FinanceContext';
import { useAuth } from '../../context/AuthContext';
import { Moon, Sun, SlidersHorizontal } from 'lucide-react';
import { CURRENCY_REGISTRY } from '../../utils/currencies';
import { StashLogo } from './StashLogo';
import { PWAInstallButton } from './PWAInstallButton';

export const MinimalHeader: React.FC = () => {
  const { activeCurrency, netWorth } = useFinanceData();
  const { theme, setTheme, openSettingsModal, openHoldConvertModal } = useFinanceUI();

  const { user, isGuest } = useAuth();
  const displayName = user?.displayName || (isGuest ? 'Demo' : 'Personal');

  return (
    <header className="w-full px-4 sm:px-6 pt-4 pb-2 flex items-center justify-between gap-3">
      {/* Left: Editorial Wordmark & Account Context */}
      <div className="flex items-center gap-3 min-w-0">
        <StashLogo size="md" />
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-[15px] font-bold tracking-tight text-ink dark:text-paper">
              Stash
            </span>
            <span className="text-[11px] font-medium text-sage-500 dark:text-sage-400 truncate">
              · {displayName}
            </span>
          </div>
        </div>
      </div>

      {/* Right: Clean Single-Row Utility Controls */}
      <div className="flex items-center gap-1.5 shrink-0">
        <PWAInstallButton variant="compact" />
        <button
          type="button"
          onClick={() => openHoldConvertModal(netWorth.netWorth, activeCurrency)}
          className="h-9 px-3 rounded-xl bg-white dark:bg-night-card border border-black/[0.07] dark:border-white/[0.08] text-xs font-semibold text-ink dark:text-paper hover:bg-black/[0.02] dark:hover:bg-white/[0.04] transition tabular-nums flex items-center gap-1.5"
          title="Switch or convert currency"
        >
          <span className="text-sage-600 dark:text-sage-350 font-mono">
            {CURRENCY_REGISTRY[activeCurrency]?.symbol}
          </span>
          <span>{activeCurrency}</span>
        </button>

        <button
          type="button"
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          className="w-9 h-9 rounded-xl bg-white dark:bg-night-card border border-black/[0.07] dark:border-white/[0.08] text-sage-600 dark:text-sage-300 hover:text-ink dark:hover:text-white transition flex items-center justify-center"
          aria-label="Toggle theme"
          title="Toggle appearance"
        >
          {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
        </button>

        <button
          type="button"
          onClick={openSettingsModal}
          className="w-9 h-9 rounded-xl bg-white dark:bg-night-card border border-black/[0.07] dark:border-white/[0.08] text-sage-600 dark:text-sage-300 hover:text-ink dark:hover:text-white transition flex items-center justify-center"
          aria-label="Settings"
          title="Settings & Account"
        >
          <SlidersHorizontal className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
