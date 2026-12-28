import test from 'node:test';
import assert from 'node:assert/strict';
import { applySeoRemediation, seoData } from '../scripts/seo-remediation.mjs';
import { structuredDataJson } from '../src/site/structured-data.mjs';
const origin='https://orsenlabs.com';
test('SEO migration retains existing entries and does not duplicate content',()=>{
 const original={version:1,entries:[{id:'existing',kind:'page',slug:'existing',title:'Existing content'}],pages:{'/':{nodes:{header:{text:'Preserved'}},orders:{},blocks:[]}},links:[]};
 const result=applySeoRemediation(original);
 assert.equal(result.entries.length,15);
 assert.deepEqual(result.entries[0],original.entries[0]);
 assert.deepEqual(result.pages['/'].nodes,original.pages['/'].nodes);
 assert.deepEqual(applySeoRemediation(result),result);
 assert.equal(seoData.services.length,7);
 assert.equal(seoData.articles.length,7);
});
test('new services have Service and BreadcrumbList without duplicate Organization',()=>{
 for(const s of seoData.services){const graph=JSON.parse(structuredDataJson({id:'cms',path:'/'+s.slug,title:s.seo,description:s.summary},origin))['@graph'];assert.equal(graph.filter(x=>x['@type']==='Organization').length,1);assert(graph.some(x=>x['@type']==='Service'));assert(graph.some(x=>x['@type']==='BreadcrumbList'));}
});
test('articles receive Article, home retains WebSite',()=>{
 const graph=JSON.parse(structuredDataJson({id:'cms',path:'/blog/example',title:'Example | Orsen Labs',description:'Example',entry:{kind:'blog',title:'Example'}},origin))['@graph'];assert(graph.some(x=>x['@type']==='Article'));
 assert(JSON.parse(structuredDataJson({id:'home',path:'/'},origin))['@graph'].some(x=>x['@type']==='WebSite'));
});
