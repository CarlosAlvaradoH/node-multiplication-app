import fs, { mkdir } from 'fs';
import { yarg } from './config/plugins/yargs.plugin';

// console.log(yarg)


let outputMessage: string = "";
// const base: number = yarg.b;
// const limit: number = yarg.l;
// const show: boolean = yarg.s;
const { b: base, l: limit, s: show } = yarg
const headerMessage: string =
    ` ==============================
 tabla del ${base}
 ============================== \n
`

for (let i = 1; i <= limit; i++) {
    outputMessage += `${base} X ${i} = ${base * i}\n`
}

const finalMessage = headerMessage + outputMessage

if (show) console.log(finalMessage)

const outputPath: string = 'outputs'
const filePath: string = `tabla-${base}.txt`

fs.mkdirSync(outputPath, { recursive: true })

fs.writeFileSync(`${outputPath}/${filePath}`, finalMessage, 'utf-8')
console.log('File Created.!')




//============== solucion propia a tarea ======================
// import * as fs from 'fs/promises';
// import path from 'path';

// const directoryPath = 'outputs';
// const filePath = path.join(directoryPath, 'tabla-5.txt'); 


// async function writeToFileAsync(filename: string, content: string): Promise<void> {
//     try {
//         await fs.mkdir(directoryPath, { recursive: true });
//         await fs.writeFile(filePath, content, 'utf8');
//         console.log(`Data written to file: ${filename}`);
//     } catch (err) {
//         console.error('An error occurred:', err);
//     }
// }

// let table: string = `
// ==============================
// tabla del 5
// ============================== \n`

// for (let i = 0; i <= 10; i++) {
//     let nub = 5
//     table += `\n${nub} X ${i} = ${5 * i}`
// }

// writeToFileAsync('./outputs/tabla-5.txt', table);