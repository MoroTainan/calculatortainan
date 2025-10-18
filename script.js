function insertToDisplay(data){
    document.querySelector('#display').value += data
}

function clean (){
    document.querySelector('#display').value = ''
}

function back(){
    const display = document.querySelector('#display')
    display.value = display.value.slice(0,-1);  /* slice é uma função pronta do js para cortar string */
}

function result(){
    const display = document.querySelector('#display')
    try{
        display.value = eval(display.value).toFixed(2)                /*eval função js para calcular os operadores */ /*ToFixed marca qnts numeros depois da virgula*/
    } catch {
        display.value = 'Error'
}
}
