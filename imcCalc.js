function calcularimc(){

    let valorpeso = (document .getElementById("peso").value);
    let valoraltura = (document .getElementById("Altura").value);

    let valorimc = valorpeso / (valoraltura * valoraltura);
    let imc = valorimc

    document.getElementById("resulimc").textContent = "Esté é seu IMC: " + valorimc.toFixed(2);

    if (imc < 18.5){
        document.getElementById("classificacao").textContent = "Abaixo do peso"
    } else if (imc >= 18.5 && imc < 25){
        document.getElementById("classificacao").textContent = "Peso normal"
     } else if (imc >= 25 && imc < 30){
        document.getElementById("classificacao").textContent = "Sobrepeso"
     } else if (imc >= 30 && imc < 35){
        document.getElementById("classificacao").textContent = "Obesidade de 1º"
     } else if (imc >= 35 && imc < 40){
        document.getElementById("classificacao").textContent = "Obesidade de 2º"
    } else {
        document.getElementById("classificacao").textContent = "Obesidade de 3º (mórbida)"
    } 

}