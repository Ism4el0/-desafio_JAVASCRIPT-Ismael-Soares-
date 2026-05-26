
//car
let carArr = [];

class Car {
    constructor(nome, preco, alturaCacamba, alturaVeiculo, alturaSolo, capacidadeCarga, motor, potencia, volumeCacamba, roda, image){
       this.nome = nome;
       this.preco = preco;
       this.alturaCacamba = alturaCacamba;
       this.alturaVeiculo = alturaVeiculo;
       this.alturaSolo = alturaSolo;
       this.capacidadeCarga = capacidadeCarga;
       this.motor = motor;
       this.potencia = potencia;
       this.volumeCacamba = volumeCacamba;
       this.roda = roda;
       this.image = image;
    }
} 

// search on array if exist carClass returning index if found, else -1
function GetCarArrPosition(arr, carClass) {
    for(let i = 0; i < arr.length; i++){
        if(arr[i].nome  === carClass.nome)
            return i;
    }
    return -1;
}

function SetCarToCompare(el, carClass) {
    if(carClass instanceof Car){       
        if(el.checked){
            if (carArr.length < 2) {
                carArr.push(carClass);
            } else {
                el.checked = false;
                alert("Você só pode comparar 2 carros por vez.");
            }
        } else {
            let pos = GetCarArrPosition(carArr, carClass);
            if (pos > -1) {
                carArr.splice(pos, 1);
            }
        } 
    } else {
        throw "You need set a Car Class";
    }
}

function ShowCompare() {
    if(carArr.length < 2) {
        alert("Precisa marcar 2 carros para apresentar a comparação");
        return;
    }

    UpdateCompareTable();
    document.getElementById("compare").style.display = "block";
}

function HideCompare(){
    document.getElementById("compare").style.display = "none"; 
}

function UpdateCompareTable() {
    for (let i = 0; i < 2; i++) {
        let car = carArr[i];
        let num = i + 1;
        
        document.getElementById(`comp-nome-${num}`).innerText = car.nome;
        document.getElementById(`comp-img-${num}`).innerHTML = `<img src="${car.image}" alt="${car.nome}" style="width: 100px;">`;
        document.getElementById(`comp-preco-${num}`).innerText = car.preco;
        document.getElementById(`comp-alt-cacamba-${num}`).innerText = car.alturaCacamba;
        document.getElementById(`comp-alt-veiculo-${num}`).innerText = car.alturaVeiculo;
        document.getElementById(`comp-alt-solo-${num}`).innerText = car.alturaSolo;
        document.getElementById(`comp-cap-carga-${num}`).innerText = car.capacidadeCarga;
        document.getElementById(`comp-motor-${num}`).innerText = car.motor;
        document.getElementById(`comp-potencia-${num}`).innerText = car.potencia;
        document.getElementById(`comp-vol-cacamba-${num}`).innerText = car.volumeCacamba;
        document.getElementById(`comp-roda-${num}`).innerText = car.roda;
    }
}
