# API Reference

Base URL: `http://localhost:8080/api/v1`

All protected endpoints require `Authorization: Bearer <token>`.

## Authentication

### POST /auth/login
Request:
```json
{ "email": "alice@example.com", "password": "secret" }
```
Response:
```json
{ "token": "<jwt>" }
```

## Projects

### GET /projects
Returns all projects for the authenticated user's org.

### POST /projects
Create a new project.
```json
{ "name": "My Project", "description": "optional" }
```

## Tasks

### GET /tasks?project_id=<id>
List tasks for a project.

### POST /tasks
Create a task.
```json
{
  "project_id": "...",
  "title": "Fix login bug",
  "status": "open",
  "priority": 1,
  "labels": ["bug"]
}
```

### PATCH /tasks
Update task fields (status, priority, labels).

## Comments

### GET /comments?task_id=<id>
List comments on a task.

### POST /comments
Post a comment.
```json
{ "task_id": "...", "body": "Looks good to me." }
```
