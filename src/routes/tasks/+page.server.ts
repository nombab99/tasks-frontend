// src/routes/tasks/+page.server.ts
import type { PageServerLoad, Actions } from './$types';
import { error, fail } from '@sveltejs/kit';
import { graphqlRequest } from '$lib/server/graphql';


const GRAPHQL_URL = 'http://localhost:8080/graphql';


export const load: PageServerLoad = async () => {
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

    const data = await graphqlRequest(query);

    return {
        tasks: data.allTasks
    };
};

export const actions: Actions = {
    createTask: async ({ request }) => {
        const form = await request.formData();

        const title = form.get('title') as string;
        const description = form.get('description') as string;
        const status = form.get('status') as string;
        const dueDate = form.get('dueDate') as string;

        if (!title || !status || !dueDate) {
            return fail(400, { message: 'Missing required fields' });
        }

        const mutation = `
            mutation ($input: CreateTaskInput!) {
                createTask(input: $input) {
                    taskId
                }
            }
        `;

        await graphqlRequest(mutation, {
            input: { title, description, status, dueDate }
        });

        return { success: true };
    },

    updateStatus: async ({ request }) => {
        const form = await request.formData();
        const taskId = form.get('taskId') as string;
        const status = form.get('status') as string;

        const mutation = `
            mutation ($taskId: ID!, $status: String!) {
                updateTaskStatus(taskId: $taskId, status: $status) {
                    taskId
                }
            }
        `;

        await graphqlRequest(mutation, { taskId, status });

        return { success: true };
    },

    deleteTask: async ({ request }) => {
        const form = await request.formData();
        const taskId = form.get('taskId') as string;

        const mutation = `
            mutation ($taskId: ID!) {
                deleteTask(taskId: $taskId)
            }
        `;

        await graphqlRequest(mutation, { taskId });

        return { success: true };
    }
};