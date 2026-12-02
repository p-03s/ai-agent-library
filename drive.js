(() => {
 const $=s=>document.querySelector(s);let token=null,tokenClient=null;
 const scope="https://www.googleapis.com/auth/drive.file",fileName="ai-agent-library-backup.json";
 const status=t=>$("#drive-status").textContent=t;
 const clientId=()=>$("#drive-client-id").value.trim();
 const enable=ok=>{$("#drive-backup").disabled=!ok;$("#drive-restore").disabled=!ok};
 const waitForGoogle=()=>new Promise((resolve,reject)=>{let n=0;const tick=()=>{if(window.google?.accounts?.oauth2)return resolve();if(++n>40)return reject(Error("تعذر تحميل مكتبة Google Identity Services"));setTimeout(tick,250)};tick()});
 async function connect(){
  if(!clientId()){status("أدخل OAuth Client ID من نوع Web application.");return}
  try{await waitForGoogle();tokenClient=google.accounts.oauth2.initTokenClient({client_id:clientId(),scope,callback:response=>{if(response.error){status("فشل التفويض: "+response.error);return}token=response.access_token;enable(true);status("تم ربط Google Drive لهذه الجلسة. لم يتم رفع أو تنزيل أي ملف بعد.")}});tokenClient.requestAccessToken({prompt:"consent"})}catch(e){status(e.message)}
 }
 async function driveFetch(url,options={}){const r=await fetch(url,{...options,headers:{Authorization:"Bearer "+token,...(options.headers||{})}});if(!r.ok)throw Error("Google Drive API: "+r.status+" "+(await r.text()).slice(0,240));return r}
 async function findBackup(){const q=encodeURIComponent("name = '"+fileName+"' and trashed = false");const r=await driveFetch("https://www.googleapis.com/drive/v3/files?q="+q+"&fields=files(id,name,modifiedTime)&pageSize=10");const j=await r.json();return j.files?.[0]||null}
 async function upload(){
  try{
   if(!Array.isArray(all)||!all.length)throw Error("لم يكتمل تحميل الفهرس بعد.");
   status("جارٍ تجهيز نسخة احتياطية…");
   const body=JSON.stringify({schemaVersion:1,fileName,exportedAt:new Date().toISOString(),upstreamRepository:"https://github.com/michielhdoteth/awesome-ai-agent-tools",upstreamCommit:"286d6120e540405d0c71b233453b7cd91319ea8c",items:all},null,2);
   const existing=await findBackup(),boundary="agentlib_"+crypto.randomUUID();
   const metadata=JSON.stringify({name:fileName,mimeType:"application/json",description:"AI Agent Library catalogue backup"});
   const multipart="--"+boundary+"\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n"+metadata+"\r\n--"+boundary+"\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n"+body+"\r\n--"+boundary+"--";
   const url=existing?"https://www.googleapis.com/upload/drive/v3/files/"+existing.id+"?uploadType=multipart":"https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart";
   const r=await driveFetch(url,{method:existing?"PATCH":"POST",headers:{"Content-Type":"multipart/related; boundary="+boundary},body:multipart});
   const result=await r.json();status("اكتمل النسخ الاحتياطي إلى Google Drive: "+result.name);
  }catch(e){status("تعذر النسخ الاحتياطي: "+e.message)}
 }
 async function restore(){
  try{status("جارٍ البحث عن النسخة الاحتياطية…");const file=await findBackup();if(!file)throw Error("لم يتم العثور على ملف النسخة الاحتياطية.");
   const r=await driveFetch("https://www.googleapis.com/drive/v3/files/"+file.id+"?alt=media");const data=await r.json();
   if(data.schemaVersion!==1||!Array.isArray(data.items))throw Error("صيغة النسخة الاحتياطية غير معروفة.");
   if(!confirm("سيتم استبدال قائمة العناصر الحالية بـ "+data.items.length+" عنصرًا من نسخة Drive. هل تتابع؟")){status("تم إلغاء الاستعادة.");return}
   all=data.items;$("#total-count").textContent=all.length.toLocaleString("en-US");renderStats();renderCategories();render();status("تمت استعادة "+all.length+" عنصرًا من Google Drive.");
  }catch(e){status("تعذرت الاستعادة: "+e.message)}
 }
 $("#drive-client-id").value=localStorage.getItem("agentLibraryGoogleClientId")||"";
 $("#drive-client-id").addEventListener("change",()=>localStorage.setItem("agentLibraryGoogleClientId",clientId()));
 $("#drive-connect").addEventListener("click",connect);$("#drive-backup").addEventListener("click",upload);$("#drive-restore").addEventListener("click",restore);
})();