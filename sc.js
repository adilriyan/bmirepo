
const check=()=>{
    const wighit=parseFloat(document.getElementById('Weight').value)
    const highit=parseFloat(document.getElementById('Height').value)
    console.log(wighit);
    console.log(highit);
    
    
        const bmi =document.getElementById('out')
        bmi.style.padding="10px"
        bmi.style.textAlign="center"  
        bmi.style.fontSize="20px"
        bmi.style.fontWeight="bold"
          bmi.style.color="white"
          bmi.style.borderRadius="10px"
          
        if (wighit && highit) {
            // const cm=highit/100
           const bm = Math.floor(wighit / (highit * highit));
            // bmi.style.border="2px solid black"
            
           console.log(bm);
           let category="Under Wighit"
            if(bm<18.4){
              bmi.style.boxShadow="2px 2px 5px yellow"
                 bmi.style.backgroundColor="yellow"
                bmi.innerHTML=` BMI:${bm} category:${category}`
            }
            else if(bm>=18.4 && bm<=25){
              bmi.style.boxShadow="2px 2px 5px green"
                      bmi.style.backgroundColor="green"
                     category="Normel"
                bmi.innerHTML=` BMI:${bm}  category:${category}`
            }
            else if(bm>25 && bm<=30){
              bmi.style.boxShadow="2px 2px 5px orange"
                      bmi.style.backgroundColor="orange"
                     category="Over Wighit"
                bmi.innerHTML=` BMI:${bm}  category:${category}`
            }
            else{
              bmi.style.boxShadow="2px 2px 5px red"
                bmi.style.backgroundColor="red"
                 category="Obese"
                bmi.innerHTML=` BMI:${bm} category:${category}`
            }
        } 
        else {
            alert(' please enter the values')
        }

}