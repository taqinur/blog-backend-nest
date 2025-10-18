import { ApiProperty } from '@nestjs/swagger';
import { Post } from '../../database/schema';

export class PostResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  title: string;

  @ApiProperty()
  slug: string;

  @ApiProperty()
  content: string;

  @ApiProperty({ required: false })
  excerpt?: string;

  @ApiProperty()
  author: string;

  @ApiProperty({ required: false })
  featuredImage?: string;

  @ApiProperty({ enum: ['draft', 'published', 'archived'] })
  status: string;

  @ApiProperty({ required: false })
  publishedAt?: Date;

  @ApiProperty({ type: [String], required: false })
  tags?: string[];

  @ApiProperty({ required: false })
  metadata?: {
    seoTitle?: string;
    seoDescription?: string;
    seoKeywords?: string[];
    readingTime?: number;
  };

  @ApiProperty()
  viewCount: number;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;

  constructor(post: Post) {
    this.id = post.id;
    this.title = post.title;
    this.slug = post.slug;
    this.content = post.content;
    this.excerpt = post.excerpt || undefined;
    this.author = post.author;
    this.featuredImage = post.featuredImage || undefined;
    this.status = post.status;
    this.publishedAt = post.publishedAt || undefined;
    this.tags = post.tags || undefined;
    this.metadata = post.metadata as any;
    this.viewCount = post.viewCount;
    this.createdAt = post.createdAt;
    this.updatedAt = post.updatedAt;
  }
}

export class PaginatedPostResponseDto {
  @ApiProperty({ type: [PostResponseDto] })
  data: PostResponseDto[];

  @ApiProperty({
    example: {
      page: 1,
      limit: 10,
      total: 100,
      totalPages: 10,
      hasNext: true,
      hasPrevious: false,
    },
  })
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrevious: boolean;
  };
}
