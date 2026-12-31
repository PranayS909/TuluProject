// Run with: npm test
import test from 'node:test';
import assert from 'node:assert/strict';
import { buildEmail, childSummary, weekEnd, UNITS } from '../supabase/functions/_shared/report.mjs';

const child = (over = {}) => ({ name: 'Anu', days: 4, xp: 220, streak: 4, finished: ['unit-questions'], working_on: 'unit-body', stories: [], ...over });
const settings = { siteUrl: 'https://tulu.example/', from: 'Learn Tulu <a@tulu.example>' };
const report = (children) => ({ email: 'p@example.com', token: 'tok', children });

test('an active week lists practice, XP, streak and units', () => {
  const mail = buildEmail(report([child()]), settings);
  assert.equal(mail.subject, "Anu's week in Tulu");
  assert.match(mail.text, /Practised 4 of 7 days · 220 XP earned · 4-day streak/);
  assert.match(mail.text, /Finished: Unit 3, Asking Questions/);
  assert.match(mail.text, /Working on: Unit 4, My Body and Colours/);
  assert.match(mail.text, /https:\/\/tulu\.example\/unsubscribe\.html\?token=tok/);
});

test('a quiet week gets a kind note without numbers', () => {
  const s = childSummary(child({ days: 0, xp: 0, streak: 0, finished: [], working_on: null }));
  assert.equal(s.heading, 'Anu took a break this week');
  assert.equal(s.lines.length, 1);
});

test('several children share one email', () => {
  const mail = buildEmail(report([child(), child({ name: 'Ravi' })]), settings);
  assert.equal(mail.subject, 'Your children’s week in Tulu');
  assert.match(mail.text, /Anu's week[\s\S]*Ravi's week/);
});

test('names cannot add HTML or break the subject line', () => {
  const mail = buildEmail(report([child({ name: '<img src=x>\nBcc: z' })]), settings);
  assert.doesNotMatch(mail.html, /<img/);
  assert.doesNotMatch(mail.subject, /\n/);
});

test('the week ends on the latest Sunday in India', () => {
  assert.equal(weekEnd(new Date('2027-01-03T12:30:00Z')), '2027-01-03'); // Sunday 6 pm IST
  assert.equal(weekEnd(new Date('2027-01-02T19:00:00Z')), '2027-01-03'); // already Sunday in India
  assert.equal(weekEnd(new Date('2027-01-06T12:00:00Z')), '2027-01-03'); // a late run on Wednesday
});

test('every unit has a name and a phrase', () => {
  assert.equal(Object.keys(UNITS).length, 10);
  for (const u of Object.values(UNITS)) assert.ok(u.name && u.say.length === 2);
});
