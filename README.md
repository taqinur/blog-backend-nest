# Blog Backend

A simple blog API built with NestJS and PostgreSQL. Nothing fancy, just solid CRUD operations for managing blog posts.

## What it does

- Create, edit, and delete blog posts
- Search through posts 
- Organize posts with tags
- Automatic URL-friendly slugs
- Basic pagination
- Draft/published workflow

## Tech stack

- **NestJS**
- **PostgreSQL**
- **Drizzle ORM**
- **Docker**

## Getting started

### Prerequisites

You'll need Node.js (18+) and Docker installed.

### Setup

1. Clone this repo
2. Copy `.env.example` to `.env` and adjust settings if needed
3. Start the database: `docker compose up -d postgres`
4. Install dependencies: `npm install`
5. Run migrations: `npm run db:migrate`
6. Start the server: `npm run start:dev`

The API will be available at `http://localhost:3000/api/v1`

Check out the interactive docs at `http://localhost:3000/api-docs`

## API endpoints

### Posts

```
GET    /api/v1/posts              # List all posts
GET    /api/v1/posts/published    # Only published posts
GET    /api/v1/posts/:id          # Get specific post
GET    /api/v1/posts/slug/:slug   # Get post by slug
POST   /api/v1/posts              # Create new post
PATCH  /api/v1/posts/:id          # Update post
DELETE /api/v1/posts/:id          # Delete post
POST   /api/v1/posts/:id/publish  # Publish a draft
POST   /api/v1/posts/:id/archive  # Archive a post
```

### Query parameters

- `page` & `limit` - For pagination
- `search` - Search in title and content
- `status` - Filter by draft/published/archived
- `tags` - Filter by tags (comma-separated)
- `sortBy` & `sortOrder` - Sort results

### Creating a post

```bash
curl -X POST http://localhost:3000/api/v1/posts \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My First Post",
    "content": "This is the content of my post...",
    "author": "John Doe",
    "tags": ["tech", "coding"]
  }'
```

Posts start as drafts by default. Use the publish endpoint to make them live.

## Database

Using PostgreSQL with a simple posts table. The schema is in `src/database/schema/posts.schema.ts`.

Key fields:
- `id` - UUID primary key
- `title` - Post title
- `slug` - Auto-generated URL slug
- `content` - Post content (supports markdown)
- `status` - draft/published/archived
- `tags` - Array of tag strings
- `view_count` - Incremented on each view

## Development

### Useful commands

```bash
npm run start:dev     # Start with hot reload
npm run build         # Build for production
npm run db:studio     # Open database GUI
npm run db:generate   # Generate new migration
npm run lint          # Fix code style
```

### Project structure

```
src/
├── posts/           # Posts module (controller, service, repository)
├── database/        # Database config and schemas
├── config/          # App configuration
├── shared/          # Utilities and common types
└── common/          # NestJS common components
```

## Architecture & Design Decisions

### Why this setup?

I went with a **layered architecture** because it keeps things organized and testable. Each layer has a clear job:

- **Controller** - Handles HTTP requests, validation, and responses
- **Service** - Contains business logic and orchestrates operations  
- **Repository** - Deals with database operations only

This separation means you can easily swap out the database later or test business logic without hitting the actual DB.

### Repository Pattern

Yeah, I know NestJS has TypeORM and Prisma integrations, but I like having explicit repository classes. It makes the data access layer more obvious and easier to mock during testing. Plus, Drizzle works really well with this pattern.

### Configuration Management

The config setup uses Joi for validation because I got tired of apps breaking in production due to missing environment variables. Now it fails fast at startup if something's wrong.

All config is centralized in the `config/` folder, so you're not hunting through random files to find where `process.env.WHATEVER` is used.

### Shared Module

The `shared/` folder contains all the reusable stuff - constants, types, utilities. I prefer this over having utilities scattered throughout the codebase. The pagination utility is a good example - it's used by multiple modules but doesn't belong to any specific one.

### Validation Strategy

Using class-validator with DTOs for request validation. It's verbose but catches issues early and generates good API docs automatically. The alternative is runtime errors that are harder to debug.

### Database Schema Design

Kept the posts table simple but flexible:
- UUID primary keys (better for distributed systems later)
- JSONB metadata field (for future extensibility without migrations)
- Array field for tags (simpler than a separate tags table for this use case)
- Proper indexing on slug and status fields

### Why Drizzle over TypeORM?

TypeORM's Active Record pattern is fine, but I prefer explicit queries. Drizzle gives you:
- Better TypeScript integration
- More predictable SQL generation
- Easier to optimize queries when needed
- Less magic, more control

### Error Handling

Kept it simple with NestJS built-in exception filters. Custom exceptions inherit from the base HTTP exceptions, so they integrate nicely with Swagger docs and return consistent error responses.

### API Design

RESTful endpoints with some pragmatic additions:
- `/posts/:id/publish` - Could be a PATCH, but POST is clearer
- Separate `/published` endpoint - Easier than filtering every time
- Slug-based access - Better for SEO and user experience

The query parameters follow common conventions (page, limit, search) so frontend devs don't need to learn anything new.

## Environment variables

Copy `.env.example` to `.env` and adjust:

```bash
# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=blogdb
DB_USER=bloguser
DB_PASSWORD=blogpass

# App
PORT=3000
JWT_SECRET=your-secret-key-here
```

## Docker

The included `docker-compose.yml` sets up PostgreSQL for development:

```bash
docker compose up -d postgres  # Start just the database
docker compose up -d           # Start everything
docker compose down            # Stop services
```

## Deployment

For production:

1. Set `NODE_ENV=production`
2. Use a proper database (not the Docker one)
3. Set a strong `JWT_SECRET`
4. Build: `npm run build`
5. Start: `npm run start:prod`

## Common issues

**Can't connect to database?**
- Make sure PostgreSQL is running
- Check your `.env` file
- Try `docker compose up -d postgres`

**Port 3000 already in use?**
- Change `PORT` in `.env`
- Or kill whatever's using it: `lsof -ti:3000 | xargs kill`

**Migration errors?**
- Try `npm run db:drop` then `npm run db:migrate`
- Check the migration files in `drizzle/migrations/`