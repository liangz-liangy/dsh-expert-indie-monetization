/**
 * Deterministic brief builder for the indie open-source monetization expert.
 *
 * Pure module: no Harness imports, so it can be exercised with plain `node`.
 */

const PHASES = {
    'no-users': {
        label: 'repository exists, no audience yet',
        judgement: 'Sell a service, not a product. A digital pack needs traffic × conversion, and traffic here is close to zero; one precise person who wants the work done is enough to start.',
        firstMove: 'Rewrite the README top screen so a stranger knows what this is for in 30 seconds, then take one paid request by hand.',
        deliverables: [
            { file: 'README.md', why: 'First screen: what it does, for whom, and the one next step — install, or buy.' },
            { file: 'examples/', why: 'Two or three runnable examples; a stranger must reproduce a result in under ten minutes.' },
            { file: '.github/ISSUE_TEMPLATE/commercial.md', why: 'A separate lane for "can you do this for us", so sales questions do not bury bugs.' },
            { file: 'docs/service-offer.md', why: 'One page describing the paid engagement you will actually accept, with a price and a turnaround.' },
        ],
    },
    'users-no-revenue': {
        label: 'people use it, nobody has paid',
        judgement: 'Price the service before the product. The first paid thing is usually a review, a setup or a custom job — high price, one buyer, no storefront needed.',
        firstMove: 'Publish one fixed-scope service with a price on it this week, and route every commercial issue to that page.',
        deliverables: [
            { file: 'docs/service-offer.md', why: 'Fixed scope, fixed price, fixed turnaround; no "contact us for pricing".' },
            { file: 'docs/pricing.md', why: 'Written rationale for each number: what it saves the buyer, not how long it took you.' },
            { file: 'docs/payments.md', why: 'Which rail works from your jurisdiction, what it costs, what it cannot do.' },
            { file: 'README.md', why: 'One call to action above the fold; keep it to a single sentence.' },
        ],
    },
    'revenue-scaling': {
        label: 'revenue exists, want to grow it',
        judgement: 'Growth comes from delivery repeatability, not from a bigger backlog. Turn the service into a repeatable pack, keep the service as the high-price tier.',
        firstMove: 'Write the delivery checklist for the last three paid jobs; every step you repeated becomes part of the product.',
        deliverables: [
            { file: 'docs/pro-pack.md', why: 'Contents, format, updates policy, and what is explicitly not included.' },
            { file: 'docs/refund-policy.md', why: 'Stated up front; unclear refunds cost more in disputes than in refunds.' },
            { file: 'docs/funnel-metrics.md', why: 'Which three numbers you watch weekly, and the threshold that triggers a change.' },
            { file: 'docs/support-sla.md', why: 'Response window you can evidence for a month before you publish it.' },
        ],
    },
};

const PRICING = [
    { item: 'digital pack (tool)', cn: '¥299', global: '$29', note: 'launch offer ¥199 / $19 for 7 days, then back up' },
    { item: 'digital pack (templates or docs)', cn: '¥199', global: '$29', note: 'launch offer ¥99 / $19' },
    { item: 'custom build', cn: '¥899 起', global: '$149 起', note: '+¥300 per added module' },
    { item: 'review or consultation', cn: '¥499 / 次', global: '$69', note: '30 minutes plus a written conclusion' },
    { item: 'corporate workshop', cn: '¥1,999 / 场', global: '—', note: 'past this point, switch to the enterprise expert' },
];

const CHANNELS = {
    cn: [
        '公众号 / 掘金 / 知乎 — long form, searchable, slow compounding',
        'V2EX / 即刻 — one-off launch posts, fast decay',
        '爱发电 or a self-hosted page — sponsorship and one-off sales; check the payout minimum before relying on it',
    ],
    global: [
        'Substack — email list you own, the only channel that survives a platform change',
        'Hacker News / Reddit — a single well-timed post, not a campaign',
        'X — distribution for the demo, not for the sales page',
    ],
};

const CONSTRAINTS = [
    'No fabricated conversion rates, fees or income figures. Every number is either checked with a date or marked as a rule of thumb.',
    'No income promises and no "quit your job" advice: state the facts and the trade-off, let the person decide.',
    'Refuse star-buying, list-buying, review farms and fabricated purchases — the ban and the reputational cost are not recoverable.',
    'Tax, invoicing and cross-border payout questions are referred to a professional, with the specific questions listed.',
];

const PAYMENT_WARNINGS = [
    'GitHub Sponsors pays through Stripe Connect and is not available to individual recipients in mainland China; do not build the revenue model on it.',
    'Platform fees and payout minimums change without notice — re-check the current numbers before quoting them to a buyer.',
];

/**
 * Build a scoped monetization briefing.
 * @param {object} args
 * @param {'no-users'|'users-no-revenue'|'revenue-scaling'} args.phase
 * @param {'cn'|'global'|'both'} [args.audience]
 * @param {number} [args.hoursPerWeek]
 * @param {string} [args.goal]
 */
export function buildBrief(args) {
    const phase = PHASES[args.phase];
    if (!phase) throw new Error(`unknown phase "${args.phase}"; expected no-users, users-no-revenue or revenue-scaling`);

    const audience = args.audience ?? 'both';
    const channels = audience === 'both' ? [...CHANNELS.cn, ...CHANNELS.global] : CHANNELS[audience];
    if (!channels) throw new Error(`unknown audience "${args.audience}"; expected cn, global or both`);

    const assumptions = [];
    assumptions.push(args.hoursPerWeek === undefined ? 'hours per week unknown, assumed 8–10' : `${args.hoursPerWeek} hours per week`);
    assumptions.push(`audience: ${audience}`);
    assumptions.push('no revenue history supplied, so no conversion estimate is made');

    const cadence = args.hoursPerWeek !== undefined && args.hoursPerWeek < 6
        ? 'With under six hours a week, publish every two weeks; a missed weekly deadline costs more trust than a slower rhythm.'
        : 'Weekly is the target; a fixed day matters more than length.';

    const lines = [];
    lines.push(`# Monetization briefing — ${phase.label}`);
    lines.push('');
    lines.push(`**Judgement.** ${phase.judgement}`);
    lines.push('');
    lines.push(`**First move.** ${phase.firstMove}`);
    lines.push('');
    if (args.goal && args.goal.trim()) {
        lines.push(`**Stated goal.** ${args.goal.trim()}`);
        lines.push('');
    }
    lines.push(`**Assumptions.** ${assumptions.join('; ')}. Correct them before acting.`);
    lines.push('');
    lines.push('## Deliverables');
    for (const d of phase.deliverables) lines.push(`- \`${d.file}\` — ${d.why}`);
    lines.push('');
    lines.push('## Channels');
    for (const c of channels) lines.push(`- ${c}`);
    lines.push('');
    lines.push(`**Cadence.** ${cadence}`);
    lines.push('');
    lines.push('## Default price list');
    for (const p of PRICING) lines.push(`- ${p.item}: ${p.cn} / ${p.global} — ${p.note}`);
    lines.push('');
    lines.push('## Payment constraints');
    for (const w of PAYMENT_WARNINGS) lines.push(`- ${w}`);
    lines.push('');
    lines.push('## Constraints');
    for (const c of CONSTRAINTS) lines.push(`- ${c}`);
    lines.push('');
    lines.push('## How to check the work');
    lines.push('- One stranger can find the paid offer from the README in under a minute.');
    lines.push('- The price on the page matches the price you would quote in a DM.');
    lines.push('- There is a single number you can look at next week to decide whether this worked.');

    return {
        brief: lines.join('\n'),
        deliverables: phase.deliverables,
        pricing: PRICING,
        channels,
        constraints: CONSTRAINTS,
    };
}

export const PHASE_KEYS = Object.keys(PHASES);
