export const API_CONFIG = {
  PREFIX: 'api',
  VERSION: 'v1',
  TIMEOUT: 30000,
} as const;

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 100,
} as const;

export const POST_CONFIG = {
  SLUG_MAX_LENGTH: 255,
  TITLE_MAX_LENGTH: 255,
  EXCERPT_MAX_LENGTH: 500,
  CONTENT_MAX_LENGTH: 50000,
} as const;

export const VALIDATION_MESSAGES = {
  REQUIRED: 'This field is required',
  INVALID_EMAIL: 'Please provide a valid email address',
  MIN_LENGTH: (min: number) => `Minimum length is ${min} characters`,
  MAX_LENGTH: (max: number) => `Maximum length is ${max} characters`,
  INVALID_UUID: 'Please provide a valid UUID',
} as const;

export const ERROR_MESSAGES = {
  POST_NOT_FOUND: 'Post not found',
  SLUG_ALREADY_EXISTS: 'A post with this slug already exists',
  UNAUTHORIZED: 'Unauthorized access',
  FORBIDDEN: 'Access forbidden',
  VALIDATION_ERROR: 'Validation failed',
} as const;