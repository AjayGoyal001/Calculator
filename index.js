let string = "";
let buttons = document.querySelectorAll("button");
let text = document.querySelector("input");

let arr = Array.from(buttons);  

arr.forEach((button) => {
    button.addEventListener('click', (e) => {
        try{
            if(e.target.innerHTML == '=')
                {
                    string = eval(string);
                    text.value = string;
                }
        
                else if(e.target.innerHTML == 'Del')
                {
                    string = string.substring(0, string.length - 1);
                    text.value = string;
                }    
                
                else if(e.target.innerHTML == 'C')
                {
                    string = "";
                    text.value = string;
                }
        
                else if(e.target.innerHTML == 'X')
                {
        
                    string = string + '*';
                    text.value = string;
                }

                else if(e.target.innerHTML == '÷')
                {
            
                        string = string + '/';
                        text.value = string;
                }
        
                else
                {
                    // console.log(e.target);
                    string = string + e.target.innerHTML;
                    text.value = string;
                }
        }

        catch{
            text.value = "Error";
        }
        
    })
});