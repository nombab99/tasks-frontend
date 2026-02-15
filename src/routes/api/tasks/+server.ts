// src/routes/api/tasks/+server.ts
import type { RequestHandler } from './$types';
import { json } from '@sveltejs/kit';
import { graphqlRequest } from '$lib/server/graphql';

export const GET: RequestHandler = async () => {
    const query = `
        query {
            allTasks {
                taskId
                title
                description
                status
                dueDate
            }
        }
    `;

    try {
        const data = await graphqlRequest(query);
        return json(data.allTasks);
    } catch (err: any) {
        return json({ error: err.message }, { status: err.status || 503 });
    }
};

// POST /api/tasks → create a new task
export const POST: RequestHandler = async ({ request }) => {
	const body = await request.json();

	const { title, description, status, dueDate } = body;

	if (!title || !status || !dueDate) {
		return json({ error: 'Missing required fields' }, { status: 400 });
	}

	const mutation = `
		mutation ($input: CreateTaskInput!) {
			createTask(input: $input) {
				taskId
			}
		}
	`;

	try {
		await graphqlRequest(mutation, { input: { title, description, status, dueDate } });
		return json({ success: true }, { status: 201 });
	} catch (err: any) {
		return json({ error: err.message }, { status: err.status || 503 });
	}
};
