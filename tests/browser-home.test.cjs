const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BIN || '/usr/bin/chromium',args:['--no-sandbox']});
 try {
 const page=await browser.newPage();
 let skills=1;
 const consoleErrors = [];
 page.on('pageerror', error => consoleErrors.push(error.message));
 await page.route('https://api.github.com/**',r=>r.fulfill({status:403,headers:{'access-control-allow-origin':'*'},body:'{}'}));
 await page.route('https://docs.google.com/**',r=>{
 const id=new URL(r.request().url()).searchParams.get('gid');
 const csv=id==='1750646490' ? 'Kategori,Nama,Level,Ikon\n'+Array.from({length:skills},(_,i)=>`Embedded,Skill ${i+1},88,fa-solid fa-code\n`).join('') : id==='749679957' ? 'Posisi,Instansi,Tahun,Deskripsi\nContoh fixture,Instansi fixture,2025,Deskripsi fixture\n' : id==='1569371373' ? 'title,issuer,logo,Certificate Image,Credential URL\nFixture course,Fixture issuer,,https://example.com/cert.svg,https://example.com/verify\n' : id==='0' ? 'title,summary,description,images,github,date,tags,youtube,journal,Project ID,Cover Image,Category,Technologies,Status,English Title,English Description\nAlpha,Example,Description,https://example.com/cert.svg,,,Tag,,,alpha,https://example.com/broken.svg,Electronics,KiCad,Prototype,English Alpha,English Detail\nBeta,Example,Detail,,,2025-02,Tag,,,beta,,Software,Node,Unknown,,\n' : 'header\n';
 return r.fulfill({body:csv,headers:{'access-control-allow-origin':'*'}});
 });
 await page.route('https://example.com/broken.svg',r=>r.fulfill({status:404}));
 await page.route('https://example.com/cert.svg',r=>r.fulfill({contentType:'image/svg+xml',body:'<svg xmlns="http://www.w3.org/2000/svg" width="200" height="100"><rect width="200" height="100" fill="navy"/></svg>'}));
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
 const cover=page.locator('.project-cover img');
 await cover.scrollIntoViewIfNeeded();
 await page.waitForFunction(()=>document.querySelector('.project-cover img')?.naturalWidth===200);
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
 await page.locator('.credential summary').click();
 const certificate=page.getByRole('button',{name:'Lihat sertifikat'});
 await certificate.click();
 await page.waitForSelector('#lightbox-image');
 assert.equal(await page.locator('#image-lightbox').evaluate(n=>n.open),true);
 await page.keyboard.press('Escape');
 await page.waitForFunction(()=>document.activeElement.textContent==='Lihat sertifikat');
 await page.goto(new URL('about.html', process.env.PORTFOLIO_TEST_URL || 'http://localhost:8123/').href);
 await page.waitForSelector('.project-cover');
 assert.equal(await page.locator('.profile-contact [data-contact="github"]').getAttribute('href'),'https://github.com/ekoeka');
 assert.equal(await page.locator('.profile-contact [data-contact="cv"]').isVisible(),false);
 await page.locator('#language-select').selectOption('en');
 assert.equal(await page.locator('html').getAttribute('lang'),'en');
 assert.equal(await page.locator('.kartu-proyek h3').first().textContent(),'English Alpha');
 const translatedLink=page.locator('.tombol-buka').first();
 assert.equal(await translatedLink.getAttribute('href'),'detail.html?pid=alpha');
 await translatedLink.click();
 await page.waitForSelector('#judul:text("English Alpha")');
 assert.equal(await page.locator('#deskripsi').textContent(),'English Detail');
 if(process.env.FINAL_SHOTS){
 await page.setViewportSize({width:1440,height:900});
 await page.screenshot({path:process.env.FINAL_SHOTS+'/detail-fixture.png',fullPage:true});
 }
 await page.getByRole('link',{name:'Journal',exact:true}).click();
 await page.waitForFunction(()=>document.documentElement.lang==='en');
 assert.equal(await page.locator('html').getAttribute('lang'),'en');
 if(process.env.JOURNAL_FIXTURE){
 await page.locator('#journal-search').fill('FPGA');
 assert.equal(await page.locator('.journal-card:visible').count(),1);
 await page.locator('.journal-card:visible h2 a').click();
 await page.waitForSelector('.journal-entry');
 assert.equal(await page.locator('.journal-entry pre').count(),1);
 assert.equal(await page.locator('.journal-entry nav a').count(),3);
 }else {
 assert.equal(await page.locator('#journal-empty').textContent(),'No articles yet.');
 if(process.env.FINAL_SHOTS) await page.screenshot({path:process.env.FINAL_SHOTS+'/journal.png',fullPage:true});
 }
 await page.getByRole('link',{name:'Home',exact:true}).click();
 await page.locator('#github-activity').scrollIntoViewIfNeeded();
 await page.waitForFunction(()=>document.querySelector('#github-repositories').textContent==='Could not load repositories.');
 assert.equal(await page.locator('#github-activity a').getAttribute('href'),'https://github.com/ekoeka');
 await page.locator('#language-select').selectOption('id');
 await page.getByRole('link',{name:'Tentang',exact:true}).click();
 assert.deepEqual(consoleErrors,[]);
 if(process.env.ABOUT_SHOTS){
 await page.setViewportSize({width:1440,height:900});
 await page.screenshot({path:process.env.ABOUT_SHOTS+'/about-fixture.png',fullPage:true});
 }
 if(process.env.SHOTS){
 await page.setViewportSize({width:1440,height:900});
 await page.goto(process.env.PORTFOLIO_TEST_URL || 'http://localhost:8123/');
 await page.waitForSelector('#wadah-experience summary');
 await page.locator('#wadah-experience summary').click();
 await page.locator('#wadah-experience').locator('..').screenshot({path:process.env.SHOTS+'/experience-fixture.png'});
 skills=4;
 await page.goto(process.env.PORTFOLIO_TEST_URL || 'http://localhost:8123/');
 await page.waitForSelector('.skill-card');
 await page.locator('#keahlian').screenshot({path:process.env.SHOTS+'/skills-fixture.png'});
 }
 console.log('Experience keyboard and marquee geometry passed at six viewports');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
