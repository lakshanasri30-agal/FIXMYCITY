import { exec } from 'child_process';
import fs from 'fs';

exec('npm run build', (error, stdout, stderr) => {
    const output = `STDOUT:\n${stdout}\n\nSTDERR:\n${stderr}\n\nERROR:\n${error ? error.message : 'none'}`;
    fs.writeFileSync('error.txt', output, 'utf-8');
    console.log('Done writing error.txt');
});
