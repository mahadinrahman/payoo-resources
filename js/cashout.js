document.getElementById('btn-cashout').addEventListener('click',function(){
    
   const cashoutNumber= document.getElementById('cashout-number');
   const cashout=cashoutNumber.value ;
   if(cashout.length!=11){
    alert('invalid Agent number');
    return;
   }

   const amountNumber=document.getElementById('input-amount');
   const amount=amountNumber.value;

   const balanceNumber=document.getElementById('balance');
   const balance=balanceNumber.innerText;

   const newBalance=Number(balance)- Number(amount);
   
   if(newBalance< 0){
    alert('invalid amount');
    return ;
   }
   

   const inputPin=document.getElementById('input-pin');
   const pin=inputPin.value;

   if(pin==='1234'){
    alert('cashout successfull');
    console.log('New Balance',newBalance);
    balanceNumber.innerText=newBalance;

    //1:history-container k dhore nia asbo

        const history=document.getElementById('history-container');
        //2:new div creat korbo
        const newHistory=document.createElement('div');

        //3:new div inner html add korbo
        newHistory.innerHTML=`
                 <div class="transaction-card p-5 bg-base-100 ">
                 Cash out success 
            to ${amount}TK
             at ${new Date()}

            </div>
        `;
        //4:history container a new div append korbo
       history.append(newHistory);

   }
   else{
    alert('invalid pin');
    return;
   }

});