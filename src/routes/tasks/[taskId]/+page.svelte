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
