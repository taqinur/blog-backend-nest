import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { PostsService } from './posts.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { QueryPostDto } from './dto/query-post.dto';
import { PostResponseDto, PaginatedPostResponseDto } from './dto/post-response.dto';
import { ApiPaginatedResponse } from '../common';

@ApiTags('posts')
@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new post' })
  @ApiResponse({
    status: 201,
    description: 'The post has been successfully created.',
    type: PostResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  create(@Body() createPostDto: CreatePostDto): Promise<PostResponseDto> {
    return this.postsService.create(createPostDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all posts with pagination and filtering' })
  @ApiPaginatedResponse(PostResponseDto)
  findAll(@Query() query: QueryPostDto): Promise<PaginatedPostResponseDto> {
    return this.postsService.findAll(query);
  }

  @Get('published')
  @ApiOperation({ summary: 'Get only published posts' })
  @ApiPaginatedResponse(PostResponseDto)
  findPublished(@Query() query: QueryPostDto): Promise<PaginatedPostResponseDto> {
    return this.postsService.findPublished(query);
  }

  @Get('slug/:slug')
  @ApiOperation({ summary: 'Get a post by slug' })
  @ApiParam({ name: 'slug', description: 'Post slug' })
  @ApiResponse({
    status: 200,
    description: 'Return the post.',
    type: PostResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Post not found.' })
  findBySlug(@Param('slug') slug: string): Promise<PostResponseDto> {
    return this.postsService.findBySlug(slug);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a post by ID' })
  @ApiParam({ name: 'id', description: 'Post ID (UUID)' })
  @ApiResponse({
    status: 200,
    description: 'Return the post.',
    type: PostResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Post not found.' })
  findOne(@Param('id') id: string): Promise<PostResponseDto> {
    return this.postsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a post' })
  @ApiParam({ name: 'id', description: 'Post ID (UUID)' })
  @ApiResponse({
    status: 200,
    description: 'The post has been successfully updated.',
    type: PostResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Post not found.' })
  update(
    @Param('id') id: string,
    @Body() updatePostDto: UpdatePostDto,
  ): Promise<PostResponseDto> {
    return this.postsService.update(id, updatePostDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a post' })
  @ApiParam({ name: 'id', description: 'Post ID (UUID)' })
  @ApiResponse({
    status: 204,
    description: 'The post has been successfully deleted.',
  })
  @ApiResponse({ status: 404, description: 'Post not found.' })
  remove(@Param('id') id: string): Promise<void> {
    return this.postsService.remove(id);
  }

  @Post(':id/publish')
  @ApiOperation({ summary: 'Publish a draft post' })
  @ApiParam({ name: 'id', description: 'Post ID (UUID)' })
  @ApiResponse({
    status: 200,
    description: 'The post has been successfully published.',
    type: PostResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Post not found.' })
  @ApiResponse({ status: 400, description: 'Post is already published.' })
  publish(@Param('id') id: string): Promise<PostResponseDto> {
    return this.postsService.publish(id);
  }

  @Post(':id/archive')
  @ApiOperation({ summary: 'Archive a post' })
  @ApiParam({ name: 'id', description: 'Post ID (UUID)' })
  @ApiResponse({
    status: 200,
    description: 'The post has been successfully archived.',
    type: PostResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Post not found.' })
  @ApiResponse({ status: 400, description: 'Post is already archived.' })
  archive(@Param('id') id: string): Promise<PostResponseDto> {
    return this.postsService.archive(id);
  }
}
