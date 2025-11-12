var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
// Función para copiar texto al portapapeles utilizando la API moderna del navegador
function copyToClipboard(text) {
    return __awaiter(this, void 0, void 0, function* () {
        try 
        // 🔑 CLAVE: Uso de la API moderna del portapapeles
        {
            yield navigator.clipboard.writeText(text);
            alert("¡Texto copiado al portapapeles!");
        }
        // 
        catch (err) {
            alert(`Error al copiar texto con API moderna: ${err}`);
        }
    });
}
export { copyToClipboard };
