// Función para copiar texto al portapapeles utilizando la API moderna del navegador
async function copyToClipboard(text: string): Promise<void> { 
    try
        // 🔑 CLAVE: Uso de la API moderna del portapapeles
        {await navigator.clipboard.writeText(text);alert("¡Texto copiado al portapapeles!");}
        // 
        catch (err) {alert(`Error al copiar texto con API moderna: ${err}`);}}export { copyToClipboard };