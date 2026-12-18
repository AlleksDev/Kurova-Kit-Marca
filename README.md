# Kurova · Estudio de marca

El estudio separa cuatro identidades nuevas de cuatro campañas de la K original. La [landing de referencia](https://github.com/AlleksDev/Kurova-Landing/tree/ca1a1cf) conserva su identidad. Ninguna propuesta nueva está aprobada.

## Identidades

| Forja · Anton | Cumbre · Fraunces |
|---|---|
| ![Forja](docs/ruta-4.png) | ![Cumbre](docs/ruta-5.png) |
| **Pulso · Chakra Petch** | **Marea · Nunito** |
| ![Pulso](docs/ruta-6.png) | ![Marea](docs/ruta-7.png) |

## Campañas de la identidad original

| 01 · Origen · vigente | 02 · Impulso |
|---|---|
| ![Origen](docs/ruta-0.png) | ![Impulso](docs/ruta-1.png) |
| **03 · Bitácora** | **04 · Discos** |
| ![Bitácora](docs/ruta-2.png) | ![Discos](docs/ruta-3.png) |

## Abrir el estudio

Con Node 24 ejecuta `npm ci` y `npm run dev`. Para entregar la web estática usa `npm run build` y sirve `dist` desde la raíz del dominio. Prueba localmente con `npm run preview`. El selector actualiza el parámetro ruta. Comparar abre dos propuestas simultáneas.

## Producir piezas

Edita las dos líneas en Redes. El botón PNG genera el formato activo. Kit ZIP genera los cuatro tamaños con el texto actual, junto con la tarjeta, firmas, iconos, guía y tokens. El editor conserva el texto de cada ruta hasta recargar. Usa PNG para canales que ignoren las fuentes incrustadas de SVG. La impresión sirve como guía de consulta. Antes de imprenta confirma dimensiones, perfil, sangrado y prueba de color.

## Mantenimiento

- Edita rutas y mensajes en routes.js. Los signos y colores están en identities.js, las ilustraciones de las nuevas marcas en art.js y la exportación en main.js.
- El símbolo azul y el atleta de Origen provienen del repositorio de Kurova. Conserva sus permisos de uso. Los avisos de las tipografías y Lucide se incluyen en public y en los ZIP.
- Solo para regenerar word.js, ejecuta `python word.py` con fonttools y brotli instalados.
- Prueba cada dirección a 320, 390, 768 y 1366 px, el comparador mediante teclado, un texto con acentos y ampersand y la descarga de cada paquete. Comprueba sus dimensiones y abre una muestra desconectado.

Para la navegación se tomó como referencia la [jerarquía del panel lateral de Carbon](https://carbondesignsystem.com/components/UI-shell-left-panel/usage/) y para el comparador el [patrón de diálogo de WAI](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/).

Como contraste de producto se consultó [Hevy](https://www.hevyapp.com/) para revisar cómo vincular registro y progreso. Aquí priorizamos el regreso al historial privado y el registro entre series.
