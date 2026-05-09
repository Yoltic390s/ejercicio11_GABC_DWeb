
function suma() {
    let n1=document.getElementById("n1").value;
    let n2=document.getElementById("n2").value;
    let resultado=parseInt(n1)+parseInt(n2);

    document.getElementById("resultado").innerHTML=resultado;
}
function resta() {
    let n1=document.getElementById("n1").value;
    let n2=document.getElementById("n2").value;
    let resultado= parseInt(n1)-parseInt(n2);

    document.getElementById("resultado").innerHTML=resultado;
}
function multiplicacion() {
    let n1=document.getElementById("n1").value;
    let n2=document.getElementById("n2").value;
    let resultado= parseInt(n1)*parseInt(n2);

    document.getElementById("resultado").innerHTML=resultado;
}
function division() {
    let n1=document.getElementById("n1").value;
    let n2=document.getElementById("n2").value;

    if(n2 != 0){
        let resultado= parseInt(n1)/parseInt(n2);
        document.getElementById("resultado").innerHTML=resultado;
    }
    else{
        document.getElementById("resultado").innerHTML="SOY JUDIO y quiero donar dinero a israel";
    }
}
