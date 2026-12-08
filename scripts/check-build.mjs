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
