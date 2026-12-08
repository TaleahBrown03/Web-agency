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
if (!home.includes('walkthrough.gif')) throw new Error('Missing SupplyChainIQ walkthrough');
if (!home.includes('.webp')) throw new Error('Missing optimized WebP assets');
if (/<img[^>]+src="https:\/\/images\.unsplash\.com/.test(home)) throw new Error('Unoptimized stock photo in homepage HTML');
if (!home.includes('srcset=')) throw new Error('Missing responsive image variants');
for (const slug of ['website-development','ai-automation','data-analytics','supply-chain-operations','software-engineering','technology-advisory']) {
 const html = await readFile(join('dist','capabilities',slug,'index.html'),'utf8');
 if (!html.includes('What to expect') || !html.includes('schema.org')) throw new Error('Missing service detail or structured data: '+slug);
}
console.log('Verified responsive stock imagery, client link and service detail pages.');

const clientAsset = ['/images/projects/fingerprinting-live-website-preview.png','/images/projects/middletown-mobile-fingerprinting-homepage.png','/middletown-mobile-fingerprinting-homepage.png','/Screenshot (95).png'];
const existingAssets = [];
for (const asset of clientAsset) { try { const bytes = await readFile(join('dist',asset.slice(1))); if (bytes.length > 32 && bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))) existingAssets.push(asset); } catch {} }
for (const route of ['index.html','solutions/index.html','portfolio/index.html']) {
 const html = await readFile(join('dist',route),'utf8');
 if (!html.includes('https://www.middletownnymobilefingerprinting.com/')) throw new Error('Missing client website link: '+route);
 if (existingAssets.length && !existingAssets.some(asset=>html.includes(encodeURI(asset)))) throw new Error('Client screenshot not rendered: '+route);
}
const ecommerce=await readFile('dist/services/ecommerce/index.html','utf8');
if(!ecommerce.includes('$2,000') || ecommerce.includes('E-commerce builds start at $1,500')) throw new Error('E-commerce starting price inconsistent');
console.log(existingAssets.length?'Verified client screenshot on all three pages.':'Client screenshot not committed yet; clickable fallback retained.');
