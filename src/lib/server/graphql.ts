// src/lib/server/graphql.ts
import { error } from '@sveltejs/kit';

const GRAPHQL_URL = 'http://localhost:8080/graphql';

export async function graphqlRequest(
    query: string,
    variables: Record<string, unknown> = {}
) {
    const res = await fetch(GRAPHQL_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, variables })
    });

    const json = await res.json();

    if (json.errors) {
        console.error(json.errors);
        throw error(500, 'GraphQL request failed');
    }

    return json.data;
}
