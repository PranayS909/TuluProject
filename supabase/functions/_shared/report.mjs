/* ===================================================================
   WEEKLY REPORT EMAIL — turns the data from reports_due() into an
   email. No network or database here, so it can be tested with Node
   (tests/report.test.mjs).
=================================================================== */

// Unit names mirror COURSES in account-shared.js. `say` is a phrase to try
// together; each one is already taught in the course.
export const UNITS = {
  'unit-1':         { name: 'Unit 1, First Words',              say: ['Namaskara', 'Hello'] },
  'unit-2':         { name: 'Unit 2, Me, You and My Family',    say: ['Erena pudar enchina?', 'What is your name?'] },
  'unit-questions': { name: 'Unit 3, Asking Questions',         say: ['undu dAde?', 'What is this?'] },
  'unit-body':      { name: 'Unit 4, My Body and Colours',      say: ['Yencha ullar?', 'How are you?'] },
  'unit-market':    { name: 'Unit 5, At the Market',            say: ['nekk Eth?', 'How much is this?'] },
  'unit-home':      { name: 'Unit 6, Home and Kitchen',         say: ['Vanas bhaari laikeyundu', 'The food is very tasty'] },
  'unit-verbs':     { name: 'Unit 7, Actions and Tenses',       say: ['Ulai bale', 'Come in'] },
  'unit-3':         { name: 'Unit 8, Reading Tulu',             say: ['Swagatha', 'Welcome'] },
  'unit-5':         { name: 'Unit 9, Out and About',            say: ['Kudlag pova', 'Let’s go to Mangaluru'] },
  'unit-4':         { name: 'Unit 10, Culture and Celebrations', say: ['Bisu Parba', 'Tulu New Year'] },
};
const STORIES = { 'story-red': 'Little Red Riding Hood', 'story-bisu': 'Anu’s Bisu Holiday' };
const DEFAULT_SAY = ['Yencha undu?', 'How is it going?'];

const esc = (s) => String(s).replace(/[&<>"']/g, (c) =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const oneLine = (s) => String(s).replace(/\s+/g, ' ').trim();
const unitName = (key) => (UNITS[key] ? UNITS[key].name : key);

// The Sunday the report covers up to, as YYYY-MM-DD in India.
export function weekEnd(now = new Date()) {
  const ist = new Date(now.getTime() + 5.5 * 3600 * 1000);
  ist.setUTCDate(ist.getUTCDate() - ist.getUTCDay());
  return ist.toISOString().slice(0, 10);
}

// Plain-text lines for one child: { heading, lines: [[label, text], …] }
export function childSummary(child) {
  const name = oneLine(child.name);
  if (!child.days) {
    return {
      heading: `${name} took a break this week`,
      lines: [['', `No Tulu practice this week, and that's fine. If you'd like to start again together, try saying “${DEFAULT_SAY[0]}” (${DEFAULT_SAY[1]})`]],
    };
  }
  const stats = [`Practised ${child.days} of 7 days`];
  if (child.xp) stats.push(`${child.xp} XP earned`);
  if (child.streak > 1) stats.push(`${child.streak}-day streak`);
  const lines = [['', stats.join(' · ')]];
  if (child.finished.length) lines.push(['Finished', child.finished.map(unitName).join('; ')]);
  if (child.working_on) lines.push(['Working on', unitName(child.working_on)]);
  if (child.stories.length) lines.push(['Stories', child.stories.map((s) => STORIES[s] || s).join('; ')]);
  const latest = child.finished[child.finished.length - 1] || child.working_on;
  const [tulu, en] = (UNITS[latest] && UNITS[latest].say) || DEFAULT_SAY;
  lines.push(['Try together', `say “${tulu}” (${en})`]);
  return { heading: `${name}'s week in Tulu`, lines };
}

export function buildEmail(report, { siteUrl, from }) {
  const site = siteUrl.replace(/\/+$/, '');
  const unsubscribe = `${site}/unsubscribe.html?token=${encodeURIComponent(report.token)}`;
  const family = `${site}/settings.html#family`;
  const children = report.children.map(childSummary);
  const subject = children.length === 1 ? children[0].heading : 'Your children’s week in Tulu';

  const text = [
    ...children.map((c) => [c.heading, ...c.lines.map(([l, t]) => (l ? `${l}: ${t}` : t))].join('\n')),
    `See more on your Family page: ${family}`,
    `You get this email because you turned on weekly reports on Learn Tulu.\nStop these emails: ${unsubscribe}`,
  ].join('\n\n');

  const html = `<!DOCTYPE html><html lang="en"><body style="margin:0;padding:24px;background:#f9faf7;font-family:Arial,sans-serif;color:#2c2c2c;">
<div style="max-width:520px;margin:0 auto;background:#ffffff;border:1px solid #dee2de;border-radius:12px;padding:28px;">
${children.map((c) => `<h1 style="font-family:Georgia,serif;font-weight:400;font-size:24px;margin:0 0 12px;">${esc(c.heading)}</h1>
${c.lines.map(([l, t]) => `<p style="font-size:15px;line-height:1.5;margin:0 0 8px;">${l ? `<strong>${esc(l)}:</strong> ` : ''}${esc(t)}</p>`).join('\n')}`).join('\n<hr style="border:0;border-top:1px solid #dee2de;margin:24px 0;">\n')}
<p style="margin:24px 0 0;font-size:15px;"><a href="${esc(family)}" style="color:#0081c0;">See more on your Family page</a></p>
</div>
<p style="max-width:520px;margin:16px auto 0;font-size:12px;line-height:1.5;color:#646464;">You get this email because you turned on weekly reports on Learn Tulu. <a href="${esc(unsubscribe)}" style="color:#646464;">Stop these emails</a></p>
</body></html>`;

  return { from, to: [report.email], subject, html, text, headers: { 'List-Unsubscribe': `<${unsubscribe}>` } };
}
