import type { RequestHandler } from './$types';
import { json } from '@sveltejs/kit';
import { graphqlRequest } from '$lib/server/graphql';

export const GET: RequestHandler = async ({ params }) => {
    const query = `
        query ($taskId: ID) {
            tasks(taskId: $taskId) {
                taskId
                title
                description
                status
                dueDate
                comments {
                    commentId
                    text
                    createdDate
                }
            }
        }
    `;

    try {
        const data = await graphqlRequest(query, { taskId: params.taskId });

        if (!data.tasks || data.tasks.length === 0) {
            return json({ error: 'Task not found' }, { status: 404 });
        }

        return json(data.tasks[0]);
    } catch (err: any) {
        return json({ error: err.message }, { status: err.status || 503 });
    }
};

// PATCH (update status)
export const PATCH: RequestHandler = async ({ params, request }) => {
    const body = await request.json();

    if (!body.status) {
        return json({ error: 'Missing status' }, { status: 400 });
    }

    const mutation = `
        mutation ($input: UpdateTaskStatusInput!) {
            updateTaskStatus(input: $input) {
                taskId
            }
        }
    `;

    // Pass taskId and status inside 'input'
    try {
        await graphqlRequest(mutation, {
            input: {
                taskId: params.taskId,
                status: body.status
            }
        });

        return json({ success: true });
    } catch (err: any) {
        return json({ error: err.message }, { status: err.status || 503 });
    }
};

// DELETE (delete task)
export const DELETE: RequestHandler = async ({ params }) => {
    const mutation = `
        mutation ($taskId: ID!) {
            deleteTask(taskId: $taskId)
        }
    `;

    try {
        await graphqlRequest(mutation, { taskId: params.taskId });
        return json({ success: true });
    } catch (err: any) {
        return json({ error: err.message }, { status: err.status || 503 });
    }
};