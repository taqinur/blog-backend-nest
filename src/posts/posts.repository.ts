import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { PostgresJsDatabase } from 'drizzle-orm/postgres-js';
import { eq, ilike, and, or, desc, asc, sql, count } from 'drizzle-orm';
import { DATABASE_CONNECTION } from '../database/database.provider';
import * as schema from '../database/schema';
import { posts, Post, NewPost } from '../database/schema';
import { QueryPostDto } from './dto/query-post.dto';
import { PostSortBy, SortOrder, calculatePagination } from '../shared';

@Injectable()
export class PostsRepository {
  constructor(
    @Inject(DATABASE_CONNECTION)
    private readonly db: PostgresJsDatabase<typeof schema>,
  ) {}

  async create(postData: NewPost): Promise<Post> {
    const [post] = await this.db.insert(posts).values(postData).returning();
    return post;
  }

  async findAll(query: QueryPostDto): Promise<{ data: Post[]; total: number }> {
    const { sortBy = PostSortBy.CREATED_AT, sortOrder, status, author, search, tagsArray } = query;
    const { limit, offset } = calculatePagination({ page: query.page, limit: query.limit });

    const conditions: any[] = [];

    if (status) {
      conditions.push(eq(posts.status, status));
    }

    if (author) {
      conditions.push(eq(posts.author, author));
    }

    if (search) {
      conditions.push(
        or(
          ilike(posts.title, `%${search}%`),
          ilike(posts.content, `%${search}%`),
          ilike(posts.excerpt, `%${search}%`),
        ),
      );
    }

    if (tagsArray && tagsArray.length > 0) {
      conditions.push(
        sql`${posts.tags} && ARRAY[${sql.join(tagsArray.map(tag => sql`${tag}`), sql`, `)}]::text[]`
      );
    }

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    const sortColumn = this.getSortColumn(sortBy);
    const orderClause = sortOrder === SortOrder.ASC ? asc(sortColumn) : desc(sortColumn);


    const data = await this.db
      .select()
      .from(posts)
      .where(whereClause)
      .orderBy(orderClause)
      .limit(limit)
      .offset(offset);

    const [{ value: total }] = await this.db
      .select({ value: count() })
      .from(posts)
      .where(whereClause);

    return { data, total };
  }

  async findById(id: string): Promise<Post | null> {
    const [post] = await this.db
      .select()
      .from(posts)
      .where(eq(posts.id, id))
      .limit(1);

    return post || null;
  }

  async findBySlug(slug: string): Promise<Post | null> {
    const [post] = await this.db
      .select()
      .from(posts)
      .where(eq(posts.slug, slug))
      .limit(1);

    return post || null;
  }

  async slugExists(slug: string): Promise<boolean> {
    const [result] = await this.db
      .select({ count: count() })
      .from(posts)
      .where(eq(posts.slug, slug));

    return result.count > 0;
  }

  async update(id: string, postData: Partial<NewPost>): Promise<Post> {
    const [post] = await this.db
      .update(posts)
      .set({ ...postData, updatedAt: new Date() })
      .where(eq(posts.id, id))
      .returning();

    if (!post) {
      throw new NotFoundException(`Post with ID ${id} not found`);
    }

    return post;
  }

  async delete(id: string): Promise<void> {
    const result = await this.db
      .delete(posts)
      .where(eq(posts.id, id))
      .returning();

    if (result.length === 0) {
      throw new NotFoundException(`Post with ID ${id} not found`);
    }
  }

  async publish(id: string): Promise<Post> {
    const [post] = await this.db
      .update(posts)
      .set({
        status: 'published',
        publishedAt: new Date(),
        updatedAt: new Date(),
      })
      .where(eq(posts.id, id))
      .returning();

    if (!post) {
      throw new NotFoundException(`Post with ID ${id} not found`);
    }

    return post;
  }

  async archive(id: string): Promise<Post> {
    const [post] = await this.db
      .update(posts)
      .set({ status: 'archived', updatedAt: new Date() })
      .where(eq(posts.id, id))
      .returning();

    if (!post) {
      throw new NotFoundException(`Post with ID ${id} not found`);
    }

    return post;
  }

  async incrementViewCount(id: string): Promise<void> {
    await this.db
      .update(posts)
      .set({ viewCount: sql`${posts.viewCount} + 1` })
      .where(eq(posts.id, id));
  }

  private getSortColumn(sortBy: PostSortBy) {
    switch (sortBy) {
      case PostSortBy.CREATED_AT:
        return posts.createdAt;
      case PostSortBy.UPDATED_AT:
        return posts.updatedAt;
      case PostSortBy.TITLE:
        return posts.title;
      case PostSortBy.VIEW_COUNT:
        return posts.viewCount;
      default:
        return posts.createdAt;
    }
  }
}
