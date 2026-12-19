import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
const read = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
test('kitchen quotes keep the visitor on the matching local form', () => {
 const layout=read('components/ServicePageLayout.tsx');
 assert.match(layout,/href=\{service.slug === "generalne-prybyrannya-kuhni-cherkasy" \? "#contact-form" : undefined\}/);
 assert.match(layout,/defaultService=\{service.slug === "generalne-prybyrannya-kuhni-cherkasy" \? "Генеральне прибирання кухні" : undefined\}/);
 const form=read('components/ContactForm.tsx');
 assert.match(form,/const cleaningTypes = \[.*"Генеральне прибирання кухні"/);
 assert.match(form,/<select name="type" defaultValue=\{defaultService/);
});
test('kitchen lastmod reflects the December content edit',()=>{
 assert.match(read('app/sitemap.xml/route.ts'),/"generalne-prybyrannya-kuhni-cherkasy": "2026-12-19T00:00:00.000Z"/);
});
test('standalone kitchen and bathroom share the confirmed minimum; fridge is a fixed add-on', () => {
 const site = read('lib/site.ts');
 const prices = read('components/PricesSeoPage.tsx');
 const kitchen = site.slice(site.indexOf('slug: "generalne-prybyrannya-kuhni-cherkasy"')).split('\n  },')[0];
 assert.match(site, /singleRoomCleaningFromPrice = "від 4000 грн"/);
 assert.match(site, /fridgeInteriorCleaningPrice = "900 грн"/);
 assert.match(kitchen, /included: .*миття кухонної техніки всередині без розбирання, крім холодильника/);
 assert.match(kitchen, /excluded: .*миття холодильника всередині — окремо/);
 assert.match(kitchen, /title: "Миття холодильника всередині",\s+price: fridgeInteriorCleaningPrice/);
 assert.match(prices, /"Генеральне прибирання кухні", singleRoomCleaningFromPrice/);
 assert.match(prices, /"Генеральне прибирання санвузла", singleRoomCleaningFromPrice/);
 assert.match(prices, /"Миття холодильника всередині \(окремо\)", fridgeInteriorCleaningPrice/);
 assert.doesNotMatch(prices, /Окремий санвузол або кухня/);
});
