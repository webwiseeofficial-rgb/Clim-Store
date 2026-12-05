var b=document.getElementById('mb');b.onclick=function(){var o=document.querySelector('nav').classList.toggle('on');b.setAttribute('aria-expanded',o)};
var f=document.getElementById('devis');
if(f)f.onsubmit=function(e){e.preventDefault();var d=new FormData(f),E=encodeURIComponent;
window.open('https://wa.me/213555812976?text='+E('Bonjour Clim Store,\nNom : '+d.get('nom')+'\nTéléphone : '+d.get('tel')+'\nBesoin : '+d.get('type')+'\n'+d.get('msg')),'_blank')};
