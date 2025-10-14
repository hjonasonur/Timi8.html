const myNumber = 15; //Þetta er constant breyta og hún getur ekki breyst
console.log("Þetta er myNumber value: " , myNumber)
let myFloatNumber = 5.99; //Þetta er float og það er let breyta og hún getur breyst
console.log("MyFloatNumber:", myFloatNumber)
console.log("MyFloatNumber + 0.01", (myFloatNumber + 0.01))
const newFloatNumber = myFloatNumber + 10;
console.log("NewFloatNumber:", newFloatNumber)

//Nota typeof til að athuga týpu á value-inu
console.log("Finnatypeof myNumber:", typeof myNumber)


const typeNull = null;
console.log("Finna typeof typeNull:", typeof typeNull)
//Þekkt villa þar sem tölvan heldur að type of null sé object, en það er ekki rétt. Það er null

console.log(1/0); //infinity
console.log(Number("abc")); //NaN - Not a Number

let a = b = c = 30; //a,b,c eru allar með gildi 30
//AI segir að þessu sé ekki mælt með

console .log("a upprunalega:", a)

console .log("a eftir +=5:", a += 5)
console .log("b og c óbtreyttar:", b, c)

//Reiknivirkjar

//+
var laun = 300;
var bonus = 50;

var samtals = laun + bonus
console.log("Samtals laun:", samtals)

let nafn = "Hildithor"
let eftirnafn = "Jonasson"

const fulltNafn = nafn + eftirnafn
console.log("Fullt nafn:", fulltNafn)
console.log("Fullt nafn með bili á milli:", `Strengur með kóða í sér, nafnið er ${nafn} ${eftirnafn}`)
