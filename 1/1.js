var form=document.getElementById('form');
var text=document.getElementById('text');
var out=document.getElementById('out');
function reverseString(s){return s.split('').reverse().join('');}
form.addEventListener('submit',function(e){
  e.preventDefault();
  out.textContent=reverseString(text.value);
});
