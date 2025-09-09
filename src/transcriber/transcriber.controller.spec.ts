import { Test, TestingModule } from '@nestjs/testing';
import { TranscriberController } from './transcriber.controller';

describe('TranscriberController', () => {
  let controller: TranscriberController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TranscriberController],
    }).compile();

    controller = module.get<TranscriberController>(TranscriberController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
