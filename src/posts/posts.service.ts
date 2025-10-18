import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { PostsRepository } from './posts.repository';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { QueryPostDto } from './dto/query-post.dto';
import { PostResponseDto, PaginatedPostResponseDto } from './dto/post-response.dto';
import { SlugUtil, PostStatus, createPaginationMeta, PAGINATION } from '../shared';
import { Post } from '../database/schema';

@Injectable()
export class PostsService {
  constructor(private readonly postsRepository: PostsRepository) {}

  async create(createPostDto: CreatePostDto): Promise<PostResponseDto> {
    let slug = SlugUtil.generate(createPostDto.title);

    const slugExists = await this.postsRepository.slugExists(slug);
    if (slugExists) {
      slug = SlugUtil.generateUnique(createPostDto.title);
    }

    const postData = {
      ...createPostDto,
      slug,
      publishedAt: createPostDto.status === PostStatus.PUBLISHED ? new Date() : null,
    };

    const post = await this.postsRepository.create(postData);
    return new PostResponseDto(post);
  }

  async findAll(query: QueryPostDto): Promise<PaginatedPostResponseDto> {
    const { data, total } = await this.postsRepository.findAll(query);

    const page = query.page || PAGINATION.DEFAULT_PAGE;
    const limit = query.limit || PAGINATION.DEFAULT_LIMIT;
    const meta = createPaginationMeta(page, limit, total);

    return {
      data: data.map((post) => new PostResponseDto(post)),
      meta,
    };
  }

  async findOne(id: string): Promise<PostResponseDto> {
    const post = await this.postsRepository.findById(id);

    if (!post) {
      throw new NotFoundException(`Post with ID ${id} not found`);
    }

    await this.postsRepository.incrementViewCount(id);

    return new PostResponseDto(post);
  }

  async findBySlug(slug: string): Promise<PostResponseDto> {
    const post = await this.postsRepository.findBySlug(slug);

    if (!post) {
      throw new NotFoundException(`Post with slug ${slug} not found`);
    }

    await this.postsRepository.incrementViewCount(post.id);

    return new PostResponseDto(post);
  }

  async update(id: string, updatePostDto: UpdatePostDto): Promise<PostResponseDto> {
    const existingPost = await this.postsRepository.findById(id);
    if (!existingPost) {
      throw new NotFoundException(`Post with ID ${id} not found`);
    }

    let updateData: any = { ...updatePostDto };

    if (updatePostDto.title && updatePostDto.title !== existingPost.title) {
      let newSlug = SlugUtil.generate(updatePostDto.title);

      const slugExists = await this.postsRepository.slugExists(newSlug);
      if (slugExists) {
        const existingPostWithSlug = await this.postsRepository.findBySlug(newSlug);
        if (existingPostWithSlug && existingPostWithSlug.id !== id) {
          newSlug = SlugUtil.generateUnique(updatePostDto.title);
        }
      }

      updateData.slug = newSlug;
    }

    if (updatePostDto.status === PostStatus.PUBLISHED && existingPost.status !== PostStatus.PUBLISHED) {
      updateData.publishedAt = new Date();
    }

    delete updateData.touchUpdatedAt;

    const post = await this.postsRepository.update(id, updateData);
    return new PostResponseDto(post);
  }

  async remove(id: string): Promise<void> {
    await this.postsRepository.delete(id);
  }

  async publish(id: string): Promise<PostResponseDto> {
    const existingPost = await this.postsRepository.findById(id);

    if (!existingPost) {
      throw new NotFoundException(`Post with ID ${id} not found`);
    }

    if (existingPost.status === PostStatus.PUBLISHED) {
      throw new BadRequestException('Post is already published');
    }

    const post = await this.postsRepository.publish(id);
    return new PostResponseDto(post);
  }

  async archive(id: string): Promise<PostResponseDto> {
    const existingPost = await this.postsRepository.findById(id);

    if (!existingPost) {
      throw new NotFoundException(`Post with ID ${id} not found`);
    }

    if (existingPost.status === PostStatus.ARCHIVED) {
      throw new BadRequestException('Post is already archived');
    }

    const post = await this.postsRepository.archive(id);
    return new PostResponseDto(post);
  }

  async findPublished(query: QueryPostDto): Promise<PaginatedPostResponseDto> {
    const publishedQuery = Object.assign(new QueryPostDto(), { ...query, status: PostStatus.PUBLISHED });
    return this.findAll(publishedQuery);
  }
}
