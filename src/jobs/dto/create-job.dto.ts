import { IsEmpty, IsNotEmpty, IsString } from 'class-validator';

export class CreateJobDto {
  //Purpose of using CreateJobDto class is to define the shape of the data that we expect to receive in the request body when creating a new job. It is used to validate the incoming data and ensure that it meets the required criteria. In this case, we are using CreateJobDto to validate the job object that we receive in the request body.
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  company: string;

  @IsString()
  @IsNotEmpty()
  description: string;
}
