import { iSuministro } from "./Cl_mSuministro.js";
import Cl_vGeneral, { tHTMLElement } from "./tools/Cl_vGeneral.js";

export default class Cl_vAlmacen extends Cl_vGeneral {
    private btAgregarCarga: HTMLButtonElement;
    private divListadoCargas: HTMLDivElement;

    constructor() {
        super({ formName: "almacen" });
        this.btAgregarCarga = this.crearHTMLButtonElement("btAgregarCarga", {
            onclick: () => this.agregarCarga(),
        });
        this.divListadoCargas = this.crearHTMLElement("divListadoCargas", {
            type: tHTMLElement.CONTAINER,
            refresh: () => this.mostrarCargasHechas(),
        }) as HTMLDivElement;
    }

    mostrarCargasHechas() {
        this.divListadoCargas.innerHTML = "";
        let suministros = this.controlador?.mostrarCargas();
        if (!suministros) return;
        suministros.forEach((suministro: iSuministro) => {
            this.divListadoCargas.innerHTML += `<tr>
            <td>${suministro.idCarga}</td>
            <td>${suministro.objeto1}</td>
            <td>${suministro.objeto2}</td>
            <td>${suministro.objeto3 ? suministro.objeto3 : ""}</td>
            <td>${suministro.objeto4 ? suministro.objeto4 : ""}</td>
          </tr>`;
        })
    }

    agregarCarga() {
        let idCarga: number | null = null;
        let idValido = false;

        // --- ETAPA 1: Bucle de Validación de ID ---
        while (!idValido) {
            let idInput = prompt("Ingrese el ID de la carga:");
            
            if (idInput === null) return; // Si el usuario cancela toda la operación
            
            idCarga = +idInput;
            
            if (isNaN(idCarga) || idCarga <= 0) {
                alert("Por favor, ingrese un ID de carga numérico válido.");
                continue; 
            }
            
            if (this.controlador!.existeIdCarga(idCarga)) { 
                alert(`El identificador ${idCarga} YA ESTÁ REPETIDO. Ingrese otro ID.`);
            } else {
                idValido = true;
            }
        }
        
        // --- ETAPA 2: Recopilación y Validación de Objeto 1 (Obligatorio) ---
        let objeto1: string | null = null;
        while (!objeto1 || objeto1.trim() === "") {
            objeto1 = prompt("Ingrese el nombre del Primer Suministro (Obligatorio):");
            if (objeto1 === null) return; // Si el usuario cancela en este punto
            if (objeto1.trim() === "") {
                alert("El Primer Suministro es obligatorio y no puede estar vacío. Por favor, ingrese un nombre.");
            }
        }

        // --- ETAPA 3: Recopilación y Validación de Objeto 2 (Obligatorio) ---
        let objeto2: string | null = null;
        while (!objeto2 || objeto2.trim() === "") {
            objeto2 = prompt("Ingrese el nombre del Segundo Suministro (Obligatorio):");
            if (objeto2 === null) return; // Si el usuario cancela en este punto
            if (objeto2.trim() === "") {
                alert("El Segundo Suministro es obligatorio y no puede estar vacío. Por favor, ingrese un nombre.");
            }
        }

        // --- ETAPA 4: Recopilación de Objetos Opcionales ---
        // Para los opcionales, basta con un chequeo de null/cancelar, no necesitan bucle.
        let objeto3 = prompt("Ingrese el nombre del Tercer Suministro (opcional):");
        let objeto4 = prompt("Ingrese el nombre del Cuarto Suministro (opcional):");
        
        // Registro final con todos los datos validados
        this.controlador!.agregarCarga({
            cargaData: {
                idCarga: idCarga as number,
                objeto1: objeto1,
                objeto2: objeto2,
                objeto3: objeto3 && objeto3.trim() !== "" ? objeto3 : null, // Guarda null si es cadena vacía
                objeto4: objeto4 && objeto4.trim() !== "" ? objeto4 : null  // Guarda null si es cadena vacía
            },
            callback: (error: string | false) => {
                if (error) alert(error);
                this.refresh();
            },
        });
    }
}