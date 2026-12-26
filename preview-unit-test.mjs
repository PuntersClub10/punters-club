import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFile} from 'node:fs/promises';
const source=await readFile(new URL('./lounge-preview.js',import.meta.url),'utf8');
const {previewPath,makePhotoPreview,createPreviewSession,PREVIEW_MAX_BYTES}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
const sample=new Blob([new Uint8Array(2048)],{type:'image/jpeg'});
test('legacy photos, PDFs, and versioned photos',()=>{
 assert.equal(previewPath('old.jpg'),null);
 assert.equal(previewPath('old.pdf'),null);
 assert.equal(previewPath('member/new-pv1.png'),'member/new-pv1.png.preview.jpg');
});
test('same path uses one request, failures remembered, hard budget',async()=>{
 const calls=[];
 const session=createPreviewSession(async path=>{calls.push(path);if(path==='bad')throw Error('offline');return sample},2);
 const [a,b]=await Promise.all([session.get('one'),session.get('one')]);
 assert.ok(a);assert.equal(a,b);assert.equal(await session.get('bad'),null);assert.equal(await session.get('bad'),null);assert.equal(await session.get('three'),null);assert.deepEqual(calls,['one','bad']);
 session.clear();
});
test('oversized or invalid MIME preview is rejected',async()=>{
 for(const blob of [new Blob([new Uint8Array(PREVIEW_MAX_BYTES+1)],{type:'image/jpeg'}),new Blob(['x'],{type:'text/html'})]){
  const session=createPreviewSession(async()=>blob);
  assert.equal(await session.get('bad'),null);session.clear();
 }
});
test('signout during pending request prevents URL creation',async()=>{
 let resolve;const session=createPreviewSession(()=>new Promise(r=>{resolve=r}));
 const req=session.get('pending');await Promise.resolve();session.clear();resolve(sample);assert.equal(await req,null);
});
test('canvas compressor attempts lower size and quality and stops at 25 KiB',async()=>{
 const dimensions=[];let attempts=0;
 globalThis.Image=class {naturalWidth=1170;naturalHeight=2532;set src(v){queueMicrotask(()=>this.onload())}};
 globalThis.document={createElement:()=>({width:0,height:0,getContext:()=>({fillRect(){},drawImage(){}}),toBlob(callback,type,quality){dimensions.push([this.width,this.height,quality]);attempts++;callback(new Blob([new Uint8Array(attempts===5?24000:30000)],{type}))}})};
 const result=await makePhotoPreview(new Blob(['fake'],{type:'image/png'}));
 assert.equal(result.size,24000);assert.equal(dimensions[0][1],480);assert.equal(dimensions[4][1],400);
 assert.equal(await makePhotoPreview(new Blob(['fake'],{type:'application/pdf'})),null);
});
test('no preview when even smallest encoding exceeds the cap',async()=>{
 globalThis.document={createElement:()=>({getContext:()=>({fillRect(){},drawImage(){}}),toBlob(callback,type){callback(new Blob([new Uint8Array(30000)],{type}))}})};
 assert.equal(await makePhotoPreview(new Blob(['fake'],{type:'image/png'})),null);
});
