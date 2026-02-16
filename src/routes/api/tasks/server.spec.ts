// src/routes/api/tasks/+server.spec.ts
import { describe, it, expect, vi, beforeEach } from 'vitest';
import * as server from './+server';
import * as graphql from '$lib/server/graphql';
import { json } from '@sveltejs/kit';

vi.mock('$lib/server/graphql');

describe('+server.ts', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  // ---------------- GET ----------------
  it('GET returns all tasks', async () => {
    vi.mocked(graphql.graphqlRequest).mockResolvedValue({
      allTasks: [
        { taskId: 1, title: 'Task 1', description: 'Desc', status: 'open', dueDate: '2026-01-01' }
      ]
    });

    const res = await server.GET();

    expect(res).toEqual(json([
      { taskId: 1, title: 'Task 1', description: 'Desc', status: 'open', dueDate: '2026-01-01' }
    ]));
    expect(graphql.graphqlRequest).toHaveBeenCalled();
  });

  it('GET returns 503 if graphqlRequest fails', async () => {
    vi.mocked(graphql.graphqlRequest).mockRejectedValue({ status: 503, message: 'GraphQL down' });

    const res = await server.GET();

    expect(res).toEqual(json({ error: 'GraphQL down' }, { status: 503 }));
  });

  // ---------------- POST ----------------
  it('POST creates a task successfully', async () => {
    vi.mocked(graphql.graphqlRequest).mockResolvedValue({ taskId: 123 });

    const mockRequest = {
      json: vi.fn().mockResolvedValue({
        title: 'New Task',
        description: 'Task desc',
        status: 'open',
        dueDate: '2026-02-16'
      })
    };

    const res = await server.POST({ request: mockRequest as any });

    expect(res).toEqual(json({ success: true }, { status: 201 }));
    expect(mockRequest.json).toHaveBeenCalled();
    expect(graphql.graphqlRequest).toHaveBeenCalledWith(
      expect.any(String),
      { input: { title: 'New Task', description: 'Task desc', status: 'open', dueDate: '2026-02-16' } }
    );
  });

  it('POST returns 400 if required fields are missing', async () => {
    const mockRequest = { json: vi.fn().mockResolvedValue({ title: 'Missing fields' }) };
    const res = await server.POST({ request: mockRequest as any });

    expect(res).toEqual(json({ error: 'Missing required fields' }, { status: 400 }));
  });

  it('POST returns 503 if graphqlRequest fails', async () => {
    vi.mocked(graphql.graphqlRequest).mockRejectedValue({ status: 503, message: 'GraphQL down' });

    const mockRequest = {
      json: vi.fn().mockResolvedValue({
        title: 'Fail Task',
        description: 'Desc',
        status: 'open',
        dueDate: '2026-02-16'
      })
    };

    const res = await server.POST({ request: mockRequest as any });

    expect(res).toEqual(json({ error: 'GraphQL down' }, { status: 503 }));
  });

   it('GET catches graphqlRequest error without status', async () => {
    vi.mocked(graphql.graphqlRequest).mockRejectedValue(new Error('GraphQL down'));

    const res = await server.GET();
    expect(res).toEqual(json({ error: 'GraphQL down' }, { status: 503 }));
  });

  it('POST catches graphqlRequest error without status', async () => {
    vi.mocked(graphql.graphqlRequest).mockRejectedValue(new Error('Mutation failed'));

    const mockRequest = {
      json: vi.fn().mockResolvedValue({
        title: 'Test',
        description: 'Desc',
        status: 'open',
        dueDate: '2026-02-16'
      })
    };

    const res = await server.POST({ request: mockRequest as any });
    expect(res).toEqual(json({ error: 'Mutation failed' }, { status: 503 }));
  });

});
