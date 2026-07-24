let display = document.getElementById("display");

function append(value){
    display.value += value;
}

function scientific(value){
    display.value += value;
}

function clearDisplay(){
    display.value="";
}

function deleteLast(){
    display.value = display.value.slice(0,-1);
}

function square(){
    display.value = eval(display.value) ** 2;
}

function calculate(){
    try{
        let expression = display.value;

        while(expression.includes("Math.")){
            let open = expression.lastIndexOf("Math.");
            let close = expression.indexOf(")", open);

            if(close === -1) break;

            let part = expression.substring(open, close+1);
            let result = eval(part);

            expression = expression.replace(part,result);
        }

        display.value = eval(expression);
    }catch{
        display.value="Error";
    }
}