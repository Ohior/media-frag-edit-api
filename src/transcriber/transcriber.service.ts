import { Injectable } from '@nestjs/common';
import { TranscribeEntry, TranscribeExit } from './transcribe.entity';

@Injectable()
export class TranscriberService {

    async executeUploadMedia(transcribeEntry: TranscribeEntry): Promise<TranscribeExit> {
        let mediaPath = transcribeEntry.mediaPath
        let subtitlePath = ""

        return new TranscribeExit({
            mediaPath: mediaPath,
            subtitlePath: subtitlePath
        })
    }
}
