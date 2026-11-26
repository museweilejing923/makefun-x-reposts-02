// makefun-x-reposts-02 entry: the program only carries POSTS.json into /output.
// The posts themselves live on X; the house reads their reposts, quotes and
// likes there. Nothing this program writes about the posts is scored.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
const posts = readFileSync(join(botDir, 'POSTS.json'), 'utf8');
writeFileSync(join(outDir, 'POSTS.json'), posts);
