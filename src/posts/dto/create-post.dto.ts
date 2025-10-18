import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsArray,
  IsUrl,
  MaxLength,
  IsEnum,
  IsObject,
} from 'class-validator';
import { PostStatus } from '../../shared';
import { POST_CONFIG } from '../../shared';

export class CreatePostDto {
  @ApiProperty({
    description: 'Post title',
    example: 'Getting Started with NestJS and Drizzle ORM',
    maxLength: POST_CONFIG.TITLE_MAX_LENGTH,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(POST_CONFIG.TITLE_MAX_LENGTH)
  title: string;

  @ApiProperty({
    description: 'Post content in markdown format',
    example: '# Introduction\n\nThis is a comprehensive guide to...',
    maxLength: POST_CONFIG.CONTENT_MAX_LENGTH,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(POST_CONFIG.CONTENT_MAX_LENGTH)
  content: string;

  @ApiPropertyOptional({
    description: 'Short excerpt or description',
    example: 'Learn how to build a modern backend with NestJS and Drizzle ORM',
    maxLength: POST_CONFIG.EXCERPT_MAX_LENGTH,
  })
  @IsString()
  @IsOptional()
  @MaxLength(POST_CONFIG.EXCERPT_MAX_LENGTH)
  excerpt?: string;

  @ApiProperty({
    description: 'Author name',
    example: 'John Doe',
    maxLength: 100,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  author: string;

  @ApiPropertyOptional({
    description: 'Featured image URL',
    example: 'https://example.com/images/post-cover.jpg',
    maxLength: 500,
  })
  @IsUrl()
  @IsOptional()
  @MaxLength(500)
  featuredImage?: string;

  @ApiPropertyOptional({
    description: 'Post status',
    enum: PostStatus,
    default: PostStatus.DRAFT,
  })
  @IsEnum(PostStatus)
  @IsOptional()
  status?: PostStatus;

  @ApiPropertyOptional({
    description: 'Array of tags',
    example: ['nestjs', 'typescript', 'drizzle-orm'],
    type: [String],
  })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  tags?: string[];

  @ApiPropertyOptional({
    description: 'SEO and additional metadata',
    example: {
      seoTitle: 'Getting Started with NestJS - Complete Guide',
      seoDescription: 'A comprehensive guide to building backends with NestJS',
      seoKeywords: ['nestjs', 'typescript', 'backend'],
      readingTime: 10,
    },
  })
  @IsObject()
  @IsOptional()
  metadata?: {
    seoTitle?: string;
    seoDescription?: string;
    seoKeywords?: string[];
    readingTime?: number;
  };
}
