 let estudiantes = JSON.parse(localStorage.getItem("estudiantes")) || [];


mostrar();

function guardar(){


    let id = document.getElementById("id").value;
    let nombre = document.getElementById("nombre").value;
    let apellido = document.getElementById("apellido").value;
    let carrera = document.getElementById("carrera").value;
    let fecha = document.getElementById("fecha").value;

    let jornada = "";

    let radios = document.getElementsByName("jornada");

    for(let i = 0; i < radios.length; i++){

        if(radios[i].checked){
            jornada = radios[i].value;
        }
    }


    if(id == ""){

        let estudiante = {
            id: Date.now(),
            nombre: nombre,
            apellido: apellido,
            carrera: carrera,
            jornada: jornada,
            fecha: fecha
        };

        estudiantes.push(estudiante);

    }else{


        for(let i = 0; i < estudiantes.length; i++){

            if(estudiantes[i].id == id){

                estudiantes[i].nombre = nombre;
                estudiantes[i].apellido = apellido;
                estudiantes[i].carrera = carrera;
                estudiantes[i].jornada = jornada;
                estudiantes[i].fecha = fecha;
            }
        }
    }

    localStorage.setItem("estudiantes", JSON.stringify(estudiantes));

    limpiar();

    mostrar();
}

function mostrar() {

    let tabla = document.getElementById("tabla");

    tabla.innerHTML = "";

    for (let i = 0; i < estudiantes.length; i++) {

        tabla.innerHTML +=
            "<tr>" +
                "<td>" + estudiantes[i].nombre + "</td>" +
                "<td>" + estudiantes[i].apellido + "</td>" +
                "<td>" + estudiantes[i].carrera + "</td>" +
                "<td>" + estudiantes[i].jornada + "</td>" +
                "<td>" + estudiantes[i].fecha + "</td>" +
                "<td>" +
                    "<button onclick='editar(" + estudiantes[i].id + ")'>" +
                        "Editar" +
                    "</button> " +

                    "<button onclick='eliminar(" + estudiantes[i].id + ")'>" +
                        "Eliminar" +
                    "</button>" +
                "</td>" +
            "</tr>";
    }
}


function editar(id){

    for(let i = 0; i < estudiantes.length; i++){

        if(estudiantes[i].id == id){

            document.getElementById("id").value = estudiantes[i].id;
            document.getElementById("nombre").value = estudiantes[i].nombre;
            document.getElementById("apellido").value = estudiantes[i].apellido;
            document.getElementById("carrera").value = estudiantes[i].carrera;
            document.getElementById("fecha").value = estudiantes[i].fecha;
        }
    }
}

function eliminar(id){

    estudiantes = estudiantes.filter(function(estudiante){

        return estudiante.id != id;
    });

    localStorage.setItem("estudiantes", JSON.stringify(estudiantes));

    mostrar();
}

function limpiar(){

    document.getElementById("id").value = "";
    document.getElementById("nombre").value = "";
    document.getElementById("apellido").value = "";
    document.getElementById("fecha").value = "";
}