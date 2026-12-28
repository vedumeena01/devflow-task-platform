<div align="center">

<a href="#run-it"><picture><source media="(max-width: 640px)" srcset=".github/assets/banner-mobile.svg"><img src=".github/assets/banner.svg" width="100%" alt="DevFlow: a tested task API with JWT login, plus a Kanban board interface"></picture></a>

<a href="#run-it"><img src=".github/assets/btn-run.svg" width="160" alt="Run it"></a>
<a href="#api"><img src=".github/assets/btn-api.svg" width="160" alt="API"></a>
<a href="#limitations"><img src=".github/assets/btn-limits.svg" width="160" alt="Limitations"></a>

A learning project in two parts: a REST API for tasks, and a Kanban board page.

<img src="https://img.shields.io/badge/Node.js%2018%2B-161F2D?style=flat-square&logo=nodedotjs&logoColor=DCE9F7" height="24" alt="Node.js 18+"> <img src="https://img.shields.io/badge/Express-161F2D?style=flat-square&logo=express&logoColor=DCE9F7" height="24" alt="Express"> <img src="https://img.shields.io/badge/JWT-161F2D?style=flat-square&logo=jsonwebtokens&logoColor=DCE9F7" height="24" alt="JWT"> <img src="https://img.shields.io/badge/Tailwind%20CSS-161F2D?style=flat-square&logo=tailwindcss&logoColor=DCE9F7" height="24" alt="Tailwind CSS">

</div>

<div align="center">

<img src=".github/assets/demo.webp" width="880" alt="Adding a task to the Kanban board and moving it between columns">

</div>

## How the API works

<div align="center">

<a href="#api"><picture><source media="(max-width: 640px)" srcset=".github/assets/flow-mobile.svg"><img src=".github/assets/flow.svg" width="100%" alt="Log in to get a JWT that lasts 24 hours, create a task with a priority, move it through the statuses, and filter by status or priority"></picture></a>

</div>

## Run it

```bash
git clone https://github.com/vedumeena01/devflow-task-platform.git
cd devflow-task-platform
npm install
npm test
npm start
```

Open http://localhost:5000. To use another port, set `PORT`.

## API

| Method | Endpoint | What it does |
| :-- | :-- | :-- |
| `POST` | `/api/auth/login` | Returns a signed token |
| `GET` | `/api/tasks` | Lists tasks. Filter with `?status=`, `?priority=` and `?search=` |
| `POST` | `/api/tasks` | Creates a task |
| `PATCH` | `/api/tasks/:id` | Changes the status or priority |
| `DELETE` | `/api/tasks/:id` | Deletes a task |

A task moves through `TODO`, `IN_PROGRESS`, `REVIEW` and `COMPLETED`.

```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Write the docs", "priority": "HIGH"}'
```

Six tests cover the API with the Node.js built-in test runner.

## Limitations

This is a demo and is not ready for production:

- The board page keeps its own sample data. It isn't connected to the API yet, even though it shows a "REST API Active" label.
- Login accepts any email and password, because there are no user accounts yet.
- The task endpoints don't check the token yet.
- Tasks are kept in memory, so they reset when the server restarts.

## License

Released under the [MIT License](LICENSE).

<div align="center">

<a href="https://github.com/vedumeena01"><img src=".github/assets/footer.svg" width="100%" alt="More projects by Vedprakash Meena"></a>

Built by [Vedprakash Meena](https://github.com/vedumeena01) &nbsp;·&nbsp; [Portfolio](https://vedumeena01.github.io) &nbsp;·&nbsp; [LinkedIn](https://linkedin.com/in/vedprakash-meena-58a427309)

</div>
