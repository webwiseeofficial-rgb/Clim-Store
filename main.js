document.getElementById('mb').onclick=function(){var n=document.querySelector('nav');var o=n.classList.toggle('o');this.setAttribute('aria-expanded',o)};
var f=document.getElementById('devis');
if(f)f.onsubmit=function(e){e.preventDefault();var d=new FormData(f);
var m='Bonjour Clim Store,%0ANom : '+encodeURIComponent(d.get('nom'))+'%0ATéléphone : '+encodeURIComponent(d.get('tel'))+'%0ABesoin : '+encodeURIComponent(d.get('type'))+'%0A'+encodeURIComponent(d.get('msg'));
window.open('https://wa.me/213555812976?text='+m,'_blank')};
