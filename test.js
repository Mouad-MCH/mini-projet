

const prompt = require("prompt-sync")();
let test = true;
let history = [];
while(test) {
console.log("1=> +, 2=> *, 3 => / , 4 => Puissance,  5 => Racine carre, 6 => factor, 7 => - , 0 => quite");
let chose =Number(prompt(" choisir une operation: "));

if(chose !==6 && chose !== 5 && chose !== 0) {
   let x = Number(prompt("Entre le nombre 1: "));
   let y = Number(prompt("Entre le nombre 2: "));
   switch(chose) {
    case 2:  Multiplication (x , y)
    break;
    case 3: div(x , y )
     break;
    case 4:  puissance(x , y)
    break;
    case 7:  min(a,b);
    break;
   }

} else if(chose === 6 && chose === 5) {
    let x = Number(prompt("Entre le nombre: "));
    chose == 5 ? racine(x): fact(x)
}else if(chose == 0) {
    test = false;
    console.log(history)
}else if(chose !== 0){
    test = true
}else if(chose === 1) {
    Addition()
}

}


// Add

function Addition(){
    let d = prompt("Num =>")
    let tab = []
    for(let i = 0; i<d; i++) {
        tab[i] = prompt(`donne la valeur de num${i+1}`);
    }

    let arr = tab.reduce((val, cal)=> val + cal)
    return arr
//     history.push(a + b)
//    return console.log(a + b);
}

// mult

function Multiplication (a , b){
    history.push(a * b)
return console.log(a * b);
}

// div

function div(a , b){
    while(b === 0) {
        console.log("Error");
        let y = Number(prompt("Entre le nombre 2: "));
        b=y;
    }

    history.push(a / b) 
    return  console.log(a / b);
}

// -

function  min(a,b) {
    history.push(a - b)
    return console.log(a - b)
}

// puiss 
function puissance(a , b){
    history.push(a ** b)
  return console.log( a ** b)
}


// racine ******************************
function racine(a){
   let c= Math.sqrt(a)
   history.push(c)
   return console.log(c);
}


// Factor ******************************
function fact(b) {
    let h = 1;
    for(let i = 1; i <= b ; i++) {
        h = h*i
    }
    history.push(h)
    return console.log(h);
}

