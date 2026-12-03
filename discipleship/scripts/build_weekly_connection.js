#!/usr/bin/env node
'use strict';
// One authored app, with the established MinistryBag delivery kept on its origin.
const fs = require('node:fs'), path = require('node:path');
const source = path.resolve(__dirname, '../tools/weekly-connection-time');
const target = path.resolve(__dirname, '../../weeklyconnectiontime');
const focusSource=fs.readFileSync(path.join(__dirname,'focus-modality.js'));
const syncSource=fs.readFileSync(path.join(__dirname,'companion-sync.js'));
const check = process.argv.includes('--check');
if (!check) fs.mkdirSync(target, {recursive:true});
if(check){
 if(!fs.existsSync(path.join(source,'focus-modality.js'))||!fs.readFileSync(path.join(source,'focus-modality.js')).equals(focusSource))throw Error('Shared focus helper is stale in weekly-connection-time');
 if(!fs.existsSync(path.join(source,'companion-sync.js'))||!fs.readFileSync(path.join(source,'companion-sync.js')).equals(syncSource))throw Error('Shared sync helper is stale in weekly-connection-time');
}else{
 fs.writeFileSync(path.join(source,'focus-modality.js'),focusSource);
 fs.writeFileSync(path.join(source,'companion-sync.js'),syncSource);
}
for (const file of ['focus-modality.js','companion-sync.js','index.html','styles.css','app.js','weeklyconnectiontimelogo.png','ministrybagsatchel1.svg','og.png']) {
 let original = fs.readFileSync((file==='focus-modality.js'||file==='companion-sync.js')?path.join(__dirname,file):path.join(source,file));
 if (file.endsWith('.html')) original = Buffer.from(original.toString('utf8').replaceAll('href="../../index.html"','href="https://growingtogetherdiscipleship.com/index.html"').replaceAll('href="../../index.html#202-8"','href="https://growingtogetherdiscipleship.com/index.html#202-8"').replaceAll('href="../"','href="https://growingtogetherdiscipleship.com/tools/"'));
 const marker = file==='focus-modality.js'?'/* Generated from discipleship/scripts/focus-modality.js. Run node discipleship/scripts/build_weekly_connection.js. */\n':file==='companion-sync.js'?'/* Generated from discipleship/scripts/companion-sync.js. Run node discipleship/scripts/build_weekly_connection.js. */\n':file.endsWith('.html') ? '<!-- Generated from discipleship/tools/weekly-connection-time/index.html. Edit that source, then run node discipleship/scripts/build_weekly_connection.js. -->\n' : /[.](js|css)$/.test(file) ? '/* Generated from discipleship/tools/weekly-connection-time/'+file+'. Edit the source, then run node discipleship/scripts/build_weekly_connection.js. */\n' : '';
 const content = Buffer.concat([Buffer.from(marker), original]);
 if (check) {
  if (!fs.existsSync(path.join(target,file)) || !fs.readFileSync(path.join(target,file)).equals(content)) throw new Error('Weekly Connection Time mirror is stale: '+file);
 } else fs.writeFileSync(path.join(target,file),content);
}
console.log(check ? 'Weekly Connection Time mirrors match their single source.' : 'Built the MinistryBag Weekly Connection Time mirror.');
