# Tasks frontend

A Sveltekit Task management frontend that interacts with a Spring Boot graphQL backend.

## Rationale

* Decided to experiement a bit with this as I've never used Svelte before.
* Basic gist seems to be that SvelteKit allows you to seperate UI and "Server" in an app.
* Exposed routes are stored in `**/src/routes/...`

I worked through 2 interations but a 3rd would also make sense:

1)  Originally `**/page.svelete` UI pages called  `**/+page.server.ts` "server" pages and these `**/+page.server.ts` pages contained graphQL queries.
2)  This evolved to removing the `**/+page.server.ts` "server" layer, adding a REST api in `routes/api` that exposed the graphQL queries, and changing `**/page.svelete` UI pages to just work with relevant `paths` and `http` verbs.  :thinking:  Not sure if this is an anti-pattern or not! But was fun to do at least. :thinking:
3)  Abstract out the Task actons available into a TaskService or TaskClient that hides the actual API calls (so the backend can be REST or GraphQL or anything infact). This abstraction could even becomes an external provided dependency added to this application.


## How to run

* Ensure that <https://github.com/nombab/tasks-backend> is running locally
* `npm install` to install dependecies
* `npm run dev` to run app
* access main page at <http://localhost:5173/tasks>
* Field level AUTHZ in the backend: To switch roles (can or can't read comments) set `insecure-config/api-key.txt` to 
```
secret123ADMIN  : has authZ to read comments
secret123       : has no authZ to read comments
```
A PRODUCTION setup would have an API Gateway and would be using OAUTH2 and JWT and Scopes for AuthZ


# Tests

## Unit tests

* `npx vitest run --coverage` to run AI provided tests with coverage on graphqlRequest server code and API routes. 

## TODO

* Component test Svelte UI...maybe...
* Playright e2e testing
* improve CSS/look at Tailwind CSS
* Read up more about SvelteKit to see where/how to make improvements




