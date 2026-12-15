console.log("Portafolio js v0.1 cargado");

const nombre = "Juan";
const rol = "Coder";
const ciudad = "Medellín";
const añosPractica = 1;
let disponible = true;
const correo = "juanjosevm12367@gmail.com";
const github = "JuanjoV7";
const frase = "No sigo estándares, construyo los míos";
let sitioWeb = null;

console.table({
    nombre: typeof nombre,
    rol: typeof rol,
    ciudad: typeof ciudad,
    añosPractica: typeof añosPractica,
    disponible: typeof disponible,
    correo: typeof correo,
    github: typeof github,
    frase: typeof frase,
    sitioWeb: typeof sitioWeb
});

console.log(`
===== Tarjeta de presentación =====
Nombre: ${nombre}
Rol: ${rol}
Ciudad: ${ciudad}
Años de práctica: ${añosPractica}
Disponible: ${disponible}
Correo: ${correo}
GitHub: ${github}
Sitio web: ${sitioWeb}
"${frase}"
===================================
`);

