import fs from 'fs';
import path from 'path';

function walkDir(dir) {
    fs.readdirSync(dir).forEach(f => {
        let dirPath = path.join(dir, f);
        let isDirectory = fs.statSync(dirPath).isDirectory();
        if (isDirectory) {
            if (f !== 'node_modules' && f !== 'dist' && f !== '.git') {
                walkDir(dirPath);
            }
        } else {
            if (f.endsWith('.js') || f.endsWith('.jsx') || f.endsWith('.html') || f.endsWith('.css') || f.endsWith('.md')) {
                let content = fs.readFileSync(dirPath, 'utf8');
                let updated = false;
                
                const replacements = [
                    ['MOLLIS AI', 'MOLLIS AI'],
                    ['mollis.ai', 'mollis.ai'],
                    ['mollisai', 'mollisai']
                ];
                
                for (const [search, replace] of replacements) {
                    if (content.includes(search)) {
                        content = content.replaceAll(search, replace);
                        updated = true;
                    }
                }
                
                if (updated) {
                    fs.writeFileSync(dirPath, content, 'utf8');
                    console.log(`Updated ${dirPath}`);
                }
            }
        }
    });
}
walkDir('.');
