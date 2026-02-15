// src/lib/server/graphql.ts
import { error } from '@sveltejs/kit';
import fs from 'fs';
import path from 'path';

const GRAPHQL_URL = 'http://localhost:8080/graphql';

// START load insecure config!!!!!!
const API_KEY_PATH = path.resolve('insecure-config/api-key.txt');
// END load insecure config!!!!!!


export async function graphqlRequest(
    query: string,
    variables: Record<string, unknown> = {},
    headers?: Record<string, string> //optional

) {
    // START load insecure config!!!!!!
    const API_KEY = fs.readFileSync(API_KEY_PATH, 'utf-8').trim();
    // END load insecure config!!!!!!

   // Merge the API key with any custom headers
    const allHeaders: Record<string, string> = {
        'Content-Type': 'application/json',
        'X-API-KEY': API_KEY,
        ...(headers || {})
    };

    // Log the request
    console.log('GraphQL Request:');
    console.log('URL:', GRAPHQL_URL);
    console.log('Headers:', allHeaders);
    console.log('Body:', JSON.stringify({ query, variables }, null, 2));

    const res = await fetch(GRAPHQL_URL, {
        method: 'POST',
        headers: allHeaders,
        body: JSON.stringify({ query, variables })
    });

    const json = await res.json();

    if (json.errors) {
        console.warn('GraphQL partial errors:', json.errors);
        // Don't throw, just log
    }
    
    return json.data;
}