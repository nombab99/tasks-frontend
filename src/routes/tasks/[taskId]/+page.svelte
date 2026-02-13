<script lang="ts">
    export let data;
</script>

<a href="/tasks">← Back</a>

<h1>{data.task.title}</h1>

<p><strong>Status:</strong> {data.task.status}</p>
<p><strong>Due:</strong> {data.task.dueDate}</p>

<p>{data.task.description}</p>

<h2>Comments</h2>

<ul>
    {#each data.task.comments as comment}
        <li>
            {comment.text}
            <br />
            <small>{comment.createdDate}</small>
        </li>
    {/each}
</ul>

<style>
    :global(body) {
        font-family: system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
        background-color: #f5f5f5;
        color: #2e2e2e;
        margin: 0;
    }

    h1 {
        font-weight: 600;
        margin-bottom: 0.5rem;
    }

    a {
        color: #555;
        text-decoration: none;
        font-size: 0.9rem;
    }

    a:hover {
        text-decoration: underline;
    }

    ul {
        list-style: none;
        padding: 0;
    }

    li {
        background: #ffffff;
        border: 1px solid #e2e2e2;
        border-radius: 8px;
        padding: 0.75rem;
        margin-bottom: 0.75rem;
        box-shadow: 0 1px 2px rgba(0,0,0,0.04);
    }

    small {
        color: #777;
        font-size: 0.75rem;
    }

    p {
        margin: 0.4rem 0;
    }

    h2 {
        margin-top: 2rem;
        font-size: 1.1rem;
        font-weight: 600;
    }
</style>
