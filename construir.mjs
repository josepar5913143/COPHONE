import {build} from 'esbuild';import fs from 'node:fs/promises';
await fs.mkdir('activos/fuentes',{recursive:true});
await fs.copyFile('node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2','activos/fuentes/manrope-latin.woff2');
await build({entryPoints:['src/app.jsx'],outfile:'script.js',bundle:true,minify:true,format:'iife',target:['es2020'],define:{'process.env.NODE_ENV':'"production"'},legalComments:'eof'});
console.log('COPHONE React compilado.');
