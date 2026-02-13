<script lang="ts">
	import { onMount } from 'svelte';

	type Task = {
		taskId: string;
		title: string;
		description?: string;
		status: string;
		dueDate: string;
	};

	let tasks: Task[] = [];

	let title = '';
	let description = '';
	let status = 'NEW';
	let dueDate = '';

	// Load tasks
	async function loadTasks() {
		const res = await fetch('/api/tasks');
		tasks = await res.json();
	}

	onMount(loadTasks);

	// Create task
	async function createTask() {
		await fetch('/api/tasks', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ title, description, status, dueDate })
		});

		title = '';
		description = '';
		status = 'NEW';
		dueDate = '';

		await loadTasks();
	}
</script>

<h1>Tasks</h1>

<ul class="task-list">
	{#each tasks as task}
		<li class="task-card">
			<div class="task-header">
				<strong>{task.title}</strong>
				<span class="task-status">{task.status}</span>
			</div>
			<div class="task-meta">Due: {task.dueDate}</div>
			<a class="button" href={`/tasks/${task.taskId}`}>View / Manage</a>
		</li>
	{/each}
</ul>

<h2>Create Task</h2>

<div class="create-task">
	<input
		placeholder="Title"
		bind:value={title}
		required
	/>

	<input
		placeholder="Description"
		bind:value={description}
	/>

	<select bind:value={status}>
		<option value="NEW">NEW</option>
		<option value="IN_PROGRESS">IN_PROGRESS</option>
		<option value="DONE">DONE</option>
	</select>

	<input
		type="date"
		bind:value={dueDate}
		required
	/>

	<button on:click={createTask}>Create Task</button>
</div>

<style>
	body {
		font-family: system-ui, sans-serif;
		background: #f4f4f4;
		margin: 0;
		padding: 1rem;
		color: #333;
	}

	h1, h2 {
		margin-bottom: 1rem;
	}

	.task-list {
		list-style: none;
		padding: 0;
		margin: 0 0 2rem 0;
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
		gap: 1rem;
	}

	.task-card {
		background: #fff;
		padding: 1rem;
		border-radius: 10px;
		box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}

	.task-header {
		display: flex;
		justify-content: space-between;
		margin-bottom: 0.5rem;
		font-size: 1.1rem;
	}

	.task-status {
		font-weight: bold;
		color: #0070f3;
	}

	.task-meta {
		font-size: 0.9rem;
		color: #666;
		margin-bottom: 0.5rem;
	}

	.button {
		background: #0070f3;
		color: white;
		padding: 0.5rem 1rem;
		border-radius: 5px;
		text-decoration: none;
		text-align: center;
		font-size: 0.9rem;
		align-self: flex-start;
	}

	.button:hover {
		background: #005bb5;
	}

	.create-task {
		background: #fff;
		padding: 1rem;
		border-radius: 10px;
		box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	input, select {
		padding: 0.5rem;
		border-radius: 5px;
		border: 1px solid #ccc;
		flex: 1 1 150px;
	}

	button {
		background: #38a169;
		color: white;
		border: none;
		padding: 0.5rem 1rem;
		border-radius: 5px;
		cursor: pointer;
	}

	button:hover {
		background: #2f855a;
	}
</style>
