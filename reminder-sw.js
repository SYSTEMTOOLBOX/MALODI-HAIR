'use strict';
self.addEventListener('install',event=>{event.waitUntil(self.skipWaiting());});
self.addEventListener('activate',event=>{event.waitUntil(self.clients.claim());});
self.addEventListener('notificationclick',event=>{
 event.notification.close();
 const target=new URL(event.notification.data?.url||'./',self.registration.scope);
 if(target.origin!==self.location.origin||!target.href.startsWith(self.registration.scope))return;
 event.waitUntil((async()=>{
 const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});
 const existing=windows.find(c=>c.url.startsWith(self.registration.scope)&&!new URL(c.url).searchParams.has('demo'));
 if(existing){await existing.navigate(target.href);await existing.focus();return;}
 await self.clients.openWindow(target.href);
 })());
});