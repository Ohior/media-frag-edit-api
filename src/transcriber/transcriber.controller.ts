import { Body, Controller, Get, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { TranscriberService } from './transcriber.service';
import { Constants } from 'src/constants';
import { TranscribeEntry, TranscribeExit } from './transcribe.entity';
import { FileInterceptor } from '@nestjs/platform-express';
import path from 'path';

@Controller(Constants.API_ROOT + '/transcriber')
export class TranscriberController {
    constructor(private readonly transcriberService: TranscriberService) { }


    @Post("upload")
    @UseInterceptors(FileInterceptor('file'))
    // async uploadMedia(@UploadedFile() file: Express.Multer.File, @Body() transcribeEntry: TranscribeEntry): Promise<TranscribeExit> {
    async uploadMedia(@UploadedFile() file: Express.Multer.File): Promise<void> {
        const filePath = path.join(__dirname, '..', file.path || file.filename);
        console.log("File path is " + filePath);

        // return this.transcriberService.executeUploadMedia(transcribeEntry)
    }

    @Get()
    getHello(): string {
        return 'Hello World!';
    }
}
