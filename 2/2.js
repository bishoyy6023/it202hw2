var form=document.getElementById('form');
var nums=document.getElementById('nums');
var out=document.getElementById('out');
function clean(s){return (s||'').replace(/[\s,]/g,'');}
function isDigits(s){return /^[0-9]+$/.test(s);}
form.addEventListener('submit',function(e){
  e.preventDefault();
  var v=clean(nums.value);
  if(!isDigits(v)){out.textContent='Enter numbers only';return;}
  var r=v.split('').reverse().join('');
  out.textContent=(v===r)?'It is a Palindrome':'it is not a palindrome';
});
