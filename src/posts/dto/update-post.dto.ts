import { ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { CreatePostDto } from './create-post.dto';
import { IsBoolean, IsOptional } from 'class-validator';

export class UpdatePostDto extends PartialType(CreatePostDto) {
  @ApiPropertyOptional({
    description: 'Whether to update the updatedAt timestamp',
    default: true,
  })
  @IsBoolean()
  @IsOptional()
  touchUpdatedAt?: boolean;
}
