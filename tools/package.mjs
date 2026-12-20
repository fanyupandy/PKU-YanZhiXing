// node tools/package.mjs OWNER/REPO — prepare assets locally, without publishing.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {Script} from 'node:vm';
import {createHash} from 'node:crypto';
const repo=process.argv[2];
if(!/^[a-z0-9][a-z0-9-]*\/[a-z0-9][a-z0-9._-]*$/i.test(repo))throw Error('Expected OWNER/REPO');
const src=readFileSync('yanzhixing.user.js','utf8').replaceAll('\r\n','\n');
const end='// ==/UserScript==';
const [head,body,...extra]=src.split(end);
const v=head.match(/^\/\/ @version\s+(\d+\.\d+\.\d+)$/m)?.[1];
if(!v||!body||extra.length||/@(?:updateURL|downloadURL)/.test(head))throw Error('Check userscript metadata');
const url=`https://github.com/${repo}/releases/latest/download/yanzhixing`;
const meta=head+`// @homepageURL  https://github.com/${repo}\n// @supportURL   https://github.com/${repo}/issues\n// @updateURL    ${url}.meta.js\n// @downloadURL  ${url}.user.js\n${end}`;
const full=meta+body;
new Script(full);
mkdirSync('dist',{recursive:true});
let sums='';
for(const [file,text] of [['yanzhixing.user.js',full],['yanzhixing.meta.js',meta+'\n']]){
 writeFileSync('dist/'+file,text);sums+=createHash('sha256').update(text).digest('hex')+'  '+file+'\n';
}
writeFileSync('dist/SHA256SUMS.txt',sums);
console.log(`v${v} · ${url}.user.js`);
