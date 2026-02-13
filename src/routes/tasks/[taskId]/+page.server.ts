// src/routes/tasks/[taskId]/+page.server.ts
import type { PageServerLoad } from './$types';
import { error } from '@sveltejs/kit';
import { graphqlRequest } from '$lib/server/graphql';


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
