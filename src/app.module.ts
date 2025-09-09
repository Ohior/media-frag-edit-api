import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TranscriberModule } from './transcriber/transcriber.module';

@Module({
  imports: [TranscriberModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
