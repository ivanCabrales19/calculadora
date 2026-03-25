const btn_nums = document.querySelectorAll('.btn-num');
const screen = document.querySelector('.num_of_screen');
const operators = document.querySelectorAll('.btn-op');
const clean = document.getElementById('clean');
const del= document.getElementById('del');

//Boton de limpiar screen
clean.addEventListener('click', ()=>{
    screen.innerText = "";
});

//Boton de eliminar ultimo número
del.addEventListener('click', ()=>{
    let content = screen.innerText;
    if(content.endsWith(" ")){
        screen.innerText = content.slice(0, -3);
    }else{
        screen.innerText = content.slice(0, -1);
    }
    
});

btn_nums.forEach( buton =>{
    buton.addEventListener('click', ()=>{
        screen.innerText += buton.innerText;
    })
});


operators.forEach(buton =>{
    buton.addEventListener('click', ()=>{ 
        screen.innerText += buton.innerText;
    })
});

const btn_equal = document.querySelector('.btn-equal');

btn_equal.addEventListener('click', ()=>{
    const operation = screen.innerText;

    try {
        const result = eval(operation);
        screen.innerText = result;
    } catch (error) {
        screen.innerText = "Error"
    }
 
   
});