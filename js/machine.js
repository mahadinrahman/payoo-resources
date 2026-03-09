function onlyShow(id){
   const addmoney=document.getElementById('add-money');
   const cashout=document.getElementById('payment');
   const history=document.getElementById('history');

   addmoney.classList.add('hidden');
   cashout.classList.add('hidden');
   history.classList.add('hidden');
   

   const selected=document.getElementById(id);
   selected.classList.remove('hidden');
}