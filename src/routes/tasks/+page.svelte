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
        <li style="margin-bottom: 1rem;">
            <strong>{task.title}</strong>
            <br />
            Status: {task.status}
            <br />
            Due: {task.dueDate}

            <!-- Update status -->
            <form method="POST" style="display:inline;">
                <input type="hidden" name="taskId" value={task.taskId} />
                <select name="status">
                    <option value="NEW">NEW</option>
                    <option value="IN_PROGRESS">IN_PROGRESS</option>
                    <option value="DONE">DONE</option>
                </select>
                <button formaction="?/updateStatus">
                    Update
                </button>
            </form>

            <!-- Delete -->
            <form method="POST" style="display:inline;">
                <input type="hidden" name="taskId" value={task.taskId} />
                <button
                    formaction="?/deleteTask"
                    on:click={() => confirm('Delete this task?')}
                >
                    Delete
                </button>
            </form>

            <!-- Detail link -->
            <a href={`/tasks/${task.taskId}`}>View</a>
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

<style>
    :global(body) {
        font-family: system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
        background-color: #f5f5f5;
        color: #2e2e2e;
        margin: 0;
    }

    h1, h2 {
        color: #222;
        font-weight: 600;
    }

    ul {
        list-style: none;
        padding: 0;
    }

    li {
        background: #ffffff;
        border: 1px solid #e2e2e2;
        border-radius: 8px;
        padding: 1rem;
        margin-bottom: 1rem;
        box-shadow: 0 1px 2px rgba(0,0,0,0.04);
    }

    strong {
        font-size: 1.05rem;
    }

    a {
        color: #555;
        text-decoration: none;
        font-size: 0.9rem;
    }

    a:hover {
        text-decoration: underline;
    }

    form {
        margin-top: 0.5rem;
    }

    input, select {
        padding: 0.4rem 0.6rem;
        border: 1px solid #d0d0d0;
        border-radius: 6px;
        background: #fafafa;
        font-size: 0.9rem;
        margin-right: 0.4rem;
    }

    input:focus, select:focus {
        outline: none;
        border-color: #999;
        background: #fff;
    }

    button {
        padding: 0.4rem 0.8rem;
        border-radius: 6px;
        border: 1px solid #c8c8c8;
        background: #e8e8e8;
        cursor: pointer;
        font-size: 0.85rem;
        transition: background 0.2s ease;
    }

    button:hover {
        background: #dcdcdc;
    }

    button:active {
        background: #cfcfcf;
    }

    h2 {
        margin-top: 2rem;
    }

    form[method="POST"]:last-of-type {
        margin-top: 1rem;
        padding: 1rem;
        background: #ffffff;
        border: 1px solid #e2e2e2;
        border-radius: 8px;
    }
</style>
