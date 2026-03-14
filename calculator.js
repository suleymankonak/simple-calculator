const buttons = document.querySelectorAll('.number');
const notnumberbutton = document.querySelectorAll('.not-number');
const numberinput = document.querySelector('.number-input');

let valuebtn = '';
let numbers = '';
let a = 0;
let btnacitve=false; 

RunEvent();

function RunEvent() {
    
    buttons.forEach(button => {  
        button.addEventListener('click', buttonClick);
    });

    
    notnumberbutton.forEach(btn => {
        btn.addEventListener('click', operatorClick);
    });
}

function buttonClick(e) {
    let value = e.target.innerText;
    valuebtn += value;
    numberinput.value = numbers + valuebtn; 
}

function operatorClick(e) {
    let notvalue = e.target.innerText;
    let idintag = e.target.id;

    if(numbers=="0") numbers = ''; 


    if (notvalue === 'C') {
        numberinput.value = '';
        a = 0;
        valuebtn = '';
        numbers = '';
    }     
  else if(idintag === 'delete'){
  
    btnacitve= true
        numbers = numberinput.value;
        numbers = numbers.slice(0,-1);
        valuebtn = '';
        numberinput.value = numbers;
        a = 0; 

    } 

    else if (['+','-','*','/','%','.'].includes(notvalue) && valuebtn!= ''|| btnacitve) {
     
        
        numbers += valuebtn + notvalue;
        valuebtn = '';
        numberinput.value = numbers;
        a = 0; 
      btnacitve  = false
    } 
  
    
    else if(idintag === "x-power-y") {
        numbers += valuebtn + "^";        
        valuebtn = '';
        numberinput.value = numbers ; 
        a = 0; 
    }
    else if (notvalue === '=' && a === 0) {
        btnacitve= true; 
        let expr = numbers + valuebtn;

       
        expr = expr.replace(/(\d+)\^(\d+)/g, "Math.pow($1,$2)");

        let total;
        try {
            total = eval(expr);
        } catch(err) {
            total = "Error";
        }

        numberinput.value = total;
        numbers = total === "Error" ? '' : String(total);
        valuebtn = "";
        a = 1;
        if(numberinput.value==0){
            numbers=''; 
        }
    }
}
