<script lang="ts">

	let errorMessage = '';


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
		if (!res.ok) {
			// Extract error message from response
			const errorData = await res.json();
			errorMessage = errorData.error || 'Failed to load tasks';
			return; // stop further execution
		}
		errorMessage = '';
		tasks = await res.json();
	}

	onMount(loadTasks);

	async function createTask() {
		const res = await fetch('/api/tasks', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ title, description, status, dueDate })
		});

		if (!res.ok) {
			// Extract error message from response
			const errorData = await res.json();
			errorMessage = errorData.error || 'Failed to create task';
			return; // stop further execution
		}

		// Success: reset form
		title = '';
		description = '';
		status = 'NEW';
		dueDate = '';
		errorMessage = '';


		await loadTasks();
	}
</script>

<div class="page">

	{#if errorMessage}
		<div class="error-box">
			{errorMessage}
		</div>	
	{/if}

	<h1>Tasks</h1>


	<table class="task-table">
	<thead>
		<tr>
		<th>Title</th>
		<th>Status</th>
		<th>Due</th>
		<th></th>
		</tr>
	</thead>
	<tbody>
		{#each tasks as task}
		<tr>
			<td class="title">{task.title}</td>
			<td>
			<span class="status {task.status.toLowerCase()}">
				{task.status.replace('_', ' ')}
			</span>
			</td>
			<td>{task.dueDate}</td>
			<td>
			<a class="button small" href={`/tasks/${task.taskId}`}>
				View
			</a>
			</td>
		</tr>
		{/each}
	</tbody>
	</table>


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

	h1, h2 {
		margin-bottom: 1rem;
	}

	.task-table {
		width: 100%;
		border-collapse: collapse;
		background: #fff;
		border-radius: 10px;
		overflow: hidden;
		box-shadow: 0 2px 6px rgba(0,0,0,0.08);
		margin-bottom: 2rem;
	}

	.task-table th,
	.task-table td {
		padding: 0.75rem 1rem;
		text-align: left;
	}

	.task-table thead {
		background: #f9fafb;
		border-bottom: 1px solid #e5e7eb;
	}

	.task-table th {
		font-size: 0.75rem;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		color: #555;
	}

	.task-table tbody tr {
		border-bottom: 1px solid #eee;
	}

	.task-table tbody tr:hover {
		background: #f9fafb;
	}

	.task-table td.title {
		font-weight: 600;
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

	.button.small {
  		padding: 0.25rem 0.75rem;
  		font-size: 0.75rem;
	}

	.status {
		font-size: 0.7rem;
		font-weight: 600;
		padding: 0.25rem 0.6rem;
		border-radius: 999px;
		text-transform: uppercase;
	}

	.status.new {
  		background: #edf2ff;
  		color: #3730a3;
	}

	.status.in_progress {
  		background: #fff7ed;
  		color: #c2410c;
	}

	.status.done {
		background: #ecfdf5;
		color: #065f46;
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
