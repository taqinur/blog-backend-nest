-- Blog Database Initialization Script
-- This script runs when the PostgreSQL container is first created

-- Create UUID extension for generating UUIDs
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create pg_trgm extension for full-text search (useful for searching posts)
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- Optional: Create unaccent extension for accent-insensitive search
CREATE EXTENSION IF NOT EXISTS "unaccent";

-- Set timezone
SET timezone = 'UTC';

-- Grant privileges to the blog user
GRANT ALL PRIVILEGES ON DATABASE blogdb TO bloguser;

-- Create a schema for better organization (optional)
-- CREATE SCHEMA IF NOT EXISTS blog;
-- GRANT ALL ON SCHEMA blog TO bloguser;

-- Log initialization
DO $$
BEGIN
    RAISE NOTICE 'Blog database initialized successfully';
    RAISE NOTICE 'Extensions created: uuid-ossp, pg_trgm, unaccent';
    RAISE NOTICE 'Database ready for Drizzle ORM migrations';
END $$;
