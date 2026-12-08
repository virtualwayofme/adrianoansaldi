/* Tema — entrata dei contenuti su tutte le pagine. Caricato nell'<head> da inc/assets.php.
   Home e landing: titoli parola per parola e blocchi .aadc-* / .aalp-* (secondo script). Altre pagine: classe aa-r nascosta,
   aa-in quando entra nello schermo, ritardo a scalare di 90ms (init). */
(function () {
	if (!('IntersectionObserver' in window)) return;
	document.documentElement.classList.add('aa-js');

	var SEL = [
		'main .aa-crumbs', 'main .aa-kicker', 'main .wp-block-post-title', 'main .aa-post-meta',
		'main .wp-block-post-featured-image', 'main .wp-block-post-content > *',
		'main .aa-box', 'main .aa-postnav',
		'main .wp-block-query-title', 'main .wp-block-post-template > li',
		'main .wp-block-query-pagination', 'main .wp-block-search',
		'main h1', 'main h2', 'main > .wp-block-group > p', 'main .wp-block-buttons'
	].join(',');

	function init() {
		if (document.body.classList.contains('home') || document.body.classList.contains('page-template-landing')) return; /* home e landing: gestite dallo script qui sotto */
		var list = Array.prototype.slice.call(document.querySelectorAll(SEL));
		list = list.filter(function (el) {
			if (el.classList.contains('aa-r')) return false;
			for (var p = el.parentElement; p; p = p.parentElement) {
				if (list.indexOf(p) > -1) return false;
			}
			return true;
		});
		list.forEach(function (el) { el.classList.add('aa-r'); });

		var io = new IntersectionObserver(function (entries) {
			var i = 0;
			entries.forEach(function (e) {
				if (!e.isIntersecting) return;
				e.target.style.setProperty('--d', Math.min(i, 3) * 90 + 'ms');
				e.target.classList.add('aa-in');
				io.unobserve(e.target);
				i++;
			});
		}, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
		list.forEach(function (el) { io.observe(el); });
	}

	if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
	else init();
})();

/* Home e landing (template "Landing"): titoli parola per parola e blocchi .aadc-* / .aalp-*. */
(function(){var d=document,h=d.documentElement;if(!('IntersectionObserver' in window))return;if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;var sel='.aadc-label,.aadc-svc-sub,.aadc-hero-sub,.aadc-cta,.aadc-svc,.aadc-step,.aadc-tl-card,.aadc-skl-card,.aadc-cl,.aadc-cnote,.aadc-rev,.aadc-polaroid,.aadc-work-grid>*,.aadc-chips,.aadc-edu-line,.aadc-sub,.aadc-head-p,.aadc-tgroup,.aadc-tnote,.aadc-slider .aa-card,.aadc-sl-nav,.aadc-form .aadc-f,.aadc-f-gdpr,.aadc-f-wa,.aadc-agency,.aalp-avatar,.aalp-lead,.aalp-card,.aalp-steps>li,.aalp-faq-list>.wp-block-details,.aalp-formcard';function split(el){var n=0;(function walk(node){Array.prototype.slice.call(node.childNodes).forEach(function(c){if(c.nodeType===3){var f=d.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(function(p){if(p==='')return;if(/^\s+$/.test(p)){f.appendChild(d.createTextNode(p));}else{var s=d.createElement('span');s.className='aa-w';s.style.setProperty('--i',n++);s.textContent=p;f.appendChild(s);}});node.replaceChild(f,c);}else{if(c.nodeType===1)walk(c);}});})(el);el.classList.add('aa-split');}function init(){h.classList.add('aa-js');var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var t=e.target;io.unobserve(t);t.classList.add('aa-in');if(t.classList.contains('aa-r')){setTimeout(function(){t.classList.remove('aa-r','aa-in');t.style.removeProperty('--d');},1500);}});},{threshold:0.12,rootMargin:'0px 0px -6% 0px'});d.querySelectorAll('.aadc-h1,.aadc-h2,.aadc-cnote-h,.aadc-card-h').forEach(function(x){split(x);io.observe(x);});d.querySelectorAll(sel).forEach(function(x){var p=x.parentNode;p.__aa=(p.__aa||0)+1;x.style.setProperty('--d',(Math.min(p.__aa-1,5)*90)+'ms');x.classList.add('aa-r');io.observe(x);});}if(d.readyState==='loading'){d.addEventListener('DOMContentLoaded',init);}else{init();}})();
