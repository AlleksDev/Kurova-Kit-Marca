# Kurova · Estudio de marca

Manual interactivo para elegir una dirección de comunicación. La K y el azul #316AFF se conservan. La referencia es [Kurova Landing en ca1a1cf](https://github.com/AlleksDev/Kurova-Landing/tree/ca1a1cf). La firma se reconstruye en curvas con Barlow Condensed ExtraBold Italic. La interfaz usa Manrope. Las aplicaciones, la tarjeta y los datos de entrenamiento son ejemplos conceptuales.

| 01 · Origen · vigente | 02 · Impulso |
|---|---|
| ![Origen](docs/ruta-0.png) | ![Impulso](docs/ruta-1.png) |
| **03 · Bitácora** | **04 · Discos** |
| ![Bitácora](docs/ruta-2.png) | ![Discos](docs/ruta-3.png) |

## Abrir el estudio

Con Node 24 ejecuta `npm ci` y `npm run dev`. Para entregar la web estática usa `npm run build` y sirve `dist` desde la raíz del dominio. Prueba localmente con `npm run preview`. El selector actualiza el parámetro ruta. Comparar abre dos propuestas simultáneas.

## Producir piezas

Edita las dos líneas en Redes. El botón PNG genera el formato activo. Kit ZIP genera los cuatro tamaños con el texto actual, junto con la tarjeta, firmas, iconos, guía y tokens. Al cambiar de ruta se restablece el eslogan. Usa PNG para canales que ignoren las fuentes incrustadas de SVG. La impresión sirve como guía de consulta. Antes de imprenta confirma dimensiones, perfil, sangrado y prueba de color.

## Mantenimiento

- Edita rutas y mensajes en routes.js. Los dibujos paramétricos y la exportación se encuentran en main.js.
- Símbolo e ilustraciones provienen del repositorio de Kurova. Conserva sus permisos de uso. Los avisos de Barlow, Manrope y Lucide se incluyen en public y en los ZIP.
- Solo para regenerar word.js, ejecuta `python word.py` con fonttools y brotli instalados.
- Prueba cada dirección a 320, 390, 768 y 1366 px, el comparador mediante teclado, un texto con acentos y ampersand y la descarga de cada paquete. Comprueba sus dimensiones y abre una muestra desconectado.

Como contraste de producto se consultó [Hevy](https://www.hevyapp.com/) para revisar cómo vincular registro y progreso. Aquí priorizamos el regreso al historial privado y el registro entre series.
