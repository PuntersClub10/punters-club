// Tiny, private, immutable previews generated on the sending device.
// A versioned original filename indicates a preview exists. Legacy photos
// deliberately remain tap-to-view, so scrolling history never backfills them.
export const PREVIEW_MAX_BYTES = 25 * 1024;
export const PREVIEW_MAX_REQUESTS = 160;
export function previewPath(path) {
 return /-pv1\.(jpg|png|webp)$/i.test(path) ? path + '.preview.jpg' : null;
}
export async function makePhotoPreview(file) {
 if (!['image/jpeg','image/png','image/webp'].includes(file.type)) return null;
 const url = URL.createObjectURL(file);
 try {
  const img = new Image();
  await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=reject;img.src=url});
  if (!img.naturalWidth || !img.naturalHeight) return null;
  const canvas=document.createElement('canvas');
  const ctx=canvas.getContext('2d',{alpha:false});
  if(!ctx)return null;
  for(const max of [480,400,320,240]) {
   const scale=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight));
   canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));
   canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));
   ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);
   ctx.drawImage(img,0,0,canvas.width,canvas.height);
   for(const quality of [.82,.65,.48,.32]) {
    const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',quality));
    if(blob?.type==='image/jpeg' && blob.size>0 && blob.size<=PREVIEW_MAX_BYTES)return blob;
   }
  }
  return null;
 } catch {return null}
 finally {URL.revokeObjectURL(url)}
}
// At most 160 unique requests per page/session; failures are remembered too.
// Concurrent views and feed refreshes share the same pending request and URL.
export function createPreviewSession(download, limit=PREVIEW_MAX_REQUESTS) {
 let epoch=0;
 const pending=new Map(), urls=new Set();
 return {
  get(path) {
   if (pending.has(path)) return pending.get(path);
   if (pending.size>=limit) return Promise.resolve(null);
   const generation=epoch;
   const request=Promise.resolve().then(()=>download(path)).then(blob=>{
    if(generation!==epoch||!blob||blob.type!=='image/jpeg'||blob.size>PREVIEW_MAX_BYTES)return null;
    const url=URL.createObjectURL(blob);urls.add(url);return url;
   }).catch(()=>null);
   pending.set(path,request);return request;
  },
  clear() {
   epoch++;pending.clear();for(const url of urls)URL.revokeObjectURL(url);urls.clear();
  }
 };
}
