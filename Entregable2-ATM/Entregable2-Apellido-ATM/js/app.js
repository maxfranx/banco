let saldo = JSON.parse(localStorage.getItem("saldo")) || 100000;
const PIN_CORRECTO = "1234";

function login(){
    const pin = document.getElementById("pin").value;
    if(pin === PIN_CORRECTO){
        document.getElementById("login").classList.add("hidden");
        document.getElementById("panel").classList.remove("hidden");
        actualizarSaldo();
    }else{
        document.getElementById("error").textContent = "PIN incorrecto";
    }
}

function actualizarSaldo(){
    document.getElementById("saldo").textContent = saldo;
    localStorage.setItem("saldo", JSON.stringify(saldo));
}

function depositar(){
    let monto = Number(document.getElementById("monto").value);
    if(monto > 0){
        saldo += monto;
        actualizarSaldo();
    }
}

function retirar(){
    let monto = Number(document.getElementById("monto").value);
    if(monto > 0 && monto <= saldo){
        saldo -= monto;
        actualizarSaldo();
    }
}

function logout(){
    document.getElementById("login").classList.remove("hidden");
    document.getElementById("panel").classList.add("hidden");
}
