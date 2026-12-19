import { ApiProperty } from '@nestjs/swagger';
import { IsEmpty, IsNotEmpty, IsString } from 'class-validator';

export class CreateJobDto {
  //Purpose of using CreateJobDto class is to define the shape of the data that we expect to receive in the request body when creating a new job. It is used to validate the incoming data and ensure that it meets the required criteria. In this case, we are using CreateJobDto to validate the job object that we receive in the request body.

  @ApiProperty({ description: 'The title of the job' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ description: 'The company offering the job' })
  @IsString()
  @IsNotEmpty()
  company: string;

  @ApiProperty({ description: 'The description of the job' })
  @IsString()
  @IsNotEmpty()
  description: string;
}
