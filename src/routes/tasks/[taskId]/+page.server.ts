// src/routes/tasks/[taskId]/+page.server.ts
import type { PageServerLoad } from './$types';
import { error } from '@sveltejs/kit';

const GRAPHQL_URL = 'http://localhost:8080/graphql';

async function graphqlRequest(query: string, variables = {}) {
    const res = await fetch(GRAPHQL_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, variables })
    });

    const json = await res.json();
    if (json.errors) throw error(500, 'GraphQL error');
    return json.data;
}

export const load: PageServerLoad = async ({ params }) => {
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

    const data = await graphqlRequest(query, {
        taskId: params.taskId
    });

    return {
        task: data.tasks[0]
    };
};
