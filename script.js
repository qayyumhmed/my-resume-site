(function(){
var r=document.documentElement;
try{var saved=localStorage.getItem('theme');if(saved)r.setAttribute('data-theme',saved);}catch(e){}
document.getElementById('th').addEventListener('click',function(){
  var d=r.getAttribute('data-theme')?r.getAttribute('data-theme')==='dark':matchMedia('(prefers-color-scheme: dark)').matches;
  var n=d?'light':'dark';
  r.setAttribute('data-theme',n);
  try{localStorage.setItem('theme',n);}catch(e){}
});
})();
