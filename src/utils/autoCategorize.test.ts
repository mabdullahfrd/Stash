/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_CATEGORIES } from '../data/seedData.ts';
import { categorizeItemOrUncategorized, inferCategoryForItem } from './autoCategorize.ts';

test('Auto-categorizes common grocery, coffee, treat, dining, study, and transit items', () => {
  const eggs = inferCategoryForItem('Grade-A Eggs', INITIAL_CATEGORIES, 'expense');
  assert.equal(eggs?.categoryId, 'cat-groceries');

  const coffee = inferCategoryForItem('Mega Coffee Iced Latte', INITIAL_CATEGORIES, 'expense');
  assert.equal(coffee?.categoryId, 'cat-coffee');

  const drink = inferCategoryForItem('Orange Juice & Iced Tea', INITIAL_CATEGORIES, 'expense');
  assert.equal(drink?.categoryId, 'cat-drinks');

  const soda = inferCategoryForItem('Coca Cola Zero', INITIAL_CATEGORIES, 'expense');
  assert.equal(soda?.categoryId, 'cat-drinks');

  const iceCream = inferCategoryForItem('Baskin Robbins pint', INITIAL_CATEGORIES, 'expense');
  assert.equal(iceCream?.categoryId, 'cat-icecream');

  const meal = inferCategoryForItem('Lunch Kimbap & Tteokbokki', INITIAL_CATEGORIES, 'expense');
  assert.equal(meal?.categoryId, 'cat-dining');

  const textbook = inferCategoryForItem('Kyobo Bookstore Textbook', INITIAL_CATEGORIES, 'expense');
  assert.equal(textbook?.categoryId, 'cat-study');

  const metro = inferCategoryForItem('T-Money Subway Recharge', INITIAL_CATEGORIES, 'expense');
  assert.equal(metro?.categoryId, 'cat-transit');
});

test('Respects word boundaries and specificity rules for Chocolate bar, Apple Music, Campus Cafeteria Lunch, Smart Store, Price tag', () => {
  const choco = categorizeItemOrUncategorized('Chocolate bar', INITIAL_CATEGORIES, 'expense');
  assert.equal(choco.name, 'Treats & Snacks');

  const macaron = categorizeItemOrUncategorized('Strawberry Macaron', INITIAL_CATEGORIES, 'expense');
  assert.equal(macaron.name, 'Treats & Snacks');

  const appleMusic = categorizeItemOrUncategorized('Apple Music', INITIAL_CATEGORIES, 'expense');
  assert.equal(appleMusic.name, 'Subscriptions');

  const cafeteria = categorizeItemOrUncategorized('Campus Cafeteria Lunch', INITIAL_CATEGORIES, 'expense');
  assert.equal(cafeteria.name, 'Campus Cafeteria (학식)');

  const smartStore = categorizeItemOrUncategorized('Smart Store', INITIAL_CATEGORIES, 'expense');
  assert.equal(smartStore.name, 'Uncategorized');

  const priceTag = categorizeItemOrUncategorized('Price tag', INITIAL_CATEGORIES, 'expense');
  assert.equal(priceTag.name, 'Uncategorized');
});

test('Auto-categorizes expanded expense and income categories accurately', () => {
  assert.equal(inferCategoryForItem('Netflix Standard Plan', INITIAL_CATEGORIES, 'expense')?.categoryId, 'cat-subscriptions');
  assert.equal(inferCategoryForItem('Anytime Fitness Gym Membership', INITIAL_CATEGORIES, 'expense')?.categoryId, 'cat-fitness');
  assert.equal(inferCategoryForItem('Olive Young Skincare Serum', INITIAL_CATEGORIES, 'expense')?.categoryId, 'cat-beauty');
  assert.equal(inferCategoryForItem('CGV Cinema Movie Ticket', INITIAL_CATEGORIES, 'expense')?.categoryId, 'cat-entertainment');
  assert.equal(inferCategoryForItem('Korean Air Flight Ticket', INITIAL_CATEGORIES, 'expense')?.categoryId, 'cat-travel');
  assert.equal(inferCategoryForItem('Laundry Detergent & Tissues', INITIAL_CATEGORIES, 'expense')?.categoryId, 'cat-household');
  assert.equal(inferCategoryForItem('MacBook USB-C Charger', INITIAL_CATEGORIES, 'expense')?.categoryId, 'cat-tech');
  assert.equal(inferCategoryForItem('Friend Birthday Gift', INITIAL_CATEGORIES, 'expense')?.categoryId, 'cat-gifts');
  assert.equal(inferCategoryForItem('Emergency Fund Deposit', INITIAL_CATEGORIES, 'expense')?.categoryId, 'cat-savings');

  assert.equal(inferCategoryForItem('Upwork Freelance UI Design', INITIAL_CATEGORIES, 'income')?.categoryId, 'cat-freelance');
  assert.equal(inferCategoryForItem('University Merit Scholarship', INITIAL_CATEGORIES, 'income')?.categoryId, 'cat-scholarship');
  assert.equal(inferCategoryForItem('Toss Savings Interest Dividend', INITIAL_CATEGORIES, 'income')?.categoryId, 'cat-investments');
  assert.equal(inferCategoryForItem('Coupang Order Refund', INITIAL_CATEGORIES, 'income')?.categoryId, 'cat-refunds');
});

test('Auto-categorizes charity keywords and income keywords accurately', () => {
  const zakat = inferCategoryForItem('Monthly Zakat Donation', INITIAL_CATEGORIES, 'expense');
  assert.equal(zakat?.categoryId, 'cat-charity');
  assert.equal(zakat?.isCharity, true);

  const stipend = inferCategoryForItem('Engineering Internship Stipend', INITIAL_CATEGORIES, 'income');
  assert.equal(stipend?.categoryId, 'cat-placement');

  const tutoring = inferCategoryForItem('Math Tutoring 2hrs', INITIAL_CATEGORIES, 'income');
  assert.equal(tutoring?.categoryId, 'cat-tutoring');
});

test('Returns null for empty or unknown text without forcing category changes', () => {
  assert.equal(inferCategoryForItem('', INITIAL_CATEGORIES, 'expense'), null);
  assert.equal(inferCategoryForItem('a', INITIAL_CATEGORIES, 'expense'), null);
  assert.equal(inferCategoryForItem('Miscellaneous Item XYZ', INITIAL_CATEGORIES, 'expense'), null);
});

test('Student-life categories: tuition, dorm, convenience store, printing, courses, clubs, insurance, visa, remittance, part-time', () => {
  const cases: Array<[string, 'expense' | 'income', string]> = [
    ['2학기 등록금', 'expense', 'cat-tuition'],
    ['Dormitory fee spring semester', 'expense', 'cat-dorm'],
    ['고시원 월세', 'expense', 'cat-dorm'],
    ['학생식당 점심', 'expense', 'cat-cafeteria'],
    ['GS25 편의점 결제', 'expense', 'cat-convenience'],
    ['GS25 삼각김밥', 'expense', 'cat-dining'],
    ['CU', 'expense', 'cat-convenience'],
    ['도서관 복사 제본', 'expense', 'cat-printing'],
    ['TOPIK 응시료', 'expense', 'cat-courses'],
    ['동아리 회비', 'expense', 'cat-clubs'],
    ['국민건강보험 11월', 'expense', 'cat-insurance'],
    ['출입국 외국인등록 수수료', 'expense', 'cat-visa'],
    ['SentBe 해외송금', 'expense', 'cat-remittance'],
    ['편의점 알바 급여', 'income', 'cat-parttime'],
  ];
  for (const [text, type, expected] of cases) {
    assert.equal(categorizeItemOrUncategorized(text, INITIAL_CATEGORIES, type).id, expected, text);
  }
  // The broad rules still work for everyday items
  assert.equal(categorizeItemOrUncategorized('Grade-A Eggs', INITIAL_CATEGORIES, 'expense').id, 'cat-groceries');
  assert.equal(categorizeItemOrUncategorized('Kyobo textbook', INITIAL_CATEGORIES, 'expense').id, 'cat-study');
});
