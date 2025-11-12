import Cl_mSuministro, { iSuministro } from "./Cl_mSuministro.js";

// 🔑 CLAVE: Clave única para LocalStorage
const LOCAL_STORAGE_KEY = "almacenSuministros";

export default class Cl_mAlmacen {
    private suministros: Cl_mSuministro[] = [];

    constructor() {
        // 🚀 NUEVO: Cargar datos al iniciar
        this.loadData();
    }

    // --- MÉTODOS DE PERSISTENCIA ---

    private loadData(): void {
        const storedData = localStorage.getItem(LOCAL_STORAGE_KEY);
        
        if (storedData) {
            try {
                const rawSuministros: iSuministro[] = JSON.parse(storedData);
                // 🔑 CLAVE: Reconstruir instancias usando el método estático
                this.suministros = rawSuministros.map(data => 
                    Cl_mSuministro.fromObject(data) 
                );
            } catch (error) {
                console.error("[LocalStorage] Error al cargar o parsear los datos:", error);
            }
        }
    }

    private saveData(): void {
        try {
            const dataToStore: iSuministro[] = this.listar(); 
            localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(dataToStore));
        } catch (error) {
            console.error("[LocalStorage] Error al guardar datos:", error);
        }
    }

    // 🚀 NUEVO: Método para que el Controlador/Vista verifiquen la existencia del ID
    public existeIdCarga(idCarga: number): boolean {
        return this.suministros.some((s) => s.idCarga === idCarga);
    }
    
    // --- MÉTODOS DE GESTIÓN ---

    agregarCarga({
        suministro,
        callback
    }: {
        suministro: Cl_mSuministro;
        callback: (error: string | false) => void;
    }): void {
        // ⚠️ Nota: La validación de ID repetido fue movida a la vista. 
        // Esta validación queda por si el flujo no se sigue correctamente.
        const existe = this.suministros.find((s) => s.idCarga === suministro.idCarga);
        if (existe) {
            callback(`El identificador ${suministro.idCarga} no se puede repetir en el almacén.`);
            return;
        }

        if (suministro.error()) {
            callback(suministro.error());
            return;
        }
        
        // Verificar si algún objeto es repetido
        for (const s of this.suministros) {
            if (
                s.existeObjeto(suministro.objeto1) ||
                s.existeObjeto(suministro.objeto2) ||
                s.existeObjeto(suministro.objeto3) ||
                s.existeObjeto(suministro.objeto4)
            ) {
                callback(`La carga ${suministro.idCarga} tiene algún suministro que ya existe en el almacén.`);
                return;
            }
        }

        this.suministros.push(suministro);
        this.saveData(); // 🚀 NUEVO: Guardar después de agregar
        callback(false);
    }

    listar(): iSuministro[] {
        let suministros: iSuministro[] = [];
        this.suministros.forEach((s) => suministros.push(s.toJSON()));
        return suministros;
    }
}