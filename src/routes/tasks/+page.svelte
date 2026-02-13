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

<ul>
	{#each tasks as task}
		<li style="margin-bottom: 1rem;">
			<strong>{task.title}</strong>
			<br />
			Status: {task.status}
			<br />
			Due: {task.dueDate}
			<br />
			<a href={`/tasks/${task.taskId}`}>View / Manage</a>
		</li>
	{/each}
</ul>

<h2>Create Task</h2>

<div style="margin-top: 1rem;">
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

	<button on:click={createTask}>
		Create Task
	</button>
</div>