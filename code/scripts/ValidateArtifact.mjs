import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';

const forbidden=/docs\.google\.com\/spreadsheets|drive\.google\.com\/drive\/folders|@ga\.ita\.br|@gmail\.com|chat\.whatsapp\.com|-----BEGIN (?:RSA |EC )?PRIVATE KEY-----|service_role|SUPABASE_SERVICE_ROLE/i;
// Explicitly approved for display on the public NDM Lab director cards.
const approvedPublicContacts=['leo.c.rossato@gmail.com','ro.viegas01@gmail.com'];

// Course-only exceptions: exact approved teaching originals, never a directory-wide PDF exemption.
const approvedCoursePdfs=new Map([
 ['dist/assets/course-te279/works/pcm-saw-swarm/PcmSawSwarm.pdf','1e8c28ac12b8fa9d6cc090950e80ab77d622a43aff9e3941dd87d69b1a46c80d'],
 ['dist/assets/course-te279/works/rpd-air-encounters/RpdAirEncounters.pdf','d7f6985d427e62b737419b18c640ac12c649cebf499a3ec340c289a75df32cd6'],
 ['dist/assets/course-te279/works/comparative-review/ComparativeReview.pdf','67b482fc6cc5e28c8560cbb8ba2e1bb50d48fdc2eb985429b65112e02c1068cf'],
 ['dist/assets/course-te279/works/flight-814/Flight814V14.pdf','086abd7d5a41e62cdaed7cb5098bdf19b984914d1fcbf73996451036a8f22438'],
]);
const verifiedCoursePdfs=new Set();
function scan(dir){
 for(const entry of fs.readdirSync(dir,{withFileTypes:true})){
  const filePath=path.join(dir,entry.name);
  if(entry.isDirectory()){
   scan(filePath);
   continue;
  }
  if(/\.pdf$/i.test(entry.name)){
   const normalized=filePath.split(path.sep).join('/');
   const approved=approvedCoursePdfs.get(normalized);
   assert.ok(approved,'Unexpected restricted PDF: '+normalized);
   assert.equal(createHash('sha256').update(fs.readFileSync(filePath)).digest('hex'),approved,'Unapproved PDF version: '+normalized);
   verifiedCoursePdfs.add(normalized);
   continue;
  }
  assert.ok(!/\.(?:pptx?|xlsx?|docx?|mp4|r)$/i.test(entry.name),'Unexpected restricted file type: '+filePath);
  if(/\.(?:html|js|css|json|xml|svg|txt)$/i.test(entry.name)){
   const content=approvedPublicContacts.reduce((text,email)=>text.replaceAll(email,'APPROVED_PUBLIC_CONTACT'),fs.readFileSync(filePath,'utf8'));
   assert.ok(!forbidden.test(content),'Restricted pattern in '+filePath);
  }
 }
}
scan('dist');
assert.equal(verifiedCoursePdfs.size,approvedCoursePdfs.size,'All approved course PDF originals must be present');
console.log('Static artifact inspected');
