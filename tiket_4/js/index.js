function envio() {
    let peso = parseFloat(document.getElementById("peso").value);
    let inter = document.getElementById("inter").checked;
    let urgente = document.getElementById("urgente").checked;

    let tipo = "standard";
    let extra = false;

    if (peso > 10) extra = true;
    if (inter) tipo = "international";
    if (urgente) tipo = "priority";

    document.getElementById("salida").innerText =
        "Tipo: " + tipo + " | Extra: " + extra;
}