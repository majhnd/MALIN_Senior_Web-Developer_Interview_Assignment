// koa-session 7 is written against the zod 3 api (z.function().args()), which got removed in zod 4.
// we force zod 4 (zod 3 has an open advisory) so point it at zod/v3, which is the old api shipped inside zod 4.
// remove this once koa-session moves to zod 4.
const fs = require('fs');
const path = require('path');

let root;
try {
  root = path.dirname(require.resolve('koa-session/package.json'));
} catch {
  process.exit(0);
}

for (const file of ['dist/commonjs/index.js', 'dist/esm/index.js']) {
  const p = path.join(root, file);
  if (!fs.existsSync(p)) continue;
  const src = fs.readFileSync(p, 'utf8');
  const out = src.replace(/require\("zod"\)/g, 'require("zod/v3")').replace(/from ['"]zod['"]/g, "from 'zod/v3'");
  if (out !== src) fs.writeFileSync(p, out);
}
