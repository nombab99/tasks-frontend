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

	async function loadTask() {
		const { taskId } = get(page).params;

		const res = await fetch(`/api/tasks/${taskId}`);
		task = await res.json();

		if (task) newStatus = task.status;
	}

	onMount(loadTask);

	// Update status
	async function updateStatus() {
		if (!task) return;

		await fetch(`/api/tasks/${task.taskId}`, {
			method: 'PATCH',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ status: newStatus })
		});

		await loadTask();
	}

	// Delete task
	async function deleteTask() {
		if (!task) return;
		if (!confirm('Delete this task?')) return;

		await fetch(`/api/tasks/${task.taskId}`, {
			method: 'DELETE'
		});

		// Redirect back to tasks list
		window.location.href = '/tasks';
	}
</script>

<a href="/tasks">← Back to list</a>

{#if task}
	<h1>{task.title}</h1>

	<p><strong>Status:</strong> {task.status}</p>
	<p><strong>Due:</strong> {task.dueDate}</p>
	<p>{task.description}</p>

	<h2>Manage Task</h2>
	<select bind:value={newStatus}>
		<option value="NEW">NEW</option>
		<option value="IN_PROGRESS">IN_PROGRESS</option>
		<option value="DONE">DONE</option>
	</select>
	<button on:click={updateStatus}>Update Status</button>
	<button on:click={deleteTask} style="margin-left: 1rem; color: red;">Delete Task</button>

	<h2>Comments</h2>
	<ul>
		{#each task.comments as comment}
			<li>
				{comment.text}
				<br />
				<small>{comment.createdDate}</small>
			</li>
		{/each}
	</ul>
{:else}
	<p>Loading task...</p>
{/if}