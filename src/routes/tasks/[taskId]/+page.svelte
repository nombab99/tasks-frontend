<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/stores';
	import { get } from 'svelte/store';

	type Comment = {
		commentId: string;
		text: string;
		createdDate: string;
	};

	type Task = {
		taskId: string;
		title: string;
		description?: string;
		status: string;
		dueDate: string;
		comments: Comment[];
	};

	let task: Task | null = null;
	let newStatus = '';

	let errorMessage = '';


	async function loadTask() {
		const { taskId } = get(page).params;

		const res = await fetch(`/api/tasks/${taskId}`);
		if (!res.ok) {
			// Extract error message from response
			const errorData = await res.json();
			errorMessage = errorData.error || 'Failed to load task';
			return; // stop further execution
		}
		errorMessage = '';
		task = await res.json();

		if (task) newStatus = task.status;
	}

	onMount(loadTask);

	async function updateStatus() {
		if (!task) return;

		const res = await fetch(`/api/tasks/${task.taskId}`, {
			method: 'PATCH',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ status: newStatus })
		});
		if (!res.ok) {
			// Extract error message from response
			const errorData = await res.json();
			errorMessage = errorData.error || 'Failed to update task';
			return; // stop further execution
		}
		errorMessage = '';

		await loadTask();
	}

	async function deleteTask() {
		if (!task) return;
		if (!confirm('Delete this task?')) return;

		const res = await fetch(`/api/tasks/${task.taskId}`, { method: 'DELETE' });
		if (!res.ok) {
			// Extract error message from response
			const errorData = await res.json();
			errorMessage = errorData.error || 'Failed to delete task';
			return; // stop further execution
		}
		errorMessage = '';

		window.location.href = '/tasks';
	}
</script>

<div class="page">

	{#if errorMessage}
		<div class="error-box">
			{errorMessage}
		</div>	
	{/if}

	<a href="/tasks" class="back-link">← Back to list</a>

	{#if task}
		<div class="task-detail">
			<h1>{task.title}</h1>

			<div class="task-meta">
				<p><strong>Status:</strong> {task.status}</p>
				<p><strong>Due:</strong> {task.dueDate}</p>
			</div>

			<p class="description">{task.description}</p>

			<div class="manage-task">
				<select bind:value={newStatus}>
					<option value="NEW">NEW</option>
					<option value="IN_PROGRESS">IN_PROGRESS</option>
					<option value="DONE">DONE</option>
				</select>
				<button on:click={updateStatus}>Update Status</button>
				<button on:click={deleteTask} class="delete">Delete Task</button>
			</div>

			<h2>Comments</h2>
			{#if task.comments === null}
				<p class="forbidden"><em>You do not have permission to view comments.</em></p>
			{:else if task.comments.length === 0}
				<p>No comments yet.</p>
			{:else}
				<ul class="comments">
					{#each task.comments as comment}
						<li>
							{comment.text}
							<br />
							<small>{comment.createdDate}</small>
						</li>
					{/each}
				</ul>
			{/if}


		</div>
	{:else}
		<p>Loading task...</p>
	{/if}
</div>

<style>
	body {
		font-family: system-ui, sans-serif;
		background: #f4f4f4;
		margin: 0;
		padding: 1rem;
		color: #333;
	}

	.page {
  		padding: 1.5rem;
	}

	.back-link {
		display: inline-block;
		margin-bottom: 1rem;
		color: #0070f3;
		text-decoration: none;
	}

	.back-link:hover {
		text-decoration: underline;
	}

	.task-detail {
		background: #fff;
		padding: 1.5rem;
		border-radius: 10px;
		box-shadow: 0 2px 6px rgba(0,0,0,0.08);
		max-width: 600px;
		margin: 0 auto;
	}

	.task-meta p {
		margin: 0.2rem 0;
		color: #666;
	}

	.description {
		margin: 1rem 0;
	}

	.manage-task {
		display: flex;
		gap: 0.5rem;
		margin-bottom: 1.5rem;
	}

	select {
		padding: 0.5rem;
		border-radius: 5px;
		border: 1px solid #ccc;
	}

	button {
		padding: 0.5rem 1rem;
		border-radius: 5px;
		border: none;
		cursor: pointer;
		background: #38a169;
		color: #fff;
	}

	button:hover {
		background: #2f855a;
	}

	button.delete {
		background: #e53e3e;
	}

	button.delete:hover {
		background: #c53030;
	}

	.comments {
		list-style: none;
		padding: 0;
	}

	.comments li {
		background: #f9f9f9;
		padding: 0.5rem;
		margin-bottom: 0.5rem;
		border-radius: 5px;
	}

	.forbidden em {
		color: #e53e3e;
		font-style: normal;
		font-weight: bold;
	}

	.error-box {
		background: #fee2e2;           /* light red background */
		color: #991b1b;                /* dark red text */
		border: 1px solid #fca5a5;     /* soft red border */
		padding: 1rem 1.5rem;
		border-radius: 8px;
		max-width: 500px;
		margin: 1.5rem auto;           /* centers horizontally */
		text-align: center;
		font-weight: 600;
		box-shadow: 0 4px 12px rgba(0,0,0,0.08);
	}
</style>
