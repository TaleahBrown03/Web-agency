import { readFile, access } from 'node:fs/promises';
import { join } from 'node:path';
const domain = 'https://orangecountywebworks.com';
const sitemap = await readFile('dist/sitemap.xml','utf8');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>new URL(m[1]));
if (urls.length < 40) throw new Error('Sitemap missing expected pages');
for (const url of urls) {
  if(url.origin !== domain) throw new Error('Wrong sitemap origin: '+url.href);
  if(url.pathname.startsWith('/demos/')) throw new Error('Fictional demo indexed in sitemap');
  const path = join('dist',url.pathname.replace(/^\//,''),'index.html');
  const html = await readFile(path,'utf8');
  if(!html.includes('rel="canonical"')) throw new Error('Missing canonical on '+url.pathname);
  if(!html.includes('<title>')) throw new Error('Missing title on '+url.pathname);
}
for (const page of ['cleaning','hvac','tire']) {
  const html = await readFile(join('dist','demos',page,'index.html'),'utf8');
  if(!/name="robots" content="noindex"/.test(html)) throw new Error('Demo needs noindex: '+page);
}
for (const file of ['robots.txt','sitemap.xml','quote/index.html','contact/index.html']) await access(join('dist',file));
console.log('Verified '+urls.length+' sitemap routes, canonical tags, demo noindex and essential pages.');

const home = await readFile('dist/index.html','utf8');
if (!home.includes('middletownnymobilefingerprinting.com')) throw new Error('Missing live client link');
if (!home.includes('Procurement &amp; Materials Intelligence Platform')) throw new Error('Missing procurement solution overview');
if (!home.includes('.webp')) throw new Error('Missing optimized WebP assets');
if (/<img[^>]+src="https:\/\/images\.unsplash\.com/.test(home)) throw new Error('Unoptimized stock photo in homepage HTML');
if (!home.includes('srcset=')) throw new Error('Missing responsive image variants');
for (const slug of ['website-development','ai-automation','data-analytics','supply-chain-operations','software-engineering','technology-advisory']) {
 const html = await readFile(join('dist','capabilities',slug,'index.html'),'utf8');
 if (!html.includes('What to expect') || !html.includes('schema.org')) throw new Error('Missing service detail or structured data: '+slug);
}
console.log('Verified responsive stock imagery, client link and service detail pages.');

const clientAsset = '/images/projects/fingerprinting-client-preview.webp';
const bytes = await readFile(join('dist',clientAsset.slice(1)));
if(bytes.length < 32 || bytes.toString('ascii',0,4) !== 'RIFF' || bytes.toString('ascii',8,12) !== 'WEBP') throw new Error('Invalid client preview image');
for (const route of ['index.html','solutions/index.html','portfolio/index.html']) {
 const html = await readFile(join('dist',route),'utf8');
 if (!html.includes('https://www.middletownnymobilefingerprinting.com/')) throw new Error('Missing client website link: '+route);
 if (!html.includes(clientAsset)) throw new Error('Client screenshot not rendered: '+route);
}
const ecommerce=await readFile('dist/services/ecommerce/index.html','utf8');
if(!ecommerce.includes('$2,000') || ecommerce.includes('E-commerce builds start at $1,500')) throw new Error('E-commerce starting price inconsistent');
console.log('Verified required client screenshot on all three pages.');

// Ensure no public HTML exposes the personal portfolio identity or source URL.
const { readdir } = await import('node:fs/promises');
async function inspectHtml(dir) {
  for (const entry of await readdir(dir, {withFileTypes:true})) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) await inspectHtml(path);
    else if (entry.name.endsWith('.html')) {
      const html = await readFile(path, 'utf8');
      if (/taleahbrown03|supplychainiq/i.test(html)) throw new Error('Personal portfolio reference in public HTML: '+path);
    }
  }
}
await inspectHtml('dist');
for (const route of ['index.html','solutions/index.html']) {
  const html = await readFile(join('dist',route),'utf8');
  for (const label of ['/images/projects/procurement-platform-walkthrough.gif','/contact?service=supply-chain-operations']) {
    if (!html.includes(label)) throw new Error('Missing procurement walkthrough or consultation link: '+route+' '+label);
  }
}
const contactPage = await readFile('dist/contact/index.html','utf8');
if (!contactPage.includes('https://formspree.io/f/xgogwzyg') || !contactPage.includes('https://cal.com/orangewebworks/consultation')) throw new Error('Contact integrations missing');
const walkthroughBytes = await readFile(join('dist','images/projects/procurement-platform-walkthrough.gif'));
if (!['GIF89a','GIF87a'].includes(walkthroughBytes.toString('ascii',0,6))) throw new Error('Invalid local procurement walkthrough');
console.log('Verified local procurement walkthrough, public HTML privacy and existing contact integration URLs.');

for (const route of ['index.html','contact/index.html','privacy/index.html']) {
 const html = await readFile(join('dist',route),'utf8');
 if (!html.includes('mailto:orangewebworks@gmail.com')) throw new Error('Missing business email: '+route);
}
console.log('Verified business email on home, contact and privacy pages.');
