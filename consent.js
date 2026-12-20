window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});
(function(){var k='kroko-consent';function apply(v){gtag('consent','update',{ad_storage:v,ad_user_data:v,ad_personalization:v,analytics_storage:'denied'})}
var saved=localStorage.getItem(k);if(saved){apply(saved==='yes'?'granted':'denied');return}
var d=document.createElement('div');d.id='cookiebanner';d.innerHTML='<p><b>Cookies</b><br>Wij gebruiken cookies voor advertenties. Kies zelf: toestaan of weigeren. <a href="privacy.html">Privacy</a></p><button id="ck-yes">Toestaan</button> <button id="ck-no">Weigeren</button>';
d.style.cssText='position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;background:#111;color:#fff;padding:16px;border-radius:16px;font-family:Arial;text-align:center;box-shadow:0 4px 24px #0008';
document.addEventListener('DOMContentLoaded',function(){document.body.appendChild(d);
document.getElementById('ck-yes').onclick=function(){localStorage.setItem(k,'yes');apply('granted');d.remove()};
document.getElementById('ck-no').onclick=function(){localStorage.setItem(k,'no');apply('denied');d.remove()};});})();
