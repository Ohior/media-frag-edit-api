import { Test, TestingModule } from '@nestjs/testing';
import { TranscriberService } from './transcriber.service';

describe('TranscriberService', () => {
  let service: TranscriberService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TranscriberService],
    }).compile();

    service = module.get<TranscriberService>(TranscriberService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
