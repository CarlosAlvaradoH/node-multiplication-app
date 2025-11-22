import fs from 'fs';

export interface SaveFileUseCase {
    execute: (options: Options) => boolean
}

export interface Options {
    fielContent: string;
    fileDestination?: string;
    fileName?: string;
}

export class SaveFile implements SaveFileUseCase {

    constructor(
        /** repository:StorageRepository */
    ) { };

    execute({
        fielContent,
        fileDestination = 'outputs',
        fileName = 'table'
    }: Options): boolean {

        try {
            fs.mkdirSync(fileDestination, { recursive: true })
            fs.writeFileSync(`${fileDestination}/${fileName}.txt`, fielContent, 'utf-8')
            return true
        } catch (error) {
            console.error(error);
            return false
        }


    };
}