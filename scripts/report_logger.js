
/**
 * CONAPP - QA REPORT LOGGER
 * Validacion de generacion de reportes.
 */

output.report = {

    testResult: "",
    startTime: 0,

    initialize: function () {
        this.testResult = "";
        this.startTime = 0;

        console.log("================================");
        console.log("INICIO DE PRUEBA - REPORTERIA");
        console.log("REPORTE: ESTADO CUENTA POR CLIENTE");
        console.log("CLIENTE: CARGOPORT");
        console.log("TIEMPO MAXIMO: 60 SEGUNDOS");
        console.log("================================");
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
