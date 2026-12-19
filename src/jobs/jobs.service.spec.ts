import { Test, TestingModule } from '@nestjs/testing';
import { JobsService } from './jobs.service.js';
import { UpdateJobDto } from './dto/update-job.dto.js';

describe('JobsService', () => {
  let service: JobsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [JobsService],
    }).compile();

    service = module.get<JobsService>(JobsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('updates only the provided job fields', () => {
    const job = service.create({
      title: 'Engineer',
      company: 'Acme',
      description: 'Build tools',
    });

    const updateJobDto = new UpdateJobDto();
    updateJobDto.company = 'Globex';

    const updatedJob = service.update(job.id, updateJobDto);

    expect(updatedJob).toEqual({
      id: job.id,
      title: 'Engineer',
      company: 'Globex',
      description: 'Build tools',
    });
  });

  it('replaces all editable fields of a job', () => {
    const job = service.create({
      title: 'Engineer',
      company: 'Acme',
      description: 'Build tools',
    });

    const replacedJob = service.replace(job.id, {
      title: 'Designer',
      company: 'Globex',
      description: 'Design products',
    });

    expect(replacedJob).toEqual({
      id: job.id,
      title: 'Designer',
      company: 'Globex',
      description: 'Design products',
    });
  });

  it('deletes a job and reports when the job does not exist', () => {
    const job = service.create({
      title: 'Engineer',
      company: 'Acme',
      description: 'Build tools',
    });

    service.remove(job.id);

    expect(() => service.findOne(job.id)).toThrow('Job is not found');
    expect(() => service.remove(job.id)).toThrow('Job is not found');
  });
});
