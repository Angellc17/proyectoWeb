let listaUsuarios = [];

function agregarUsuario(){

    let usuario = {
        nombre : document.getElementById("nombre").value,
        email : document.getElementById("email").value,
        edad : document.getElementById("edad").value,
        
    }

    listaUsuarios.push(usuario);

    let contenido = JSON.stringify(listaUsuarios, null, 2);
    alert(contenido);

    document.getElementById("resultado").textContent = contenido;
}

function descargarJSON(){

    let contenido = JSON.stringify(listaUsuarios, null, 2);

    let enlace = document.createElement("a");
    enlace.href = 'data:application/json;charset=utf-8,' + encodeURIComponent(contenido);
    enlace.download = 'usuarios.json';
    enlace.click();

}