import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const forbidden=/docs\\.google\\.com\\/spreadsheets|drive\\.google\\.com\\/drive\\/folders|@ga\\.ita\\.br|@gmail\\.com|chat\\.whatsapp\\.com|-----BEGIN (?:RSA |EC )?PRIVATE KEY-----|service_role|SUPABASE_SERVICE_ROLE/i;
// Explicitly approved for display on the public NDM Lab director cards.
const approvedPublicContacts=['leo.c.rossato@gmail.com','ro.viegas01@gmail.com'];

function scan(dir){
 for(const entry of fs.readdirSync(dir,{withFileTypes:true})){
  const filePath=path.join(dir,entry.name);
  if(entry.isDirectory()){
   scan(filePath);
   continue;
  }
  assert.ok(!/\\.(?:pdf|pptx?|xlsx?|docx?|mp4|r)$/i.test(entry.name),'Unexpected restricted file type: '+filePath);
  if(/\\.(?:html|js|css|json|xml|svg|txt)$/i.test(entry.name)){
   const content=approvedPublicContacts.reduce((text,email)=>text.replaceAll(email,'APPROVED_PUBLIC_CONTACT'),fs.readFileSync(filePath,'utf8'));
   assert.ok(!forbidden.test(content),'Restricted pattern in '+filePath);
  }
 }
}
scan('dist');
console.log('Static artifact inspected');
