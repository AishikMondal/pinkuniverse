// Optional standalone syntax check; needs TypeScript installed (npm install).
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
let count=0,errors=0;
function walk(dir){for(const file of fs.readdirSync(dir)){const p=path.join(dir,file);if(fs.statSync(p).isDirectory())walk(p);else if(/\.tsx?$/.test(p)&&!p.endsWith('.d.ts')){count++;const result=ts.transpileModule(fs.readFileSync(p,'utf8'),{fileName:p,reportDiagnostics:true,compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext,jsx:ts.JsxEmit.ReactJSX,isolatedModules:true}});for(const d of result.diagnostics||[]){if(d.category===ts.DiagnosticCategory.Error){errors++;console.error(p,ts.flattenDiagnosticMessageText(d.messageText,'\n'));}}}}}
walk('src');console.log(`${count} TypeScript source files checked; ${errors} syntax/transpilation errors.`);process.exitCode=errors?1:0;
