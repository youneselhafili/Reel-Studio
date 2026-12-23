import './project-tmp.mjs';
import path from 'node:path';
import { promises as fs } from 'node:fs';
import { createRequire } from 'node:module';
import { ROOT } from './project-paths.mjs';
import {projectSceneBuild} from './project-scenes.mjs';

export const ENGINE = path.join(ROOT, 'engine');
export const APP_DIR = path.join(ENGINE, 'src', 'review-editor');
export const APP_ENTRY = path.join(APP_DIR, 'entry.tsx');
const engineRequire = createRequire(path.join(ENGINE, 'package.json'));

const TYPES = { '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.map': 'application/json; charset=utf-8' };
const posix = (p) => p.split(path.sep).join('/');


async function panelImports() {
  const dir = path.join(APP_DIR, 'panels');
  const names = (await fs.readdir(dir).catch(() => []))
    .filter((n) => /\.tsx?$/.test(n) && !/\.d\.ts$/.test(n) && !/\.test\.tsx?$/.test(n) && !n.startsWith('_'))
    .sort();
  return { names, code: names.map((n) => `import ${JSON.stringify(posix(path.join(dir, n)))};`).join('\n') || 'export {};' };
}

const panelsPlugin = {
  name: 'review-editor-panels',
  setup(build) {
    build.onResolve({ filter: /^virtual:panels$/ }, () => ({ path: 'virtual:panels', namespace: 'review-panels' }));
    build.onLoad({ filter: /.*/, namespace: 'review-panels' }, async () => ({ contents: (await panelImports()).code, loader: 'js', resolveDir: APP_DIR }));


    build.onResolve({ filter: /.*/, namespace: 'review-panels' }, (args) => ({ path: args.path, sideEffects: true }));
  },
};

export const indexHtml = ({ title = 'Younes Studio' } = {}) => `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 96 96'%3E%3Crect width='96' height='96' rx='22' fill='%23121214'/%3E%3Cg transform='translate(16 15)'%3E%3Cpath fill='%23F4EFE6' d='M6 8h16l8.2 14-8 13.5z'/%3E%3Cpath fill='%23FF4D2E' d='M42 8h16L39 40v18H25V37z'/%3E%3C/g%3E%3C/svg%3E">
<title>${title}</title>
<link rel="stylesheet" href="/app.css">
</head>
<body>
<div id="root"></div>
<script type="module" src="/app.js"></script>
</body>
</html>
`;






export async function buildReviewApp({ dev = false, edit } = {}) {
  const esbuild = engineRequire('esbuild');
  const sceneBuild=edit?await projectSceneBuild(edit):null;
  const scenePlugin={name:'project-scene-registry',setup(build){
    if(!sceneBuild)return;
    build.onResolve({filter:/(?:^|\/)registry\.ts$/},args=>path.resolve(args.resolveDir,args.path)===sceneBuild.engineRegistry?{path:sceneBuild.registry}:undefined);
  }};
  const t0 = performance.now();
  const outdir = path.join(ROOT, 'state', 'tmp', 'review-editor-virtual');
  const result = await esbuild.build({
    entryPoints: { app: APP_ENTRY },
    outdir,
    bundle: true,
    write: false,
    format: 'esm',
    platform: 'browser',
    target: ['chrome120'],
    jsx: 'automatic',
    tsconfig: path.join(ENGINE, 'tsconfig.json'),
    absWorkingDir: ENGINE,
    alias: { '@remotion/studio': path.join(APP_DIR, 'shims', 'studio.ts'), '@reel-studio':path.join(ENGINE,'src') },
    nodePaths:[path.join(ENGINE,'node_modules')],
    plugins: [panelsPlugin,scenePlugin],
    define: { 'process.env.NODE_ENV': dev ? '"development"' : '"production"' },
    sourcemap: dev ? 'inline' : false,
    minify: false,
    legalComments: 'none',
    logLevel: 'silent',
    metafile: true,
  });
  const files = new Map();
  let bytes = 0;
  for (const out of result.outputFiles) {
    const name = `/${path.basename(out.path)}`;
    files.set(name, { contents: Buffer.from(out.contents), type: TYPES[path.extname(name)] ?? 'application/octet-stream' });
    bytes += out.contents.byteLength;
  }
  if (!files.has('/app.js')) throw new Error('review-editor build produced no app.js');
  files.set('/index.html', { contents: Buffer.from(indexHtml()), type: 'text/html; charset=utf-8' });
  return {
    projectSceneHash:sceneBuild?.hash??null,
    files,
    ms: Math.round(performance.now() - t0),
    bytes,
    panels: (await panelImports()).names,
    warnings: result.warnings.map((w) => `${w.text}${w.location ? ` (${w.location.file}:${w.location.line})` : ''}`),
  };
}
