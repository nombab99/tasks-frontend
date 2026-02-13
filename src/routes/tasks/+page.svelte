<script lang="ts">
    export let data: {
        tasks: {
            taskId: string;
            title: string;
            description?: string;
            status: string;
            dueDate: string;
        }[];
    };

    let title = '';
    let description = '';
    let status = 'NEW';
    let dueDate = '';
</script>

<h1>Tasks</h1>

<ul>
    {#each data.tasks as task}
        <li>
            <strong>{task.title}</strong>
            ({task.status}) – due {task.dueDate}
        </li>
    {/each}
</ul>

<h2>Create Task</h2>

<form method="POST">
    <input
        name="title"
        placeholder="Title"
        bind:value={title}
        required
    />

    <input
        name="description"
        placeholder="Description"
        bind:value={description}
    />

    <select name="status" bind:value={status}>
        <option value="NEW">NEW</option>
        <option value="IN_PROGRESS">IN_PROGRESS</option>
        <option value="DONE">DONE</option>
    </select>

    <input
        type="date"
        name="dueDate"
        bind:value={dueDate}
        required
    />

    <button type="submit" formaction="?/createTask">
        Create Task
    </button>
</form>