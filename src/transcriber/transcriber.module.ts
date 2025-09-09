import { Module } from '@nestjs/common';
import { TranscriberService } from './transcriber.service';
import { TranscriberController } from './transcriber.controller';

@Module({
  providers: [TranscriberService],
  controllers: [TranscriberController]
})
export class TranscriberModule { }
