var form=document.getElementById('form');
var subtotalEl=document.getElementById('subtotal');
var tipEl=document.getElementById('tip');
var card=document.getElementById('card');
var sOut=document.getElementById('sOut');
var tOut=document.getElementById('tOut');
var totalOut=document.getElementById('totalOut');
function money(n){return '$'+Number(n).toFixed(2);}
form.addEventListener('submit',function(e){
  e.preventDefault();
  var s=parseFloat(subtotalEl.value);
  var p=parseFloat(tipEl.value);
  if(isNaN(s)||s<0){alert('Enter valid subtotal');return;}
  if(isNaN(p)||p<0){alert('Enter valid tip %');return;}
  var tip=s*(p/100);
  var total=s+tip;
  sOut.textContent=money(s);
  tOut.textContent=money(tip);
  totalOut.textContent=money(total);
  card.hidden=false;
});
