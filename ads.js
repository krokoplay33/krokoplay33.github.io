(function(){var c=window.KROKO_ADS;if(!c||!c.enabled||!c.publisherId)return;
if(!document.querySelector('script[src*="adsbygoogle.js"]')){var s=document.createElement('script');s.async=true;s.crossOrigin='anonymous';s.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+c.publisherId;document.head.appendChild(s)}
document.querySelectorAll('.ad-slot').forEach(function(el){var unit=c.units[el.dataset.ad];if(!unit)return;
el.innerHTML='<div class="ad-label">Advertentie</div><ins class="adsbygoogle" style="display:block" data-ad-client="'+c.publisherId+'" data-ad-slot="'+unit+'" data-ad-format="auto" data-full-width-responsive="true"></ins>';
el.style.display='block';(window.adsbygoogle=window.adsbygoogle||[]).push({});});})();
