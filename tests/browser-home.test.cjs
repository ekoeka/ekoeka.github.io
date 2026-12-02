const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BIN || '/usr/bin/chromium',args:['--no-sandbox']});
 try {
 const page=await browser.newPage();
 let skills=1;
 await page.route('https://docs.google.com/**',r=>{
 const id=new URL(r.request().url()).searchParams.get('gid');
 const csv=id==='1750646490' ? 'Kategori,Nama,Level,Ikon\n'+Array.from({length:skills},(_,i)=>`Embedded,Skill ${i+1},88,fa-solid fa-code\n`).join('') : id==='749679957' ? 'Posisi,Instansi,Tahun,Deskripsi\nContoh fixture,Instansi fixture,2025,Deskripsi fixture\n' : id==='0' ? 'title,summary,description,images,github,date,tags,youtube,journal,Project ID,Cover Image,Category,Technologies,Status\nAlpha,Example,Description,,,,Tag,,,alpha,,Electronics,KiCad,Prototype\nBeta,Example,Detail,,,2025-02,Tag,,,beta,,Software,Node,Unknown\n' : 'header\n';
 return r.fulfill({body:csv,headers:{'access-control-allow-origin':'*'}});
 });
 for(const [width,height] of [[1920,1080],[1440,900],[1366,768],[768,1024],[390,844],[360,800]]) {
 await page.setViewportSize({width,height});
 for(const count of [1,30]){
 skills=count;
 await page.goto(process.env.PORTFOLIO_TEST_URL || 'http://localhost:8123/');
 await page.waitForSelector('.marquee-active');
 const geometry=await page.evaluate(()=>{
 const viewport=document.querySelector('.skills-viewport'), track=document.querySelector('.skill-track'), original=track.firstElementChild;
 const animation=track.getAnimations()[0];
 animation.pause();
 const period=animation.effect.getTiming().duration;
 animation.currentTime=period-.01;
 const tail=track.getBoundingClientRect().right-viewport.getBoundingClientRect().right;
 const before=track.children[1]?.getBoundingClientRect().left;
 animation.currentTime=period;
 const after=original.getBoundingClientRect().left;
 return {tail, before, after, duplicates:Array.from(track.children).slice(1).every(n=>n.getAttribute('aria-hidden')==='true'),overflow:document.documentElement.scrollWidth>innerWidth};
 });
 assert.ok(geometry.tail>=-.1,JSON.stringify({width,count,geometry}));
 assert.ok(Math.abs(geometry.before-geometry.after)<.1);
 assert.ok(geometry.duplicates);
 assert.equal(geometry.overflow,false);
 }
 }
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.waitForFunction(()=>document.querySelectorAll(".skill-group-set").length===1);
 assert.equal(await page.locator('.skill-group-set').count(),1);
 assert.equal(await page.locator('#skills-toggle').isVisible(),false);
 const summary=page.locator('#wadah-experience summary');
 await summary.focus();
 await page.keyboard.press('Enter');
 assert.equal(await summary.evaluate(n=>n.parentNode.open),true);
 const search=page.locator('#project-search');
 await search.fill('KICAD');
 await page.waitForFunction(()=>document.querySelectorAll('.kartu-proyek').length===1);
 assert.equal(await page.locator('.tombol-buka').getAttribute('href'),'detail.html?pid=alpha');
 assert.equal(await page.locator('.project-status').textContent(),'Prototype');
 await search.fill('missing');
 assert.match(await page.locator('#wadah-proyek').textContent(),/Tidak ada/);
 await page.locator('#project-reset').click();
 await page.locator('#project-category').selectOption('Software');
 assert.equal(await page.locator('.kartu-proyek h3').textContent(),'Beta');
 await page.locator('#project-reset').click();
 await page.locator('#project-sort').selectOption('date');
 assert.equal(await page.locator('.kartu-proyek h3').first().textContent(),'Beta');
 if(process.env.PROJECT_SHOTS) {
 await page.setViewportSize({width:1440,height:900});
 await page.locator('#proyek').screenshot({path:process.env.PROJECT_SHOTS+'/projects-fixture.png'});
 }
 if(process.env.SHOTS){
 await page.setViewportSize({width:1440,height:900});
 await page.locator('#wadah-experience').locator('..').screenshot({path:process.env.SHOTS+'/experience-fixture.png'});
 skills=4;
 await page.goto(process.env.PORTFOLIO_TEST_URL || 'http://localhost:8123/');
 await page.waitForSelector('.skill-card');
 await page.locator('#keahlian').screenshot({path:process.env.SHOTS+'/skills-fixture.png'});
 }
 console.log('Experience keyboard and marquee geometry passed at six viewports');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
