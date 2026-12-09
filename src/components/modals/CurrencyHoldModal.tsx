/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useId } from 'react';
import { useFinanceData, useFinanceUI } from '../../context/FinanceContext';
import { X, Check } from 'lucide-react';
import { CurrencyCode } from '../../types/finance';
import { formatCurrency, convertCurrency, CURRENCY_REGISTRY } from '../../utils/currencies';
import { ModalShell } from '../common/ModalShell';

export const CurrencyHoldModal: React.FC = () => {
  const { rates, activeCurrency, setActiveCurrency, ratesSource } = useFinanceData();
  const { holdConvertAmount, closeHoldConvertModal } = useFinanceUI();
  const titleId = useId();

  if (!holdConvertAmount) return null;

  const { amount, sourceCurrency } = holdConvertAmount;
  const currencies: CurrencyCode[] = ['KRW', 'USD', 'EUR', 'PKR'];

  return (
    <ModalShell
      isOpen={Boolean(holdConvertAmount)}
      onClose={closeHoldConvertModal}
      labelledBy={titleId}
      maxWidthClass="max-w-sm"
    >
      <div className="px-6 pt-5 pb-3.5 flex items-center justify-between border-b border-black/[0.06] dark:border-white/[0.07]">
        <div>
          <h2 id={titleId} className="text-sm font-bold text-ink dark:text-paper">
            Currency Conversion
          </h2>
          <span className="text-[11px] text-sage-500 dark:text-sage-400">
            {ratesSource === 'live'
              ? 'KRW, USD, EUR, and PKR live daily rates'
              : 'KRW, USD, EUR, and PKR reference rates'}
          </span>
        </div>
        <button
          type="button"
          onClick={closeHoldConvertModal}
          className="w-8 h-8 rounded-full bg-paper dark:bg-white/[0.06] flex items-center justify-center text-sage-600 dark:text-sage-300"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="p-5 space-y-4 overflow-y-auto no-scrollbar">
        <div className="p-4 rounded-2xl bg-night dark:bg-night-deep text-white text-center border border-white/[0.08]">
          <span className="text-xs font-medium text-white/65 block">
            Selected Amount ({sourceCurrency})
          </span>
          <span className="text-2xl font-bold font-mono tabular-nums block mt-1">
            {formatCurrency(amount, sourceCurrency)}
          </span>
        </div>

        <div className="space-y-2">
          {currencies.map((curr) => {
            const converted = convertCurrency(amount, sourceCurrency, curr, rates);
            const isPrimary = activeCurrency === curr;
            const meta = CURRENCY_REGISTRY[curr];

            return (
              <div
                key={curr}
                className={`flex items-center justify-between p-3 rounded-xl border transition ${
                  isPrimary
                    ? 'bg-paper-soft dark:bg-night-raised border-night dark:border-lime'
                    : 'bg-paper dark:bg-night-deep border-black/[0.06] dark:border-white/[0.06]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-lg bg-white dark:bg-night-card border border-black/[0.06] dark:border-white/[0.06] text-ink dark:text-paper font-semibold text-xs flex items-center justify-center font-mono">
                    {meta.symbol}
                  </span>
                  <div>
                    <span className="text-xs font-semibold text-ink dark:text-paper block">
                      {curr}
                    </span>
                    <span className="text-[10px] text-sage-500 dark:text-sage-400 block">
                      {meta.name}
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-sm font-bold font-mono text-ink dark:text-paper tabular-nums block">
                    {formatCurrency(converted, curr)}
                  </span>
                  {isPrimary ? (
                    <span className="text-[10px] font-semibold text-ink dark:text-lime inline-flex items-center gap-0.5">
                      <Check className="w-2.5 h-2.5" />
                      Primary
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActiveCurrency(curr)}
                      className="text-[10px] font-medium text-sage-500 dark:text-sage-400 hover:text-ink dark:hover:text-white transition"
                    >
                      Set primary
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={closeHoldConvertModal}
          className="w-full py-3 rounded-xl bg-night dark:bg-lime text-white dark:text-ink font-semibold text-xs transition"
        >
          Done
        </button>
      </div>
    </ModalShell>
  );
};
