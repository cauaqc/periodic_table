let elementos = document.querySelectorAll(".elemento")
let card = document.getElementById("card")

elementos.forEach(el => {

    el.addEventListener("click", () => {

        let numero = el.dataset.numero

        document.getElementById("nome").textContent = el.dataset.nome
        document.getElementById("numero").textContent = "Número: " + numero
        document.getElementById("categoria").textContent = "Categoria: " + el.dataset.categoria
        document.getElementById("massa").textContent = "Massa: " + el.dataset.massa

        let info = informacoesElementos[numero]

        document.getElementById("estado").textContent = "Estado: " + info.estado
        document.getElementById("fusao").textContent = "Ponto de fusão: " + info.fusao
        document.getElementById("ebulicao").textContent = "Ponto de ebulição: " + info.ebulicao
        document.getElementById("eletronegatividade").textContent = "Eletronegatividade: " + info.eletronegatividade
        document.getElementById("uso").textContent = "Uso: " + info.uso
        document.getElementById("descoberto").textContent = "Descoberto por: " + info.descoberto



        card.classList.add("ativo")

    })

})

elementos.forEach(el => {

    el.addEventListener("click", () => {

        elementos.forEach(e => {
            e.classList.remove("ativo")
            e.classList.remove("destacado")
        })

        el.classList.add("ativo")

        let cat = el.classList[2]

        document.querySelectorAll("." + cat).forEach(cat => {
            cat.classList.add("destacado")


        })


    })

})

function fecharCard() {

    card.classList.remove("ativo")
    card.classList.remove("virado")

    elementos.forEach(e => {
        e.classList.remove("ativo")
        e.classList.remove("destacado")
    })

}

document.addEventListener("click", function (event) {

    let clicouNoCard = card.contains(event.target)
    let clicouNoElemento = event.target.closest(".elemento")

    if (!clicouNoCard && !clicouNoElemento) {
        fecharCard()
    }

})

function virarCard() {

    card.classList.toggle("virado")

}

const informacoesElementos = {

    1: { estado: "Gasoso", fusao: "-259.16°C", ebulicao: "-252.87°C", eletronegatividade: "2.20", uso: "Combustível e amônia", descoberto: "Henry Cavendish" },
    2: { estado: "Gasoso", fusao: "-272.2°C", ebulicao: "-268.93°C", eletronegatividade: "-", uso: "Balões e resfriamento", descoberto: "Janssen e Lockyer" },
    3: { estado: "Sólido", fusao: "180.5°C", ebulicao: "1342°C", eletronegatividade: "0.98", uso: "Baterias", descoberto: "Arfwedson" },
    4: { estado: "Sólido", fusao: "1287°C", ebulicao: "2469°C", eletronegatividade: "1.57", uso: "Ligas metálicas", descoberto: "Vauquelin" },
    5: { estado: "Sólido", fusao: "2075°C", ebulicao: "4000°C", eletronegatividade: "2.04", uso: "Vidros especiais", descoberto: "Gay-Lussac" },
    6: { estado: "Sólido", fusao: "3550°C", ebulicao: "4827°C", eletronegatividade: "2.55", uso: "Grafite e combustíveis", descoberto: "Antiguidade" },
    7: { estado: "Gasoso", fusao: "-210°C", ebulicao: "-195.8°C", eletronegatividade: "3.04", uso: "Fertilizantes", descoberto: "Rutherford" },
    8: { estado: "Gasoso", fusao: "-218.8°C", ebulicao: "-183°C", eletronegatividade: "3.44", uso: "Respiração", descoberto: "Scheele" },
    9: { estado: "Gasoso", fusao: "-219.6°C", ebulicao: "-188.1°C", eletronegatividade: "3.98", uso: "Pasta de dente", descoberto: "Moissan" },
    10: { estado: "Gasoso", fusao: "-248.6°C", ebulicao: "-246°C", eletronegatividade: "-", uso: "Iluminação neon", descoberto: "Ramsay" },

    11: { estado: "Sólido", fusao: "97.8°C", ebulicao: "883°C", eletronegatividade: "0.93", uso: "Sal e lâmpadas", descoberto: "Davy" },
    12: { estado: "Sólido", fusao: "650°C", ebulicao: "1091°C", eletronegatividade: "1.31", uso: "Ligas leves", descoberto: "Black" },
    13: { estado: "Sólido", fusao: "660°C", ebulicao: "2519°C", eletronegatividade: "1.61", uso: "Latinhas", descoberto: "Wöhler" },
    14: { estado: "Sólido", fusao: "1414°C", ebulicao: "3265°C", eletronegatividade: "1.90", uso: "Eletrônicos", descoberto: "Berzelius" },
    15: { estado: "Sólido", fusao: "44°C", ebulicao: "280°C", eletronegatividade: "2.19", uso: "Fertilizantes", descoberto: "Brand" },
    16: { estado: "Sólido", fusao: "115°C", ebulicao: "445°C", eletronegatividade: "2.58", uso: "Ácido sulfúrico", descoberto: "Antiguidade" },
    17: { estado: "Gasoso", fusao: "-101°C", ebulicao: "-34°C", eletronegatividade: "3.16", uso: "Desinfetante", descoberto: "Scheele" },
    18: { estado: "Gasoso", fusao: "-189°C", ebulicao: "-186°C", eletronegatividade: "-", uso: "Lâmpadas", descoberto: "Ramsay" },

    19: { estado: "Sólido", fusao: "63.5°C", ebulicao: "759°C", eletronegatividade: "0.82", uso: "Fertilizantes", descoberto: "Davy" },
    20: { estado: "Sólido", fusao: "842°C", ebulicao: "1484°C", eletronegatividade: "1.00", uso: "Cimento", descoberto: "Davy" },
    21: { estado: "Sólido", fusao: "1541°C", ebulicao: "2836°C", eletronegatividade: "1.36", uso: "Ligas metálicas", descoberto: "Nilson" },
    22: { estado: "Sólido", fusao: "1668°C", ebulicao: "3287°C", eletronegatividade: "1.54", uso: "Aeronáutica", descoberto: "Klaproth" },
    23: { estado: "Sólido", fusao: "1910°C", ebulicao: "3407°C", eletronegatividade: "1.63", uso: "Ligas aço", descoberto: "Del Rio" },
    24: { estado: "Sólido", fusao: "1907°C", ebulicao: "2671°C", eletronegatividade: "1.66", uso: "Aço inox", descoberto: "Vauquelin" },
    25: { estado: "Sólido", fusao: "1246°C", ebulicao: "2061°C", eletronegatividade: "1.55", uso: "Aço", descoberto: "Gahn" },
    26: { estado: "Sólido", fusao: "1538°C", ebulicao: "2862°C", eletronegatividade: "1.83", uso: "Construção", descoberto: "Antiguidade" },
    27: { estado: "Sólido", fusao: "1495°C", ebulicao: "2927°C", eletronegatividade: "1.88", uso: "Ímãs", descoberto: "Brandt" },
    28: { estado: "Sólido", fusao: "1455°C", ebulicao: "2913°C", eletronegatividade: "1.91", uso: "Moedas", descoberto: "Cronstedt" },
    29: { estado: "Sólido", fusao: "1085°C", ebulicao: "2562°C", eletronegatividade: "1.90", uso: "Fios elétricos", descoberto: "Antiguidade" },
    30: { estado: "Sólido", fusao: "419°C", ebulicao: "907°C", eletronegatividade: "1.65", uso: "Galvanização", descoberto: "Antiguidade" },

    31: { estado: "Sólido", fusao: "29°C", ebulicao: "2204°C", eletronegatividade: "1.81", uso: "Eletrônicos", descoberto: "Boisbaudran" },
    32: { estado: "Sólido", fusao: "938°C", ebulicao: "2833°C", eletronegatividade: "2.01", uso: "Semicondutores", descoberto: "Winkler" },
    33: { estado: "Sólido", fusao: "817°C", ebulicao: "614°C", eletronegatividade: "2.18", uso: "Veneno e ligas", descoberto: "Albertus Magnus" },
    34: { estado: "Sólido", fusao: "221°C", ebulicao: "685°C", eletronegatividade: "2.55", uso: "Eletrônicos", descoberto: "Berzelius" },
    35: { estado: "Líquido", fusao: "-7°C", ebulicao: "59°C", eletronegatividade: "2.96", uso: "Desinfetante", descoberto: "Balard" },
    36: { estado: "Gasoso", fusao: "-157°C", ebulicao: "-153°C", eletronegatividade: "-", uso: "Lâmpadas", descoberto: "Ramsay" },

    37: { estado: "Sólido", fusao: "39°C", ebulicao: "688°C", eletronegatividade: "0.82", uso: "Pesquisa", descoberto: "Bunsen" },
    38: { estado: "Sólido", fusao: "777°C", ebulicao: "1382°C", eletronegatividade: "0.95", uso: "Fogos", descoberto: "Crawford" },
    39: { estado: "Sólido", fusao: "1526°C", ebulicao: "3336°C", eletronegatividade: "1.22", uso: "LEDs", descoberto: "Gadolin" },
    40: { estado: "Sólido", fusao: "1855°C", ebulicao: "4409°C", eletronegatividade: "1.33", uso: "Reatores", descoberto: "Klaproth" },
    41: { estado: "Sólido", fusao: "2477°C", ebulicao: "4744°C", eletronegatividade: "1.6", uso: "Ligas", descoberto: "Hatchett" },
    42: { estado: "Sólido", fusao: "2623°C", ebulicao: "4639°C", eletronegatividade: "2.16", uso: "Aço", descoberto: "Scheele" },
    43: { estado: "Sólido", fusao: "2157°C", ebulicao: "4265°C", eletronegatividade: "1.9", uso: "Medicina nuclear", descoberto: "Perrier" },
    44: { estado: "Sólido", fusao: "2334°C", ebulicao: "4150°C", eletronegatividade: "2.2", uso: "Catalisadores", descoberto: "Klaus" },
    45: { estado: "Sólido", fusao: "1964°C", ebulicao: "3695°C", eletronegatividade: "2.28", uso: "Catalisador", descoberto: "Wollaston" },
    46: { estado: "Sólido", fusao: "1555°C", ebulicao: "2963°C", eletronegatividade: "2.20", uso: "Catalisadores", descoberto: "Wollaston" },
    47: { estado: "Sólido", fusao: "962°C", ebulicao: "2162°C", eletronegatividade: "1.93", uso: "Joias", descoberto: "Antiguidade" },
    48: { estado: "Sólido", fusao: "321°C", ebulicao: "767°C", eletronegatividade: "1.69", uso: "Baterias", descoberto: "Stromeyer" },

    49: { estado: "Sólido", fusao: "157°C", ebulicao: "2072°C", eletronegatividade: "1.78", uso: "Telas", descoberto: "Reich" },
    50: { estado: "Sólido", fusao: "232°C", ebulicao: "2602°C", eletronegatividade: "1.96", uso: "Solda", descoberto: "Antiguidade" },
    51: { estado: "Sólido", fusao: "630°C", ebulicao: "1587°C", eletronegatividade: "2.05", uso: "Ligas", descoberto: "Thénard" },
    52: { estado: "Sólido", fusao: "450°C", ebulicao: "988°C", eletronegatividade: "2.1", uso: "Ligas", descoberto: "Müller" },
    53: { estado: "Sólido", fusao: "114°C", ebulicao: "184°C", eletronegatividade: "2.66", uso: "Antisséptico", descoberto: "Courtois" },
    54: { estado: "Gasoso", fusao: "-111°C", ebulicao: "-108°C", eletronegatividade: "-", uso: "Lâmpadas", descoberto: "Ramsay" },

    55: { estado: "Sólido", fusao: "28°C", ebulicao: "671°C", eletronegatividade: "0.79", uso: "Relógios atômicos", descoberto: "Bunsen" },
    56: { estado: "Sólido", fusao: "727°C", ebulicao: "1897°C", eletronegatividade: "0.89", uso: "Fogos", descoberto: "Davy" },

    57: { estado: "Sólido", fusao: "920°C", ebulicao: "3464°C", eletronegatividade: "1.1", uso: "Lentes", descoberto: "Mosander" },
    58: { estado: "Sólido", fusao: "795°C", ebulicao: "3443°C", eletronegatividade: "1.12", uso: "Catalisador", descoberto: "Berzelius" },
    59: { estado: "Sólido", fusao: "935°C", ebulicao: "3520°C", eletronegatividade: "1.13", uso: "Ímãs", descoberto: "Mosander" },
    60: { estado: "Sólido", fusao: "1024°C", ebulicao: "3074°C", eletronegatividade: "1.14", uso: "Ímãs", descoberto: "Mosander" },
    61: { estado: "Sólido", fusao: "1042°C", ebulicao: "3000°C", eletronegatividade: "1.13", uso: "Pesquisa nuclear", descoberto: "Marinsky" },
    62: { estado: "Sólido", fusao: "1072°C", ebulicao: "1900°C", eletronegatividade: "1.17", uso: "Ímãs", descoberto: "Boisbaudran" },
    63: { estado: "Sólido", fusao: "822°C", ebulicao: "1529°C", eletronegatividade: "1.2", uso: "Telas", descoberto: "Demarçay" },
    64: { estado: "Sólido", fusao: "1312°C", ebulicao: "3000°C", eletronegatividade: "1.2", uso: "Ressonância magnética", descoberto: "Marignac" },
    65: { estado: "Sólido", fusao: "1356°C", ebulicao: "3230°C", eletronegatividade: "1.1", uso: "Ímãs", descoberto: "Mosander" },
    66: { estado: "Sólido", fusao: "1412°C", ebulicao: "2567°C", eletronegatividade: "1.22", uso: "Laser", descoberto: "Mosander" },
    67: { estado: "Sólido", fusao: "1474°C", ebulicao: "2700°C", eletronegatividade: "1.23", uso: "Ímãs", descoberto: "Cleve" },
    68: { estado: "Sólido", fusao: "1529°C", ebulicao: "2868°C", eletronegatividade: "1.24", uso: "Laser", descoberto: "Nilson" },
    69: { estado: "Sólido", fusao: "1545°C", ebulicao: "1950°C", eletronegatividade: "1.25", uso: "Laser", descoberto: "Cleve" },
    70: { estado: "Sólido", fusao: "824°C", ebulicao: "1196°C", eletronegatividade: "1.1", uso: "Ligas", descoberto: "Marignac" },
    71: { estado: "Sólido", fusao: "1663°C", ebulicao: "3402°C", eletronegatividade: "1.27", uso: "Catalisador", descoberto: "Urbain" },

    72: { estado: "Sólido", fusao: "2233°C", ebulicao: "4603°C", eletronegatividade: "1.3", uso: "Ligas", descoberto: "Coster" },
    73: { estado: "Sólido", fusao: "3017°C", ebulicao: "5458°C", eletronegatividade: "1.5", uso: "Eletrônica", descoberto: "Ekeberg" },
    74: { estado: "Sólido", fusao: "3422°C", ebulicao: "5555°C", eletronegatividade: "2.36", uso: "Filamentos", descoberto: "Scheele" },
    75: { estado: "Sólido", fusao: "3186°C", ebulicao: "5596°C", eletronegatividade: "1.9", uso: "Ligas", descoberto: "Noddack" },
    76: { estado: "Sólido", fusao: "3033°C", ebulicao: "5012°C", eletronegatividade: "2.2", uso: "Ligas duras", descoberto: "Tennant" },
    77: { estado: "Sólido", fusao: "2446°C", ebulicao: "4428°C", eletronegatividade: "2.20", uso: "Velas", descoberto: "Tennant" },
    78: { estado: "Sólido", fusao: "1768°C", ebulicao: "3825°C", eletronegatividade: "2.28", uso: "Catalisador", descoberto: "Ulloa" },
    79: { estado: "Sólido", fusao: "1064°C", ebulicao: "2856°C", eletronegatividade: "2.54", uso: "Joias", descoberto: "Antiguidade" },
    80: { estado: "Líquido", fusao: "-38°C", ebulicao: "356°C", eletronegatividade: "2.00", uso: "Termômetros", descoberto: "Antiguidade" },
    81: { estado: "Sólido", fusao: "304°C", ebulicao: "1473°C", eletronegatividade: "1.62", uso: "Eletrônica", descoberto: "Crookes" },
    82: { estado: "Sólido", fusao: "327°C", ebulicao: "1749°C", eletronegatividade: "2.33", uso: "Baterias", descoberto: "Antiguidade" },
    83: { estado: "Sólido", fusao: "271°C", ebulicao: "1564°C", eletronegatividade: "2.02", uso: "Medicamentos", descoberto: "Geoffroy" },
    84: { estado: "Sólido", fusao: "254°C", ebulicao: "962°C", eletronegatividade: "2.0", uso: "Pesquisa", descoberto: "Curie" },
    85: { estado: "Sólido", fusao: "302°C", ebulicao: "337°C", eletronegatividade: "2.2", uso: "Pesquisa", descoberto: "Corson" },
    86: { estado: "Gasoso", fusao: "-71°C", ebulicao: "-62°C", eletronegatividade: "-", uso: "Radioterapia", descoberto: "Dorn" },

    87: { estado: "Sólido", fusao: "27°C", ebulicao: "677°C", eletronegatividade: "0.7", uso: "Pesquisa", descoberto: "Perey" },
    88: { estado: "Sólido", fusao: "700°C", ebulicao: "1737°C", eletronegatividade: "0.9", uso: "Pesquisa nuclear", descoberto: "Curie" },
    89: { estado: "Sólido", fusao: "1050°C", ebulicao: "3200°C", eletronegatividade: "1.1", uso: "Pesquisa", descoberto: "Debierne" },
    90: { estado: "Sólido", fusao: "1750°C", ebulicao: "4788°C", eletronegatividade: "1.3", uso: "Combustível nuclear", descoberto: "Berzelius" },
    91: { estado: "Sólido", fusao: "1572°C", ebulicao: "4000°C", eletronegatividade: "1.5", uso: "Pesquisa", descoberto: "Hahn" },
    92: { estado: "Sólido", fusao: "1135°C", ebulicao: "4131°C", eletronegatividade: "1.38", uso: "Energia nuclear", descoberto: "Klaproth" },
    93: { estado: "Sólido", fusao: "644°C", ebulicao: "3902°C", eletronegatividade: "1.36", uso: "Reatores nucleares", descoberto: "McMillan" },
    94: { estado: "Sólido", fusao: "639°C", ebulicao: "3235°C", eletronegatividade: "1.28", uso: "Armas e energia nuclear", descoberto: "Seaborg" },
    95: { estado: "Sólido", fusao: "1176°C", ebulicao: "2607°C", eletronegatividade: "1.3", uso: "Detectores", descoberto: "Seaborg" },
    96: { estado: "Sólido", fusao: "1345°C", ebulicao: "3110°C", eletronegatividade: "1.3", uso: "Pesquisa", descoberto: "Seaborg" },
    97: { estado: "Sólido", fusao: "986°C", ebulicao: "2627°C", eletronegatividade: "1.3", uso: "Pesquisa", descoberto: "Seaborg" },
    98: { estado: "Sólido", fusao: "900°C", ebulicao: "1470°C", eletronegatividade: "1.3", uso: "Pesquisa", descoberto: "Seaborg" },
    99: { estado: "Sólido", fusao: "860°C", ebulicao: "996°C", eletronegatividade: "1.3", uso: "Pesquisa", descoberto: "Ghiorso" },
    100: { estado: "Sólido", fusao: "1527°C", ebulicao: "-", eletronegatividade: "1.3", uso: "Pesquisa", descoberto: "Ghiorso" },
    101: { estado: "Sólido", fusao: "827°C", ebulicao: "-", eletronegatividade: "1.3", uso: "Pesquisa", descoberto: "Ghiorso" },
    102: { estado: "Sólido", fusao: "827°C", ebulicao: "-", eletronegatividade: "1.3", uso: "Pesquisa", descoberto: "Ghiorso" },
    103: { estado: "Sólido", fusao: "1627°C", ebulicao: "-", eletronegatividade: "1.3", uso: "Pesquisa", descoberto: "Ghiorso" },

    104: { estado: "Sólido", fusao: "2100°C", ebulicao: "-", eletronegatividade: "-", uso: "Pesquisa", descoberto: "Flerov" },
    105: { estado: "Sólido", fusao: "-", ebulicao: "-", eletronegatividade: "-", uso: "Pesquisa", descoberto: "Flerov" },
    106: { estado: "Sólido", fusao: "-", ebulicao: "-", eletronegatividade: "-", uso: "Pesquisa", descoberto: "Berkeley" },
    107: { estado: "Sólido", fusao: "-", ebulicao: "-", eletronegatividade: "-", uso: "Pesquisa", descoberto: "GSI" },
    108: { estado: "Sólido", fusao: "-", ebulicao: "-", eletronegatividade: "-", uso: "Pesquisa", descoberto: "GSI" },
    109: { estado: "Sólido", fusao: "-", ebulicao: "-", eletronegatividade: "-", uso: "Pesquisa", descoberto: "GSI" },
    110: { estado: "Sólido", fusao: "-", ebulicao: "-", eletronegatividade: "-", uso: "Pesquisa", descoberto: "GSI" },
    111: { estado: "Sólido", fusao: "-", ebulicao: "-", eletronegatividade: "-", uso: "Pesquisa", descoberto: "GSI" },
    112: { estado: "Sólido", fusao: "-", ebulicao: "-", eletronegatividade: "-", uso: "Pesquisa", descoberto: "GSI" },
    113: { estado: "Sólido", fusao: "-", ebulicao: "-", eletronegatividade: "-", uso: "Pesquisa", descoberto: "RIKEN" },
    114: { estado: "Sólido", fusao: "-", ebulicao: "-", eletronegatividade: "-", uso: "Pesquisa", descoberto: "Dubna" },
    115: { estado: "Sólido", fusao: "-", ebulicao: "-", eletronegatividade: "-", uso: "Pesquisa", descoberto: "Dubna" },
    116: { estado: "Sólido", fusao: "-", ebulicao: "-", eletronegatividade: "-", uso: "Pesquisa", descoberto: "Dubna" },
    117: { estado: "Sólido", fusao: "-", ebulicao: "-", eletronegatividade: "-", uso: "Pesquisa", descoberto: "Dubna" },
    118: { estado: "Gasoso", fusao: "-", ebulicao: "-", eletronegatividade: "-", uso: "Pesquisa", descoberto: "Dubna" }

}

