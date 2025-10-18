import { PostStatus } from '../enums';

export interface IPost {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  status: PostStatus;
  tags?: string[];
  viewCount: number;
  metadata?: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}

export interface ICreatePost {
  title: string;
  content: string;
  excerpt?: string;
  status?: PostStatus;
  tags?: string[];
  metadata?: Record<string, any>;
}

export interface IUpdatePost {
  title?: string;
  content?: string;
  excerpt?: string;
  status?: PostStatus;
  tags?: string[];
  metadata?: Record<string, any>;
}

export interface IPostFilter {
  status?: PostStatus;
  search?: string;
  tags?: string[];
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface IRepository<T, CreateDto, UpdateDto> {
  findAll(filter?: any): Promise<{ data: T[]; total: number }>;
  findById(id: string): Promise<T | null>;
  create(createDto: CreateDto): Promise<T>;
  update(id: string, updateDto: UpdateDto): Promise<T | null>;
  delete(id: string): Promise<boolean>;
}