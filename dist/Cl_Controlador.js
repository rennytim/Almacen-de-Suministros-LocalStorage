import Cl_mSuministro from "./Cl_mSuministro.js";
export default class Cl_Controlador {
    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista;
    }
    // 🚀 NUEVO: Método que la Vista llama para chequear el ID
    existeIdCarga(idCarga) {
        // 🔑 CLAVE: Llamada al método que ahora existe en Cl_mAlmacen
        return this.modelo.existeIdCarga(idCarga);
    }
    agregarCarga({ cargaData, callback }) {
        this.modelo.agregarCarga({
            suministro: new Cl_mSuministro(cargaData),
            callback: (error) => {
                callback(error);
            },
        });
    }
    mostrarCargas() {
        return this.modelo.listar();
    }
}
