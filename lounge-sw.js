const CACHE_VERSION="club-lounge-push-v1";
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",event=>event.waitUntil(self.clients.claim()));
self.addEventListener("push",event=>{
 let data={};try{data=event.data?.json()||{}}catch{data={body:event.data?.text()||"New club message"}}
 const title=String(data.title||"The Club Lounge").slice(0,120);
 const options={body:String(data.body||"A new message from the boys.").slice(0,180),icon:"/lounge-icon.svg",badge:"/lounge-icon.svg",tag:"club-lounge-post",renotify:true,data:{url:"/lounge.html"}};
 event.waitUntil(self.registration.showNotification(title,options));
});
self.addEventListener("notificationclick",event=>{
 event.notification.close();
 const url=new URL("/lounge.html",self.location.origin).href;
 event.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(async clients=>{
  for(const client of clients){if(client.url.startsWith(self.location.origin)&&client.url.includes("lounge.html")){await client.focus();return}}
  await self.clients.openWindow(url);
 }));
});