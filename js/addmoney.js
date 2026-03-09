document.getElementById('btn-addmoney').addEventListener('click',function(){
    const bankAccount=document.getElementById('addmoney-bank');
    const selectBankAccount=bankAccount.value ;
    if(selectBankAccount=='Select a Bank'){
        alert('Invalid Bank Account');
        return;
    }

    const bankNumber=document.getElementById('addmoney-number');
    const number=bankNumber.value;
    if(number.length!=11){
        alert('Invalid Account Number');
        return;
    }

    const addAmount=document.getElementById('amount-addmoney');
    const amount=addAmount.value;

    const totalBalance=document.getElementById('balance');
    const balance1=totalBalance.innerText;

    const newBalance= Number(balance1)+ Number(amount);
    

    const pinNumber=document.getElementById('addmoney-pin');
    const pin=pinNumber.value;
    if(pin=='1234'){
        alert(`Add money success 
            from ${selectBankAccount}
             at ${new Date()}`);
        console.log('new Balance',newBalance);
        totalBalance.innerText=newBalance;
        

        //1:history-container k dhore nia asbo

        const history=document.getElementById('history-container');
        //2:new div creat korbo
        const newHistory=document.createElement('div');

        //3:new div inner html add korbo
        newHistory.innerHTML=`
                 <div class="transaction-card p-5 bg-base-100 ">
                 Add money success 
            from ${selectBankAccount},acc-no ${number}
             at ${new Date()}

            </div>
        `;
        //4:history container a new div append korbo
       history.append(newHistory);

    }else{
        alert('Invalid Pin');
        return;
    }
})