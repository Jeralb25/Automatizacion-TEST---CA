
/**
 * CONAPP - QA REPORT LOGGER
 * Validacion de generacion de reportes.
 */

output.report = {

    // PARAMETROS DEL REPORTE (se usan solo si el reporte los muestra)
    reporte: "Dashboard Vendedor",
    cliente: "CARGOPORT",
    fechaInicio: "01/09/2025",
    fechaFin: "31/10/2025",

    testResult: "",
    startTime: 0,
    indiceFecha: 0,
    fecha: {},

    meses: ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio",
        "agosto", "septiembre", "octubre", "noviembre", "diciembre"],

    initialize: function () {
        this.testResult = "";
        this.startTime = 0;
        this.indiceFecha = 0;
        this.fecha = {};

        console.log("================================");
        console.log("INICIO DE PRUEBA - REPORTERIA");
        console.log("REPORTE: " + this.reporte.toUpperCase());
        console.log("CLIENTE: " + this.cliente);
        console.log("FECHA INICIO: " + (this.fechaInicio || "POR DEFECTO"));
        console.log("FECHA FIN: " + (this.fechaFin || "POR DEFECTO"));
        console.log("TIEMPO MAXIMO: 60 SEGUNDOS");
        console.log("================================");
    },

    /**
     * Prepara el siguiente filtro de fecha (1ra llamada: inicio, 2da: fin).
     * Deja en output.report.fecha lo que el flujo necesita:
     *   usar      -> true si la variable tiene una fecha valida
     *   etiqueta  -> texto del filtro en pantalla
     *   dia/mes/anio -> valor que debe mostrar cada rueda
     *   subeDia/subeMes/subeAnio -> true si la rueda debe subir (valor siguiente),
     *                      false si debe bajar
     *   texto     -> fecha tal como queda en el filtro (DD-MM-AAAA)
     */
    prepararFecha: function () {
        var esInicio = this.indiceFecha === 0;
        this.indiceFecha++;

        var valor = esInicio ? this.fechaInicio : this.fechaFin;
        var partes = /^(\d{1,2})[-\/](\d{1,2})[-\/](\d{4})$/.exec(valor || "");
        var f = { usar: false, etiqueta: esInicio ? "Fecha inicio" : "Fecha fin" };

        if (partes) {
            var dia = parseInt(partes[1], 10);
            var mes = parseInt(partes[2], 10);
            var anio = parseInt(partes[3], 10);

            if (dia >= 1 && dia <= 31 && mes >= 1 && mes <= 12) {
                // La app abre el selector con la fecha de hoy
                var hoy = new Date();
                f.usar = true;
                f.dia = String(dia);
                f.mes = this.meses[mes - 1];
                f.anio = String(anio);
                f.subeDia = dia >= hoy.getDate();
                f.subeMes = mes >= hoy.getMonth() + 1;
                f.subeAnio = anio >= hoy.getFullYear();
                f.texto = (dia < 10 ? "0" : "") + dia + "-" + (mes < 10 ? "0" : "") + mes + "-" + anio;
            } else {
                console.log("[REPORTERIA] FECHA INVALIDA, SE USA LA POR DEFECTO: " + valor);
            }
        } else if (valor) {
            console.log("[REPORTERIA] FORMATO DE FECHA INVALIDO (USAR DD-MM-AAAA): " + valor);
        }

        this.fecha = f;
    },

    startWaiting: function () {
        this.startTime = Date.now();

        console.log("[REPORTERIA] GENERANDO REPORTE...");
        console.log("[REPORTERIA] ESPERANDO CONFIRMACION...");
    },

    success: function () {
        this.testResult = "EXITOSO";

        console.log("[REPORTERIA] DESCARGAR O COMPARTIR DETECTADO");
        console.log("[REPORTERIA] REPORTE GENERADO CORRECTAMENTE");
    },

    error: function () {
        this.testResult = "ERROR";

        console.log("[REPORTERIA] TIEMPO MAXIMO AGOTADO");
        console.log("[REPORTERIA] NO SE DETECTÓ EL REPORTE");
    },

    summary: function () {
        var elapsed = this.startTime > 0
            ? Math.round((Date.now() - this.startTime) / 1000)
            : 0;

        console.log("================================");
        console.log("RESUMEN DE PRUEBA - REPORTERIA");
        console.log("RESULTADO: " + this.testResult);
        console.log("TIEMPO: " + elapsed + " SEGUNDOS");
        console.log("================================");
    }
};
