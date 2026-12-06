
/**
 * CONAPP - QA LOGGER
 * Centralización de registros de automatización.
 */

output.qa = {
    retryCount: 0,
    testResult: "",
    resultLabel: "",

    initialize: function () {
        this.retryCount = 0;
        this.testResult = "";
        this.resultLabel = "";

        console.log("================================");
        console.log("INICIO DE PRUEBA CONAPP");
        console.log("MAXIMO DE REINTENTOS: 3");
        console.log("TIEMPO MAXIMO DE CARGA: 10 MINUTOS");
        console.log("INTERVALO DE VALIDACION: 30 SEGUNDOS");
        console.log("================================");
    },

    log: function (message) {
        console.log("[CONAPP QA] " + message);
    },

    validation: function () {
        this.log("VALIDANDO ESTADO DE LA APLICACION...");
    },

    retry: function () {
        this.retryCount++;
        this.log("REINTENTO " + this.retryCount + " DE 3");
    },

    success: function () {
        this.testResult = "EXITOSO";
        this.resultLabel =
            "EXITOSO - " + this.retryCount + " REINTENTOS";

        this.log("CATALOGO DE PRODUCTOS DETECTADO");
        this.log(this.resultLabel);
    },

    error: function () {
        this.testResult = "ERROR_CARGA_INICIAL";
        this.resultLabel = "ERROR - 3 REINTENTOS AGOTADOS";

        this.log("SE AGOTARON LOS 3 REINTENTOS");
    },

    timeout: function () {
        this.testResult = "TIMEOUT";
        this.resultLabel = "TIMEOUT - CARGA NO COMPLETADA";

        this.log("TIEMPO MAXIMO DE CARGA AGOTADO");
    },

    summary: function () {
        console.log("================================");
        console.log("RESUMEN DE PRUEBA CONAPP");
        console.log("REINTENTOS: " + this.retryCount);
        console.log("RESULTADO: " + this.testResult);
        console.log("ETIQUETA: " + this.resultLabel);
        console.log("================================");
    }
};
