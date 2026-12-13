import {test,expect} from '@playwright/test';
test('course PDF renders multiple actual pages, scrolls, expands and downloads',async({page,context},info)=>{
 await context.route('https://drive.google.com/file/d/1Ppr3b8VcOZ3rxK9TD4CVFVRZgXg_EXW3/preview',r=>r.fulfill({contentType:'text/html',body:'<!doctype html><html><body>External player fixture</body></html>'}));
 const requests=[];page.on('request',r=>{if(r.url().includes('/works/'))requests.push(r.url())});await page.goto('./');expect(requests).toHaveLength(0);
 await page.goto('./#/disciplina-te279/trabalhos');await expect(page.locator('.course-work-list article')).toHaveCount(8);
 const card=page.locator('[data-work-id="pcm-saw-swarm"]');const scroll=card.locator('.pdf-preview-scroll');await scroll.scrollIntoViewIfNeeded();await expect.poll(()=>scroll.locator('canvas[data-rendered=true]').count()).toBeGreaterThan(0);
 await scroll.evaluate(el=>el.scrollTop=el.scrollHeight);await expect.poll(()=>scroll.evaluate(el=>el.scrollTop)).toBeGreaterThan(0);await expect(page.locator('.course-pdf-modal')).toHaveCount(0);
 await card.getByRole('button',{name:'Expandir PDF'}).click();const modal=page.locator('.course-pdf-modal');await expect(modal).toBeVisible();await expect.poll(()=>modal.locator('canvas[data-rendered=true]').count()).toBeGreaterThan(0);
 await expect(modal.getByLabel('Página atual e total')).toHaveText('1 / 6');await modal.getByRole('button',{name:'Próxima página'}).click();await expect.poll(()=>modal.getByLabel('Página atual e total').textContent()).toContain('2 / 6');
 await modal.getByRole('button',{name:'Aumentar zoom do PDF'}).click();await expect(modal.getByLabel('Escala de zoom')).toHaveText('110%');await modal.getByRole('button',{name:'Página inteira'}).click();await expect(modal.getByLabel('Escala de zoom')).toHaveText('100%');
 await expect(modal.getByRole('link',{name:'Baixar PDF original'})).toHaveAttribute('href',/PcmSawSwarm\.pdf$/);const response=await page.request.get(await modal.getByRole('link',{name:'Baixar PDF original'}).getAttribute('href'));expect(response.ok()).toBeTruthy();expect((await response.body()).length).toBe(1161049);
 await page.screenshot({path:info.outputPath('expanded-pdf.png')});await page.keyboard.press('Escape');await expect(modal).toHaveCount(0);await expect(card.getByRole('button',{name:'Expandir PDF'})).toBeFocused();
 for(const id of ['rpd-air-encounters','comparative-review','flight-814']){const el=page.locator('[data-work-id="'+id+'"] .pdf-preview-scroll');await el.scrollIntoViewIfNeeded();await expect.poll(()=>el.locator('canvas[data-rendered=true]').count()).toBeGreaterThan(0)}
 await expect(page.locator('[data-work-id="costa-concordia"],[data-work-id="theses-comparison"]')).toHaveCount(0);
 const numbers=await page.locator('.work-info .eyebrow').allTextContents();expect(numbers.map(n=>n.slice(0,2))).toEqual(['01','02','03','04','05','06','07','08']);
 await expect(page.locator('.course-video-stage iframe')).toHaveAttribute('src','https://drive.google.com/file/d/1Ppr3b8VcOZ3rxK9TD4CVFVRZgXg_EXW3/preview');await expect(page.getByRole('button',{name:'Carregar videocast'})).toHaveCount(0);
 const proposal=page.locator('[data-work-id="research-proposal"]');await proposal.scrollIntoViewIfNeeded();await expect.poll(()=>proposal.locator('img').evaluate(el=>el.complete&&el.naturalWidth>0)).toBeTruthy();await expect(proposal.getByRole('link',{name:'Supplementary Information'})).toHaveCount(0);
 const final=page.locator('[data-work-id="final-paper"]');await expect(final.locator('svg.course-research-diagram')).toBeVisible();await expect(final.getByText('Manuscrito inédito — publicação restrita')).toBeVisible();await expect(final.getByRole('link',{name:'Supplementary Information'})).toHaveAttribute('href',/informacoes-suplementares/);
 await expect(final.locator('iframe,a[download]')).toHaveCount(0);
 await page.screenshot({path:info.outputPath('course-work-pt.png'),fullPage:true});
 await page.getByRole('button',{name:'Idioma'}).click();await page.getByRole('button',{name:'EN-US'}).click();await expect(page.getByRole('heading',{name:'Course work',exact:true})).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1)).toBeTruthy();await page.screenshot({path:info.outputPath('course-work-en.png'),fullPage:true});
});
