
const characterList = document.getElementById("character-list");

const charactersPerRow = 6;

// Ordenar personajes alfabéticamente
const sortedCharacters = [...characters].sort((a, b) =>
    a.name.localeCompare(b.name)
);

// Generar un elemento HTML para cada personaje
function createCharacter(character) {

    const li = document.createElement("li");

    li.classList.add(
        character.creator,
        character.status,
        character.appearance,
        ...character.species,
        ...character.tags
    );

    const a = document.createElement("a");
    a.href = character.link;
    a.style.fontWeight = 700;

    const img = document.createElement("img");
    img.src = character.image;
    img.alt = character.name;
    img.width = 150;
    img.height = 150;

    a.appendChild(img);
    a.appendChild(document.createTextNode(character.name));
    getAverageColor(character.image).then(color => {
    a.style.color = color;
    }); 

    li.appendChild(a);

    return li;
}

// Generar las filas de personajes
function generateCharacters(visibleCharacters) {

    characterList.innerHTML = "";

    visibleCharacters.forEach((character, index) => {

        // Crear una fila cada 6 personajes
        if (index % charactersPerRow === 0) {

            const currentRow = document.createElement("ul");
            currentRow.classList.add("box-nav");

            characterList.appendChild(currentRow);
        }

        // Obtener la última fila creada
        const currentRow = characterList.lastElementChild;

        // Añadir el personaje
        currentRow.appendChild(createCharacter(character));

    });

}

async function getAverageColor(imageSrc) {

    const img = new Image();
    img.crossOrigin = "Anonymous";
    img.src = imageSrc;

    await img.decode();

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    canvas.width = img.width;
    canvas.height = img.height;

    ctx.drawImage(img, 0, 0);

    // Obtener los píxeles de la imagen
    const pixels = ctx.getImageData(
        0, 0, canvas.width, canvas.height
    ).data;

    let r = 0, g = 0, b = 0;
    const totalPixels = pixels.length / 4;

    // Sumar los valores RGB de todos los píxeles
    for (let i = 0; i < pixels.length; i += 4) {
        r += pixels[i];
        g += pixels[i + 1];
        b += pixels[i + 2];
    }

    // Calcular la media de cada componente
    r = Math.round(r / totalPixels);
    g = Math.round(g / totalPixels);
    b = Math.round(b / totalPixels);

    // Convertir RGB a hexadecimal
    return "#" + [r, g, b]
        .map(c => c.toString(16).padStart(2, "0"))
        .join("");
}
