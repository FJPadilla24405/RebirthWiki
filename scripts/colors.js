
/**
 * Genera una paleta de colores a partir de una imagen.
 *
 * @param {string} imageSrc Ruta de la imagen.
 * @param {number} paletteSize Número de colores de la paleta.
 * @returns {Promise<Object>} Paleta de colores generada.
 */
async function generatePalette(imageSrc, paletteSize = 10000) {

    const img = new Image();
    img.crossOrigin = "Anonymous";
    img.src = imageSrc;

    await img.decode();

    // Reducir la imagen para mejorar el rendimiento.
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d", {
        willReadFrequently: true
    });

    const size = 250;
    canvas.width = size;
    canvas.height = size;

    ctx.drawImage(img, 0, 0, size, size);

    const pixels = ctx.getImageData(
        0, 0, size, size
    ).data;

    // Agrupar colores similares.
    const colors = new Map();

    for (let i = 0; i < pixels.length; i += 4) {

        const r = pixels[i];
        const g = pixels[i + 1];
        const b = pixels[i + 2];
        const a = pixels[i + 3] / 255;

        if (a === 0) continue;

        // Cuantización de los colores.
        const qr = r >> 3;
        const qg = g >> 3;
        const qb = b >> 3;

        const key = `${qr},${qg},${qb}`;

        if (!colors.has(key)) {
            colors.set(key, {
                r: 0,
                g: 0,
                b: 0,
                count: 0
            });
        }

        const color = colors.get(key);

        color.r += r * a;
        color.g += g * a;
        color.b += b * a;
        color.count += a;
    }

    // Convertir los grupos en colores RGB y HSL.
    let swatches = [...colors.values()].map(color => {

        const r = Math.round(color.r / color.count);
        const g = Math.round(color.g / color.count);
        const b = Math.round(color.b / color.count);

        const hsl = rgbToHsl(r, g, b);

        return {
            r, g, b,
            h: hsl.h,
            s: hsl.s,
            l: hsl.l,
            count: color.count
        };
    });

    // Ordenar por frecuencia de aparición.
    swatches.sort((a, b) => b.count - a.count);

    // Limitar el número de colores de la paleta.
    const palette = swatches.slice(0, paletteSize);

    // Si no hay colores, devolver una paleta vacía.
    if (palette.length === 0) {
        throw new Error("No se han encontrado colores en la imagen.");
    }

    // Convertir RGB a hexadecimal.
    function toHex(color) {
        return "#" + [color.r, color.g, color.b]
            .map(c => c.toString(16).padStart(2, "0"))
            .join("");
    }

    // Categorías y características que buscamos.
    const categories = {
        dominant: color => true,

        vibrant: color =>
            color.s >= 0.50 &&
            color.l >= 0.30 &&
            color.l <= 0.60,

        lightVibrant: color =>
            color.s >= 0.50 &&
            color.l > 0.60 &&
            color.l < 0.90,

        darkVibrant: color =>
            color.s >= 0.50 &&
            color.l < 0.30 &&
            color.l > 0.05,

        muted: color =>
            color.s < 0.50 &&
            color.l >= 0.30 &&
            color.l <= 0.60,

        lightMuted: color =>
            color.s < 0.50 &&
            color.l > 0.60 &&
            color.l < 0.80,

        darkMuted: color =>
            color.s < 0.50 &&
            color.l < 0.30 &&
            color.l > 0.08,
    };

    // Colores que ya han sido asignados.
    const usedColors = new Set();

    const result = {};
    const paletteHex = palette.map(toHex);

    // El dominante siempre será el color más frecuente.
    result.dominant = paletteHex[0];
    usedColors.add(0);

    // Buscar un color diferente para cada categoría.
    for (const [name, condition] of Object.entries(categories)) {

        if (name === "dominant") continue;

        // Buscar primero un color que cumpla la categoría.
        let index = palette.findIndex((color, i) =>
            !usedColors.has(i) && condition(color)
        );

        // Si no existe, elegir el color disponible más cercano.
        if (index === -1) {

            let bestScore = Infinity;

            palette.forEach((color, i) => {

                if (usedColors.has(i)) return;

                const score = categoryDistance(name, color);

                if (score < bestScore) {
                    bestScore = score;
                    index = i;
                }
            });
        }

        // Si quedan colores disponibles, asignar el encontrado.
        if (index !== -1) {
            result[name] = paletteHex[index];
            usedColors.add(index);
        } else {
            // Si se agotan los colores, indicar que no hay otro disponible.
            result[name] = null;
        }
    }

    // Devolver también la paleta completa.
    result.palette = paletteHex;

    return result;
}

/**
 * Calcula cuánto se aleja un color de una categoría.
 * Cuanto menor sea el resultado, mejor encaja.
 */
function categoryDistance(type, color) {

    switch (type) {

        case "vibrant":
            // Saturación alta y luminosidad entre 0.30 y 0.60.
            return Math.abs(color.s - 0.75) +
                   Math.abs(color.l - 0.45);

        case "lightVibrant":
            // Saturación alta y luminosidad entre 0.60 y 0.90.
            return Math.abs(color.s - 0.75) +
                   Math.abs(color.l - 0.75);

        case "darkVibrant":
            // Saturación alta y luminosidad entre 0.05 y 0.30.
            return Math.abs(color.s - 0.75) +
                   Math.abs(color.l - 0.175);

        case "muted":
            // Saturación baja y luminosidad entre 0.30 y 0.60.
            return Math.abs(color.s - 0.25) +
                   Math.abs(color.l - 0.45);

        case "lightMuted":
            // Saturación baja y luminosidad entre 0.60 y 0.80.
            return Math.abs(color.s - 0.25) +
                   Math.abs(color.l - 0.70);

        case "darkMuted":
            // Saturación baja y luminosidad entre 0.08 y 0.30.
            return Math.abs(color.s - 0.25) +
                   Math.abs(color.l - 0.19);

        default:
            return Infinity;
    }
}


/**
 * Convierte un color RGB a HSL.
 */
function rgbToHsl(r, g, b) {

    r /= 255;
    g /= 255;
    b /= 255;

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);

    let h, s;
    const l = (max + min) / 2;

    if (max === min) {
        h = s = 0;
    } else {

        const d = max - min;

        s = l > 0.5
            ? d / (2 - max - min)
            : d / (max + min);

        switch (max) {
            case r:
                h = (g - b) / d + (g < b ? 6 : 0);
                break;
            case g:
                h = (b - r) / d + 2;
                break;
            case b:
                h = (r - g) / d + 4;
                break;
        }

        h /= 6;
    }

    return { h: h * 360, s, l };
}

async function applyCharacterPalette(imageSrc) {

    const palette = await generatePalette(imageSrc);

    const root = document.documentElement;

    const variables = {
        "--text": palette.darkMuted,
        "--sidetext": palette.darkVibrant,
        "--link": palette.lightVibrant,
        "--linkhover": palette.vibrant,
        "--texthover": palette.lightVibrant,
        "--header": palette.darkVibrant,
        "--boxheader": palette.darkVibrant,

        "--mainborder": palette.darkVibrant,
        "--boxborder": palette.darkVibrant,
        "--headerunderline": palette.darkVibrant,

        "--bodybg": palette.darkMuted,
        "--mainbg": palette.lightMuted,
        "--boxbg": palette.muted,
        "--boxheaderbg": palette.lightMuted,
        "--sidehover": palette.muted,
    };

    for (const [property, value] of Object.entries(variables)) {
        root.style.setProperty(property, value);
    }

    return palette;
}

