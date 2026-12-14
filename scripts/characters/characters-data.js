const characters = [
    {
        name: "Apollo",
        image: "../images/characters/jay/rp/apollo/Icon.png",
        link: "#",
        creator: "jay",
        status: "alive",
        appearance: "rp",
        species: ["human"],
        tags: ["rebirth", "ssenmodnar"]
    },
    {
        name: "Dark",
        image: "../images/characters/vovka/dark/Icon.png",
        link: "characters/vovka/rp/dark.html",
        creator: "vovka",
        status: "alive",
        appearance: "rp",
        species: ["monster"],
        tags: ["rebirth", "ssenmodnar", "roblox"]
    },
    {
        name: "Frisky",
        image: "../images/characters/pot/rp/frisky/Icon.png",
        link: "characters/pot/rp/frisky.html",
        creator: "pot",
        status: "alive",
        appearance: "rp",
        species: ["human"],
        tags: ["rebirth", "roblox"]
    },
    {
        name: "Melody",
        image: "../images/characters/joan/melody/Icon.png",
        link: "#",
        creator: "joan",
        status: "alive",
        appearance: "rp",
        species: ["angel"],
        tags: ["rebirth", "ssenmodnar", "roblox"]
    },
    {
        name: "Aiden",
        image: "../images/characters/pot/rp/aiden/Icon.png",
        link: "characters/pot/rp/aiden.html",
        creator: "pot",
        status: "alive",
        appearance: "rp",
        species: ["human", "robot"],
        tags: ["rebirth"]
    },
    {
        name: "Flaco",
        image: "../images/characters/pot/rp/flaco/Icon.png",
        link: "#",
        creator: "pot",
        status: "alive",
        appearance: "rp",
        species: ["human"],
        tags: ["rebirth"]
    },
    {
        name: "Master",
        image: "../images/characters/pot/rp/master/Icon.png",
        link: "#",
        creator: "pot",
        status: "alive",
        appearance: "rp",
        species: ["higher"],
        tags: ["rebirth", "roblox"]
    },
    {
        name: "Ryker",
        image: "../images/characters/pot/rp/ryker/Icon.png",
        link: "#",
        creator: "pot",
        status: "alive",
        appearance: "rp",
        species: ["human"],
        tags: ["rebirth"]
    },
    {
        name: "Symphony",
        image: "../images/characters/pot/rp/symphony/Icon.png",
        link: "#",
        creator: "pot",
        status: "alive",
        appearance: "rp",
        species: ["monster"],
        tags: ["rebirth", "roblox"]
    },
    {
        name: "Condemnation",
        image: "../images/characters/pot/rp/condemnation/Icon.png",
        link: "#",
        creator: "pot",
        status: "alive",
        appearance: "lore",
        species: ["higher"],
        tags: ["rebirth"]
    },
    {
        name: "William",
        image: "../images/characters/pot/rp/will/Icon.png",
        link: "#",
        creator: "pot",
        status: "alive",
        appearance: "lore",
        species: ["human"],
        tags: ["rebirth"]
    },
    {
        name: "Ultor",
        image: "../images/characters/pot/rp/ultor/Icon.png",
        link: "#",
        creator: "pot",
        status: "alive",
        appearance: "rp",
        species: ["human", "angel"],
        tags: ["rebirth"]
    },
    {
        name: "Lisuer",
        image: "../images/characters/pot/rp/lisuer/Icon.png",
        link: "#",
        creator: "pot",
        status: "alive",
        appearance: "lore",
        species: ["human"],
        tags: ["rebirth"]
    },
    {
        name: "Lavender",
        image: "../images/characters/pot/rp/lavender/Icon.png",
        link: "#",
        creator: "pot",
        status: "alive",
        appearance: "lore",
        species: ["human"],
        tags: ["rebirth"]
    },
    {
        name: "Audrey",
        image: "../images/characters/vovka/audrey/Icon.jpg",
        link: "#",
        creator: "vovka",
        status: "alive",
        appearance: "rp",
        species: ["human"],
        tags: ["ssenmodnar"]
    },
    {
        name: "Bioweapon",
        image: "../images/characters/vovka/bioweapon/Icon.png",
        link: "#",
        creator: "vovka",
        status: "alive",
        appearance: "rp",
        species: ["monster"],
        tags: ["rebirth", "ssenmodnar"]
    },
    {
        name: "Cam & Vis",
        image: "../images/characters/vovka/camvis/Icon.jpg",
        link: "#",
        creator: "vovka",
        status: "alive",
        appearance: "rp",
        species: ["robot"],
        tags: ["ssenmodnar"]
    },
    {
        name: "Crusher",
        image: "../images/characters/vovka/crusher/Icon.jpg",
        link: "#",
        creator: "vovka",
        status: "alive",
        appearance: "rp",
        species: ["robot"],
        tags: ["ssenmodnar"]
    },
    {
        name: "Daray",
        image: "../images/characters/vovka/daray/Icon.png",
        link: "#",
        creator: "vovka",
        status: "alive",
        appearance: "rp",
        species: ["demon"],
        tags: ["rebirth", "ssenmodnar", "roblox"]
    },
    {
        name: "Emperor",
        image: "../images/characters/vovka/emperor/Icon.png",
        link: "#",
        creator: "vovka",
        status: "alive",
        appearance: "rp",
        species: ["robot"],
        tags: ["ssenmodnar"]
    },
    {
        name: "Erebus",
        image: "../images/characters/vovka/erebus/Icon.png",
        link: "#",
        creator: "vovka",
        status: "alive",
        appearance: "rp",
        species: ["monster"],
        tags: ["rebirth", "ssenmodnar"]
    },
    {
        name: "Creene",
        image: "../images/characters/joan/creene/Icon.png",
        link: "characters/joan/rp/creene.html",
        creator: "joan",
        status: "alive",
        appearance: "rp",
        species: ["angel"],
        tags: ["rebirth"]
    },
    {
        name: "Mike",
        image: "../images/characters/jay/rp/mike/Icon.png",
        link: "#",
        creator: "jay",
        status: "dead",
        appearance: "rp",
        species: ["human"],
        tags: ["rebirth", "ssenmodnar", "roblox"]
    },
    {
        name: "Flame",
        image: "../images/characters/vovka/flame/Icon.png",
        link: "#",
        creator: "vovka",
        status: "alive",
        appearance: "rp",
        species: ["monster"],
        tags: ["rebirth", "ssenmodnar", "roblox"]
    },
    {
        name: "Electro",
        image: "../images/characters/jay/rp/electro/Icon.png",
        link: "#",
        creator: "jay",
        status: "alive",
        appearance: "rp",
        species: ["monster"],
        tags: ["rebirth", "ssenmodnar", "roblox"]
    },
    {
        name: "Rasuil",
        image: "../images/characters/jay/rp/rasuil/Icon.png",
        link: "#",
        creator: "jay",
        status: "alive",
        appearance: "rp",
        species: ["angel"],
        tags: ["rebirth"]
    },
    {
        name: "Set",
        image: "../images/characters/jay/rp/set/Icon.png",
        link: "#",
        creator: "jay",
        status: "dead",
        appearance: "rp",
        species: ["demon"],
        tags: ["rebirth"]
    },
    {
        name: "Hestia",
        image: "../images/characters/joan/hestia/Icon.png",
        link: "#",
        creator: "joan",
        status: "alive",
        appearance: "rp",
        species: ["demon"],
        tags: ["rebirth"]
    },
    {
        name: "Lillian",
        image: "../images/characters/joan/lily/Icon.png",
        link: "#",
        creator: "joan",
        status: "alive",
        appearance: "rp",
        species: ["angel"],
        tags: ["rebirth", "ssenmodnar"]
    },
    {
        name: "Nubia",
        image: "../images/characters/joan/nubia/Icon.png",
        link: "#",
        creator: "joan",
        status: "alive",
        appearance: "rp",
        species: ["monster"],
        tags: ["rebirth", "ssenmodnar"]
    },
    {
        name: "Light",
        image: "../images/characters/vovka/light/Icon.png",
        link: "#",
        creator: "vovka",
        status: "alive",
        appearance: "rp",
        species: ["monster"],
        tags: ["rebirth", "ssenmodnar"]
    },
];
