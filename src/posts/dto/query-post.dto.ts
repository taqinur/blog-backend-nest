import { ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsOptional,
  IsString,
  IsEnum,
  IsInt,
  Min,
  Max,
  IsArray,
} from 'class-validator';
import { Type } from 'class-transformer';
import { PostStatus, SortOrder, PostSortBy } from '../../shared';
import { PAGINATION } from '../../shared';

export class QueryPostDto {
  @ApiPropertyOptional({
    description: 'Page number',
    minimum: 1,
    default: PAGINATION.DEFAULT_PAGE,
  })
  @IsInt()
  @Min(1)
  @Type(() => Number)
  @IsOptional()
  page?: number = PAGINATION.DEFAULT_PAGE;

  @ApiPropertyOptional({
    description: 'Number of items per page',
    minimum: 1,
    maximum: PAGINATION.MAX_LIMIT,
    default: PAGINATION.DEFAULT_LIMIT,
  })
  @IsInt()
  @Min(1)
  @Max(PAGINATION.MAX_LIMIT)
  @Type(() => Number)
  @IsOptional()
  limit?: number = PAGINATION.DEFAULT_LIMIT;

  @ApiPropertyOptional({
    description: 'Sort field',
    enum: PostSortBy,
    default: PostSortBy.CREATED_AT,
  })
  @IsEnum(PostSortBy)
  @IsOptional()
  sortBy?: PostSortBy = PostSortBy.CREATED_AT;

  @ApiPropertyOptional({
    description: 'Sort order',
    enum: SortOrder,
    default: SortOrder.DESC,
  })
  @IsEnum(SortOrder)
  @IsOptional()
  sortOrder?: SortOrder = SortOrder.DESC;

  @ApiPropertyOptional({
    description: 'Filter by post status',
    enum: PostStatus,
  })
  @IsEnum(PostStatus)
  @IsOptional()
  status?: PostStatus;

  @ApiPropertyOptional({
    description: 'Filter by author',
    example: 'John Doe',
  })
  @IsString()
  @IsOptional()
  author?: string;

  @ApiPropertyOptional({
    description: 'Search in title, content, and excerpt',
    example: 'NestJS',
  })
  @IsString()
  @IsOptional()
  search?: string;

  @ApiPropertyOptional({
    description: 'Filter by tags (comma-separated)',
    example: 'nestjs,typescript',
    type: String,
  })
  @IsOptional()
  tags?: string;

  // Computed property to convert tags string to array
  get tagsArray(): string[] | undefined {
    if (!this.tags) return undefined;
    return this.tags.split(',').map((tag) => tag.trim()).filter(Boolean);
  }
}
