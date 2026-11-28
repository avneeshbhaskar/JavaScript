//function expression call by variable
let sum = function(a, b){ //nameless function
    return a+b;
}

console.log(sum(2,5));

sum = function(a,b){
    console.log(a*b);
}
sum(2,2);
//they are functionExpression
//and they are nameless function
//and they are call by value 