document.getElementById('btn-login').addEventListener('click',function(){
    const numberInput=document.getElementById('input-number');
    const contactNumber=numberInput.value;

    const pinInput=document.getElementById('input-pin');
    const pin=pinInput.value;
    
    if(contactNumber=='01234567890' && pin=='1234'){
        alert('login success');
        //window.location.replace("/home.html");
        window.location.assign("/home.html");
    }
    else{
        alert('login failed');
        return;
    }
});