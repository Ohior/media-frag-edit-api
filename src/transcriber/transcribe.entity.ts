import { IsString } from "class-validator";

class TranscribeEntry {
    constructor(init?: Partial<TranscribeEntry>) {
        Object.assign(this, init);
    }
    @IsString()
    mediaPath: string
}

class TranscribeExit {
    constructor(init?: Partial<TranscribeExit>) {
        Object.assign(this, init);
    }
    @IsString()
    mediaPath: string

    @IsString()
    subtitlePath: string
}

export {
    TranscribeEntry,
    TranscribeExit
}