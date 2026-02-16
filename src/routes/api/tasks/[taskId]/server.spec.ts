// src/routes/api/tasks/[taskId]/+server.spec.ts
import { describe, it, expect, vi, beforeEach } from 'vitest';
import * as server from './+server';
import * as graphql from '$lib/server/graphql';
import { json } from '@sveltejs/kit';

vi.mock('$lib/server/graphql');

describe('Task [taskId] +server.ts', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

    // ---------------- GET ----------------
    it('GET returns a task when found', async () => {
        vi.mocked(graphql.graphqlRequest).mockResolvedValue({
        tasks: [
            {
            taskId: '1',
            title: 'Task 1',
            description: 'Desc',
            status: 'open',
            dueDate: '2026-01-01',
            comments: [{ commentId: 'c1', text: 'comment', createdDate: '2026-01-01' }]
            }
        ]
        });

        const res = await server.GET({ params: { taskId: '1' } } as any);
        expect(res).toEqual(json({
        taskId: '1',
        title: 'Task 1',
        description: 'Desc',
        status: 'open',
        dueDate: '2026-01-01',
        comments: [{ commentId: 'c1', text: 'comment', createdDate: '2026-01-01' }]
        }));
    });

    it('GET returns 404 if task not found', async () => {
        vi.mocked(graphql.graphqlRequest).mockResolvedValue({ tasks: [] });

        const res = await server.GET({ params: { taskId: '999' } } as any);
        expect(res).toEqual(json({ error: 'Task not found' }, { status: 404 }));
    });

    it('GET returns 503 if graphqlRequest fails', async () => {
        vi.mocked(graphql.graphqlRequest).mockRejectedValue({ status: 503, message: 'GraphQL down' });

        const res = await server.GET({ params: { taskId: '1' } } as any);
        expect(res).toEqual(json({ error: 'GraphQL down' }, { status: 503 }));
    });

    // ---------------- PATCH ----------------
    it('PATCH updates status successfully', async () => {
        vi.mocked(graphql.graphqlRequest).mockResolvedValue({ taskId: '1' });

        const mockRequest = { json: vi.fn().mockResolvedValue({ status: 'done' }) };
        const res = await server.PATCH({ params: { taskId: '1' }, request: mockRequest } as any);

        expect(res).toEqual(json({ success: true }));
        expect(mockRequest.json).toHaveBeenCalled();
        expect(graphql.graphqlRequest).toHaveBeenCalledWith(
        expect.any(String),
        { input: { taskId: '1', status: 'done' } }
        );
    });

    it('PATCH returns 400 if status missing', async () => {
        const mockRequest = { json: vi.fn().mockResolvedValue({}) };
        const res = await server.PATCH({ params: { taskId: '1' }, request: mockRequest } as any);

        expect(res).toEqual(json({ error: 'Missing status' }, { status: 400 }));
    });

    it('PATCH returns 503 if graphqlRequest fails', async () => {
        vi.mocked(graphql.graphqlRequest).mockRejectedValue({ status: 503, message: 'GraphQL down' });

        const mockRequest = { json: vi.fn().mockResolvedValue({ status: 'done' }) };
        const res = await server.PATCH({ params: { taskId: '1' }, request: mockRequest } as any);

        expect(res).toEqual(json({ error: 'GraphQL down' }, { status: 503 }));
    });

    // ---------------- DELETE ----------------
    it('DELETE deletes task successfully', async () => {
        vi.mocked(graphql.graphqlRequest).mockResolvedValue(true);

        const res = await server.DELETE({ params: { taskId: '1' } } as any);
        expect(res).toEqual(json({ success: true }));
        expect(graphql.graphqlRequest).toHaveBeenCalledWith(
        expect.any(String),
        { taskId: '1' }
        );
    });

    it('DELETE returns 503 if graphqlRequest fails', async () => {
        vi.mocked(graphql.graphqlRequest).mockRejectedValue({ status: 503, message: 'GraphQL down' });

        const res = await server.DELETE({ params: { taskId: '1' } } as any);
        expect(res).toEqual(json({ error: 'GraphQL down' }, { status: 503 }));
    });

    it('GET returns 404 if tasks is undefined', async () => {
        vi.mocked(graphql.graphqlRequest).mockResolvedValue({ tasks: undefined });

        const res = await server.GET({ params: { taskId: '1' } } as any);
        expect(res).toEqual(json({ error: 'Task not found' }, { status: 404 }));
    });

    it('PATCH graphqlRequest throws error without status', async () => {
        vi.mocked(graphql.graphqlRequest).mockRejectedValue(new Error('Patch failed'));

        const mockRequest = { json: vi.fn().mockResolvedValue({ status: 'done' }) };
        const res = await server.PATCH({ params: { taskId: '1' }, request: mockRequest } as any);

        expect(res).toEqual(json({ error: 'Patch failed' }, { status: 503 }));
    });

    it('DELETE graphqlRequest throws error without status', async () => {
        vi.mocked(graphql.graphqlRequest).mockRejectedValue(new Error('Delete failed'));

        const res = await server.DELETE({ params: { taskId: '1' } } as any);
        expect(res).toEqual(json({ error: 'Delete failed' }, { status: 503 }));
    });

    it('GET returns 503 when graphqlRequest throws error', async () => {
    // Simulate a network / GraphQL failure
    vi.mocked(graphql.graphqlRequest).mockRejectedValue(new Error('GraphQL down'));

    const res = await server.GET({ params: { taskId: '1' } } as any);
    expect(res).toEqual(
        json({ error: 'GraphQL down' }, { status: 503 })
    );
    });

});
