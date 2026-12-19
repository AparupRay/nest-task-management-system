import { ApiProperty } from '@nestjs/swagger';

export class JobResponseDto {
  @ApiProperty({ example: 1, description: 'The unique job ID' })
  id: number;

  @ApiProperty({ example: 'Software Engineer', description: 'The job title' })
  title: string;

  @ApiProperty({ example: 'Acme Inc.', description: 'The hiring company' })
  company: string;

  @ApiProperty({
    example: 'Build and maintain software products.',
    description: 'The job description',
  })
  description: string;
}
