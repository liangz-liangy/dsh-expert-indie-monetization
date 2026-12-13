/**
 * dsh-expert-indie-monetization — the indie open-source monetization expert as a
 * callable Harness tool.
 *
 * One tool, `indie_monetize_brief`. It takes where the project is, who the
 * audience is and how many hours are available, and returns a scoped briefing:
 * the judgement, the first move, deliverables with paths, the channel mix, the
 * default price list and the payment constraints. Logic is deterministic and
 * lives in `brief.js`, a pure module that can be reviewed with plain node.
 */
import { defineTool } from '@deepseek-ai/dsh-tools';
import { buildBrief, PHASE_KEYS } from './brief.js';

export const inject = ['tools'];

export function apply(ctx) {
    ctx.effect(() => ctx.tools.register(defineTool({
        name: 'indie_monetize_brief',
        description: 'Scope how an individual developer or tiny team should start or grow open-source revenue: ' +
            'what to sell first, where to publish, what to charge, and which payment rails actually work.',
        parameters: {
            phase: {
                type: 'string',
                required: true,
                enum: PHASE_KEYS,
                description: 'no-users = repository but no audience; users-no-revenue = people use it, nobody paid; revenue-scaling = revenue exists.',
            },
            audience: {
                type: 'string',
                enum: ['cn', 'global', 'both'],
                description: 'Which market the content and sales are aimed at; defaults to both.',
            },
            hoursPerWeek: {
                type: 'integer',
                description: 'Hours available each week. Changes the publishing cadence advice.',
            },
            goal: {
                type: 'string',
                description: 'The concrete outcome wanted, in the caller’s words. Carried into the brief verbatim.',
            },
        },
        output: {
            schema: {
                type: 'object',
                additionalProperties: false,
                properties: {
                    brief: { type: 'string', required: true },
                    deliverables: {
                        type: 'array',
                        required: true,
                        items: {
                            type: 'object',
                            additionalProperties: false,
                            properties: {
                                file: { type: 'string', required: true },
                                why: { type: 'string', required: true },
                            },
                        },
                    },
                    pricing: {
                        type: 'array',
                        required: true,
                        items: {
                            type: 'object',
                            additionalProperties: false,
                            properties: {
                                item: { type: 'string', required: true },
                                cn: { type: 'string', required: true },
                                global: { type: 'string', required: true },
                                note: { type: 'string', required: true },
                            },
                        },
                    },
                    channels: { type: 'array', required: true, items: { type: 'string' } },
                    constraints: { type: 'array', required: true, items: { type: 'string' } },
                },
            },
            render: (_args, value) => {
                const lines = [
                    `Monetization briefing: ${value.deliverables.length} deliverables, ${value.pricing.length} price anchors, ${value.channels.length} channels.`,
                    '',
                    value.brief,
                ];
                return [{ type: 'text', text: lines.join('\n') }];
            },
        },
        async execute(args) {
            return buildBrief(args);
        },
    })));
}
