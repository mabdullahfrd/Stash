/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ONBOARDING_SLIDES,
  clampSlideIndex,
  getPreviewAccountBalances,
  resolveInitialPreAuthStage,
} from './onboardingFlow';
import { INITIAL_TRANSACTIONS } from '../data/seedData';
import { localDateString } from './dates';
import { defaultCurrencyForPreset } from './koreanBanks';

test('resolveInitialPreAuthStage defaults to splash and respects autostart query', () => {
  assert.equal(resolveInitialPreAuthStage(''), 'splash');
  assert.equal(resolveInitialPreAuthStage('?foo=bar'), 'splash');
  assert.equal(resolveInitialPreAuthStage('?autostart=1'), 'auth');
  assert.equal(resolveInitialPreAuthStage('?skipIntro=1'), 'auth');
});

test('clampSlideIndex stays bounded across all onboarding slides', () => {
  assert.equal(ONBOARDING_SLIDES.length, 3);
  assert.equal(clampSlideIndex(-2), 0);
  assert.equal(clampSlideIndex(0), 0);
  assert.equal(clampSlideIndex(1), 1);
  assert.equal(clampSlideIndex(2), 2);
  assert.equal(clampSlideIndex(10), 2);
});

test('demo transactions always fall inside the current month', () => {
  const monthPrefix = localDateString().slice(0, 7);
  for (const tx of INITIAL_TRANSACTIONS) {
    assert.equal(tx.date.slice(0, 7), monthPrefix, `${tx.merchant} is dated ${tx.date}`);
    assert.ok(tx.date <= localDateString(), `${tx.merchant} is in the future`);
  }
});

test('defaultCurrencyForPreset: Korean banks start in won, global pocket in a foreign currency', () => {
  assert.equal(defaultCurrencyForPreset('kakao', 'USD'), 'KRW');
  assert.equal(defaultCurrencyForPreset('hana', 'KRW'), 'KRW');
  assert.equal(defaultCurrencyForPreset('global', 'KRW'), 'USD');
  assert.equal(defaultCurrencyForPreset('global', 'EUR'), 'EUR');
  assert.equal(defaultCurrencyForPreset('cash', 'PKR'), 'PKR');
});

test('getPreviewAccountBalances shows the same balances Demo Mode starts with', () => {
  const krw = getPreviewAccountBalances('KRW');
  assert.equal(krw.hanaFormatted, '₩2,532,500');
  assert.equal(krw.tossFormatted, '₩240,300');
  assert.equal(krw.totalFormatted, '₩2,772,800');

  const usd = getPreviewAccountBalances('USD');
  assert.ok(usd.hanaFormatted.startsWith('$'));
  assert.ok(usd.tossFormatted.startsWith('$'));
  assert.ok(usd.totalFormatted.startsWith('$'));
});
