import { defineConfig } from 'drizzle-kit';
import * as dotenv from 'dotenv';

// Load environment variables
dotenv.config({ path: '.env.development' });

export default defineConfig({
  schema: './src/database/schema/*.ts',
  out: './drizzle/migrations',
  dialect: 'postgresql',
  dbCredentials: {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432'),
    user: process.env.DB_USER || 'bloguser',
    password: process.env.DB_PASSWORD || 'blogpass',
    database: process.env.DB_NAME || 'blogdb',
  },
  verbose: true,
  strict: true,
});
