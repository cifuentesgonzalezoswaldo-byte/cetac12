let alumnos = JSON.parse(localStorage.getItem("alumnos")) || [];
let editando = null;
let filtro = "todos";

function guardar() {
    const nombre = document.getElementById("nombre").value;
    const u1 = parseFloat(document.getElementById("u1").value);
    const u2 = parseFloat(document.getElementById("u2").value);
    const u3 = parseFloat(document.getElementById("u3").value);
    const grupo = document.getElementById("grupo").value;

    if (!nombre || isNaN(u1) || isNaN(u2) || isNaN(u3) || !grupo) {
        alert("Completa todos los campos");
        return;
    }

    const promedio = ((u1 + u2 + u3) / 3).toFixed(2);

    if (editando !== null) {
        alumnos[editando] = { nombre, u1, u2, u3, promedio, grupo };
        editando = null;
    } else {
        alumnos.push({ nombre, u1, u2, u3, promedio, grupo });
    }

    actualizar();
    limpiar();
}

function eliminar(i) {
    alumnos.splice(i, 1);
    actualizar();
}

function editar(i) {
    const a = alumnos[i];

    document.getElementById("nombre").value = a.nombre;
    document.getElementById("u1").value = a.u1;
    document.getElementById("u2").value = a.u2;
    document.getElementById("u3").value = a.u3;
    document.getElementById("grupo").value = a.grupo;

    editando = i;
}

function filtrar(g) {
    filtro = g;
    mostrar();
}

function actualizar() {
    localStorage.setItem("alumnos", JSON.stringify(alumnos));
    mostrar();
}

function mostrar() {
    const tabla = document.getElementById("tabla");
    tabla.innerHTML = "";

    let suma = 0;
    let count = 0;

    alumnos.forEach((a, i) => {

        if (filtro !== "todos" && a.grupo !== filtro) return;

        suma += parseFloat(a.promedio);
        count++;

        tabla.innerHTML += `
        <tr>
            <td>${a.nombre}</td>
            <td>${a.u1}</td>
            <td>${a.u2}</td>
            <td>${a.u3}</td>
            <td>${a.promedio}</td>
            <td>${a.grupo}</td>
            <td>
                <button onclick="editar(${i})">Editar</button>
                <button onclick="eliminar(${i})">Eliminar</button>
            </td>
        </tr>`;
    });

    let promGeneral = count ? (suma / count).toFixed(2) : 0;
    document.getElementById("promedio").innerText = "Promedio general: " + promGeneral;
}

function limpiar() {
    document.getElementById("nombre").value = "";
    document.getElementById("u1").value = "";
    document.getElementById("u2").value = "";
    document.getElementById("u3").value = "";
    document.getElementById("grupo").value = "";
}

mostrar();