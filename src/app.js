// ------------------------------------------
//  IMPORTACIÓN DE MÓDULOS
// ------------------------------------------

// chalk permite pintar texto con colores en consola
const chalk = require("chalk");

// fs se usará para guardar logs (si lo quieres implementar luego)
const fs = require("fs");

// os lo usamos para el monitor
const os = require("os");


// ------------------------------------------
//  MENSAJE INICIAL
// ------------------------------------------

console.log(chalk.green("Bienvenido a logger-cli (escribe: registro, monitor, cli, salir)"));

// Creamos una interfaz para recibir comandos de usuario
process.stdout.write(chalk.cyan("app> "));


// ------------------------------------------
//  ESCUCHAMOS CADA COMANDO QUE ESCRIBE EL USUARIO
// ------------------------------------------
process.stdin.on("data", (data) => {

    // Convertimos lo escrito a texto sin saltos de línea
    const cmd = data.toString().trim();


    // ------------------------------------------
    //  COMANDO: registro
    // ------------------------------------------
    if (cmd === "registro") {
        console.log(chalk.yellow("→ Ejecutando registro-sistema…"));

        console.time("tiempo-proceso");        // inicia cronómetro

        console.log("Usuario Juan inició sesión");
        console.log("Usuario Maria inició sesión");

        console.count("Intentos de acceso");   // contador
        console.count("Intentos de acceso");

        console.warn("Advertencia: el usuario Pedro falló la contraseña");
        console.error("Error: bloqueo de seguridad activado");

        console.table([
            { usuario: "Juan", rol: "Admin" },
            { usuario: "Maria", rol: "Usuario" }
        ]);

        console.timeEnd("tiempo-proceso");     // fin cronómetro
    }


    // ------------------------------------------
    //  COMANDO: monitor
    // ------------------------------------------
    else if (cmd === "monitor") {

        console.log(chalk.magenta("Iniciando system-monitor (Ctrl + C para detener)…"));

        // Se ejecutará cada 2 segundos
        setInterval(() => {
            const memoria = (os.totalmem() - os.freemem()) / 1024 / 1024;
            const cpu = os.cpus().length;

            console.log(chalk.blue(`\nCPU disponibles: ${cpu}`));
            console.log(chalk.green(`Memoria usada: ${memoria.toFixed(2)} MB`));
        }, 2000);

    }


    // ------------------------------------------
    //  COMANDO: cli
    // ------------------------------------------
    else if (cmd === "cli") {

        console.log(chalk.yellow("CLI activo: escribe algo y lo repetiré. Escribe 'volver' para salir."));

        process.stdout.write(chalk.cyan("cli> "));

        // Escucha inputs dentro del CLI
        const cliListener = (data) => {
            const texto = data.toString().trim();

            if (texto === "volver") {
                console.log(chalk.green("Volviendo al menú principal…"));
                process.stdin.removeListener("data", cliListener);
                process.stdout.write(chalk.cyan("app> "));
                return;
            }

            console.log(chalk.blue("Dijiste: " + texto));
            process.stdout.write(chalk.cyan("cli> "));
        };

        process.stdin.on("data", cliListener);

    }


    // ------------------------------------------
    //  COMANDO: salir
    // ------------------------------------------
    else if (cmd === "salir") {
        console.log(chalk.red("Proceso app terminado."));
        process.exit();
    }


    // ------------------------------------------
    //  COMANDO NO RECONOCIDO
    // ------------------------------------------
    else {
        console.log(chalk.red("Comando no encontrado. Usa: registro, monitor, cli, salir"));
    }


    // Vuelve a mostrar el prompt principal
    process.stdout.write(chalk.cyan("app> "));
});
