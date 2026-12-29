import {createRequire} from 'module';
// Thử trang so sánh ở 1280 và 375 px, sáng và tối: lỗi console, tràn ngang, tìm, lọc, đổi style, đổi tốc độ.
//   (cd <thư mục ra> && python3 -m http.server 8141) rồi node scripts/motion-compare/thu.mjs <thư mục ảnh>
const O=process.argv[2]??'.';
const {chromium}=createRequire(import.meta.url)('playwright');const b=await chromium.launch();
await Promise.all([[1280,'light'],[375,'dark'],[1280,'dark'],[375,'light']].map(async([w,t])=>{const p=await b.newPage({viewport:{width:w,height:900}});p.on('console',m=>['error','warning'].includes(m.type())&&console.log(w,t,m.text().slice(0,200)));p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('http://localhost:8141/');await p.evaluate(t=>document.documentElement.dataset.theme=t,t);await p.waitForSelector('body[data-ok]',{timeout:30000});await p.waitForTimeout(450);await p.screenshot({path:`${O}/p${w}${t}.png`});
await p.selectOption('#dm','weather').catch(()=>{});await p.waitForTimeout(1200);await p.click('label:has(input[value="fill-duo"])');await p.click('label:has(input[value="0.25"])');await p.waitForTimeout(900);await p.screenshot({path:`${O}/q${w}${t}.png`});
await p.fill('#tim','heart');await p.selectOption('#dm','');await p.waitForTimeout(1500);
console.log(w,await p.evaluate(()=>[document.documentElement.scrollWidth,document.querySelector('#dem').textContent,document.querySelectorAll('.card').length,document.querySelector('.card h2')?.textContent,[...new Set(document.getAnimations().map(a=>a.playbackRate))].join('/')].join(' | ')));
await p.fill('#tim','');await p.waitForTimeout(500);for(let i=0;i<12;i++){await p.mouse.wheel(0,3000);await p.waitForTimeout(350)}console.log(w,'cuon',await p.evaluate(()=>[document.querySelectorAll('.card').length,document.getAnimations().length].join()));}));await b.close();
