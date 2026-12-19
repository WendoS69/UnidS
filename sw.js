self.addEventListener('install',e=>self.skipWaiting());self.addEventListener('activate',e=>self.clients.claim());self.addEventListener('fetch',e=>{});
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(_){d={title:'UNIDS Club',body:e.data?e.data.text():''}}
  e.waitUntil(self.registration.showNotification(d.title||'UNIDS Club',{body:d.body||'',icon:'icon-192.png',badge:'icon-192.png',data:{url:d.url||self.registration.scope}}));});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=(e.notification.data||{}).url||self.registration.scope;
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if(c.url.startsWith(self.registration.scope)&&'focus' in c)return c.focus()}return clients.openWindow(u)}));});