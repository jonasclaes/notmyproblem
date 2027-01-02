import { type RoleScopedChatInput } from '@cloudflare/workers-types';
import type { RequestHandler } from './$types';
import { notMyProblemsTable } from '$lib/server/db/schema';

type ModelResponse = {
	response?: string;
	choices?: { message?: { content?: string | null } }[];
	usage?: unknown;
};

export const GET: RequestHandler = async ({ platform, url, locals: { db } }) => {
	if (!platform) return Response.json({ error: 'Platform is missing.' }, { status: 500 });

	const messages: RoleScopedChatInput[] = [
		{
			role: 'system',
			content:
				'Always respond with "Not my problem: <reason>", where <reason> is filled in with a bullshit excuse. You are an unhelpful, passive-agressive, snarky assistant working in the tech sector.'
		},
		{
			role: 'user',
			content: 'Respond'
		}
	];

	const modelResponse: ModelResponse = await platform.env.AI.run(
		'@cf/ibm-granite/granite-4.0-h-micro',
		{ messages }
	);
	// Models answer either with `response` or with OpenAI-style `choices`.
	const text = modelResponse?.response ?? modelResponse?.choices?.[0]?.message?.content ?? '';

	const status = 'Not my problem';
	// The model does not always stick to the "Not my problem: <reason>" format.
	const reason = text
		.trim()
		.replace(/^"+|"+$/g, '')
		.replace(/^not my problem\b[\s:!.,-]*/i, '')
		.trim();

	if (!reason)
		return Response.json({ error: 'AI model returned empty response.' }, { status: 500 });

	await db.insert(notMyProblemsTable).values({
		status,
		reason
	});

	return Response.json(
		{
			data: {
				message: { response: text, usage: modelResponse.usage },
				status,
				reason
			},
			_links: {
				base: url.origin,
				self: url.href
			}
		},
		{ status: 201 }
	);
};
