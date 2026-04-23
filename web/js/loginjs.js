/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/JSP_Servlet/JavaScript.js to edit this template
 */

const USER = "admin";
const PASS = "1234";

function login() {
    const user = document.getElementById("user").value;
    const pass = document.getElementById("pass").value;

    if (user === USER && pass === PASS) {
        localStorage.setItem("sesion", "activa");
        window.location.href = "inicio.html";
    } else {
        alert("Datos incorrectos");
    }
}