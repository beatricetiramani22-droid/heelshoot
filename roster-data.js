// HEELSHOOT — elenco condiviso tra roster e profili.
const wweImage =
  "https://www.wwe.com/f/styles/talent_champion_lg/public/";

const rawRoster = [
  [
    "Akira Tozawa",
    "attivo",
    "2026/07/Akira_Tozawa_PROFILE.png"
  ],
  [
    "Angelo Dawkins",
    "ferito",
    "2026/07/PROFITS_05042026RW_5024_Profile.png"
  ],
  [
    "Asuka",
    "inattivo",
    "2026/02/Asuka_PROFILE.png"
  ],
  [
    "Teoria di Austin",
    "attivo",
    "2026/01/Austen_Theory_profile.png"
  ],
  [
    "Bayley",
    "attivo",
    "2025/11/Bayley_PROFILE.png"
  ],
  [
    "Becky Lynch",
    "attivo",
    "2026/07/BeckyLynch_05232026_CN_00288_PROFILE.png"
  ],
  [
    "Big Cass",
    "attivo",
    "2026/08/Big_Cass_PROFILE.png"
  ],
  [
    "Bravo Americano",
    "attivo",
    "2026/02/Los_Americanos_PROFILE.png"
  ],
  [
    "Bron Breaker",
    "attivo",
    "2026/11/Bron_Breakker_Profile.png"
  ],
  [
    "Bronco Nima",
    "attivo",
    "2026/12/bronco_PROFILE.png"
  ],
  [
    "Carmelo Hayes",
    "attivo",
    "2026/11/Melo_11162026MM_16319_Profile.png"
  ],
  [
    "Chad Gable",
    "attivo",
    "2026/07/Chad_06292026ca_091_PROFILE_0.png"
  ],
  [
    "Cruz Del Toro",
    "attivo",
    "2026/07/Cruz_Del_Toro_05302026EG_0021_Profile.png"
  ],
  [
    "Cruz Montana",
    "attivo",
    "2026/11/Cruz_11162026MM_16262_Profile.png"
  ],
  [
    "Dominik Mysterio",
    "attivo",
    "2026/09/dommysterio_PROFILE.png"
  ],
  [
    "Dragon Lee",
    "attivo",
    "all/2023/04/DragonLee_PROFILE--1f4a6234a174e11bd6c26fda0292e73f.png"
  ],
  [
    "El Grande Americano",
    "attivo",
    "2026/10/elgrande_Americano_PROFILE.png"
  ],
  [
    "Ethan Page",
    "attivo",
    "2026/11/EthanPage_11022026RW_2300_Profile.png"
  ],
  [
    "Ivy Nile",
    "attivo",
    "2026/03/Ivy_Nile_PROFILE.png"
  ],
  [
    "IYO SKY",
    "attivo",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHu-OllnLgY0NZcO44jT_wITzFRECWXqXK42UoS6diEg&s=10"
  ],
  [
    "Jacob Fatu",
    "attivo",
    "2026/12/Jacubfatu_PROFILE.png"
  ],
  [
    "Jaida Parker",
    "attivo",
    "2026/12/jaida_PROFILE.png"
  ],
  [
    "JD McDonagh",
    "attivo",
    "2026/08/JD_PROFILE.png"
  ],
  [
    "Je'Von Evans",
    "attivo",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrcff1aOnj-Hgkt8Qspzuaae2-H-y_IA7ynB4X7_H5nQ&s=10"
  ],
  [
    "Jey Uso",
    "attivo",
    "2026/12/jeyuso_PROFILE.png"
  ],
  [
    "Jimmy Uso",
    "attivo",
    "2026/05/Jimmy_Uso_PROFILE.png"
  ],
  [
    "Joe Hendry",
    "attivo",
    "2026/04/Joe_Hendry_PROFILE.png"
  ],
  [
    "LA Knight",
    "attivo",
    "2026/05/LA_Kniggt_PROFILE.png"
  ],
  [
    "Liv Morgan",
    "attivo",
    "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/b0816407-a1dd-41ef-b9a7-c127be3b0915/dlctwoz-5624bbfd-db2e-4697-8d62-a5f5a3494ae1.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBk MTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi9iMDgxNjQwNy1hMWRkLTQxZWYtYjlhNy1jMTI3YmUzYjA5MTUvZGxjdHdvei01NjI0YmJmZC1kYjJlLTQ2OTctOGQ2Mi1hNWY1YTM0OTRhZTEucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.6jOePK2zUKy-kNr5c5ME_sHW5CrXVxUzRlcKcoIpVUU"
  ],
  [
    "Logan Paul",
    "ferito",
    "all/2022/07/Logan_Paul_PROFILE--479a7c8503950ea02f1b6f2819b79f81.png"
  ],
  [
    "Lola Vice",
    "attivo",
    "2026/06/Loyla_07132025ca_071_Profile.png"
  ],
  [
    "Lucien Price",
    "attivo",
    "2026/11/Lucien_Price_PROFILE.png"
  ],
  [
    "Lyra Valkyria",
    "attivo",
    "2026/07/Lyra_PROFILE.png"
  ],
  [
    "Maxxine Dupri",
    "attivo",
    "2026/08/Maxxine_PROFILE.png"
  ],
  [
    "Montez Ford",
    "ferito",
    "2026/07/PROFITS_05042026RW_4936_Profile.png"
  ],
  [
    "Nattie",
    "attivo",
    "2026/02/Nattie_PROFILE.png"
  ],
  [
    "Oba Femi",
    "attivo",
    "2026/05/Oba_Femi_PROFILE.png"
  ],
  [
    "Otis",
    "attivo",
    "2026/08/Otis_PROFILE.png"
  ],
  [
    "Penta",
    "attivo",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnOKnsI5NUxHeAGFjnIlRK5U4eido83sRoP7hFbxNUWw&s=10"
  ],
  [
    "Raquel Rodriguez",
    "attivo",
    "2026/11/RAQUEL_07272026sb_0032_notitle_Profile.png"
  ],
  [
    "Rayo Americano",
    "attivo",
    "2025/10/rayo_profile.png"
  ],
  [
    "Rey Mysterio",
    "attivo",
    "all/2025/02/Rey_Mysterio_Profile--4fedfa691c9ac3c8938c953a1fb0a8bd.png"
  ],
  [
    "Roman Reigns",
    "attivo",
    ""
  ],
  [
    "Roxanne Perez",
    "attivo",
    "2026/08/Roxanne_Perez_PROFILE.png"
  ],
  [
    "Royce Keys",
    "attivo",
    "2026/12/roycekeys_PROFILE.png"
  ],
  [
    "Rusev",
    "attivo",
    "all/2025/04/Rusev_04212025rf_098_Profile--86d07e43e6fa49c789ee40bb7ec05827.png"
  ],
  [
    "Seth Rollins",
    "attivo",
    "2026/05/SETH_ROLLINS_04132026sb_0095_Profile.png"
  ],
  [
    "Sol Ruca",
    "attivo",
    "2026/07/Sol_Ruca_PROFILE-3.png"
  ],
  [
    "Solo Sikoa",
    "attivo",
    "all/2025/06/SOLO_10042024ej_00384_Profile--ae796f2b5c5a8c408ec3e09dc5b3bad3.png"
  ],
  [
    "Stephanie Vaquer",
    "attivo",
    "all/2024/10/StephanieVaquer_09242024AK_1145_Profile--088352bcc50c017c1708e7d67850ccd0.png"
  ]
];

const smackdownRoster = [
  [
    "Brie Bella",
    "ferito",
    "2026/03/Bella_03202026ca_030_Profile.png"
  ],
  [
    "Charlotte Flair",
    "attivo",
    "2025/11/Charlotte_Profile.png"
  ],
  [
    "Tatum Paxley",
    "attivo",
    "2026/02/Tatum-Paxley_12092025MP_0022_profile.png"
  ],
  [
    "Angelo",
    "attivo",
    ""
  ],
  [
    "Assioma",
    "attivo",
    ""
  ],
  [
    "Barone Corbin",
    "attivo",
    ""
  ],
  [
    "Berto",
    "attivo",
    ""
  ],
  [
    "CM Punk",
    "attivo",
    ""
  ],
  [
    "Cody Rhodes",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/06/CODY_RHODES_PROFILE.png"
  ],
  [
    "Damian Priest",
    "attivo",
    ""
  ],
  [
    "Danhausen",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/03/Danhausen_PROFILE.png"
  ],
  [
    "Drew McIntyre",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/all/2021/09/Drew_Mcintyre_Profile--aca391095fe74e721e098cadc93571d3.png"
  ],
  [
    "Elton Prince",
    "ferito",
    ""
  ],
  [
    "Erik",
    "attivo",
    ""
  ],
  [
    "Finn Balor",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/07/Finn_07102026MM_25382_Profile.png"
  ],
  [
    "Gunther",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/02/GUNTHER_07122025gd_0142_Profile.png"
  ],
  [
    "Ivar",
    "attivo",
    ""
  ],
  [
    "Johnny Gargano",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/all/2024/03/Johnny_Gargano_PROFILE--a87f51a0e83fbba0e9c709ccee977fdd.png"
  ],
  [
    "Kevin Owens",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/08/KevinOwens_PROFILE.png"
  ],
  [
    "Kit Wilson",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/02/KitWilson_11072025ak_0140_Profile.png"
  ],
  [
    "Kyoki",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/11/kyoki_PROFILE.png"
  ],
  [
    "Matt Cardona",
    "ferito",
    ""
  ],
  [
    "The Miz",
    "attivo",
    ""
  ],
  [
    "Nathan Frazer",
    "attivo",
    ""
  ],
  [
    "R-Truth",
    "attivo",
    ""
  ],
  [
    "Randy Orton",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/all/2024/03/Randy_Orton_11272023rf_071_Profile--9f48e983c9e721c0a5659fc639f1c14a.png"
  ],
  [
    "Rey Fenix",
    "attivo",
    ""
  ],
  [
    "Ricky Saints",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/07/Ricky-Saints_05142026RF_0880_Profile.png"
  ],
  [
    "Sami Zayn",
    "attivo",
    "https://www.thesmackdownhotel.com/images/wrestling/wrestlers/full-body/sami-zayn.png"
  ],
  [
    "Shinsuke Nakamura",
    "attivo",
    ""
  ],
  [
    "Talla Tonga",
    "attivo",
    ""
  ],
  [
    "Tama Tonga",
    "attivo",
    ""
  ],
  [
    "Trick Williams",
    "attivo",
    ""
  ],
  [
    "B-Fab",
    "attivo",
    ""
  ],
  [
    "Bianca Belair",
    "inattivo",
    ""
  ],
  [
    "Blake Monroe",
    "attivo",
    ""
  ],
  [
    "Candice LeRae",
    "attivo",
    ""
  ],
  [
    "Verde Chelsea",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/all/2025/06/CHELSEA_01102025ej_00647_Profile--fc1f8351757c9acea0e887bfcf97d58c.png"
  ],
  [
    "Fallon Henley",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/07/Fallon-Henley_05082026MP_0027_Profile.png"
  ],
  [
    "Giulia",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/07/Giulia_06122026MM_24832_PROFILE.png"
  ],
  [
    "Jade Cargill",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/09/jadecargill_PROFILE.png"
  ],
  [
    "Jacy ​​Jayne",
    "attivo",
    ""
  ],
  [
    "Jordynne Grace",
    "inattivo",
    ""
  ],
  [
    "Kiana James",
    "attivo",
    ""
  ],
  [
    "Lainey Reid",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/07/LaIney-Reid_05082026MP_0068_Profile.png"
  ],
  [
    "Legenda delle ciglia",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/all/2025/03/LashLegend_02012025ak_14937_profile--b1c7bc0830c837359da71a960b830209.png"
  ],
  [
    "Michin",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/11/Michin_PROFILE%202.png"
  ],
  [
    "Naomi",
    "inattivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2025/08/Naomi_04042025ca_0032_Profile.png"
  ],
  [
    "Nia Jax",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/08/Nia_Jax_PROFILE.png"
  ],
  [
    "Paige",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/07/paige_PROFILE.png"
  ],
  [
    "Piper Niven",
    "ferito",
    ""
  ],
  [
    "Rhea Ripley",
    "ferito",
    ""
  ],
  [
    "Tiffany Stratton",
    "attivo",
    "https://www.thesmackdownhotel.com/images/wrestling/wrestlers/full-body/tiffany-stratton.png"
  ],
  [
    "Alexa Bliss",
    "ferito",
    "2026/10/Alexa_Bliss_profile.png"
  ]
];

funzione athleteSlug(name) {
  restituisci name.normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/['']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}


const nxtRoster = [
  [
    "Brad Baylor",
    "attivo",
    ""
  ],
  [
    "Brooks Jensen",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/07/Brooks_Jensen_PROFILE.png"
  ],
  [
    "Channing Stacks Lorenzo",
    "attivo",
    ""
  ],
  [
    "Charlie Dempsey",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/05/Charlie_Dempsey_PROFILE.png"
  ],
  [
    "Cutler James",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/all/2025/04/Cutler-James_03182025MP_0014_Profile--9a0e105835468fea5f342ebba1c422a6.png"
  ],
  [
    "Dion Lennox",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2025/12/Dion-Lennox_03182025MP_0010_Profile.png"
  ],
  [
    "Dorian Van Dux",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/09/DorianVanDux_PROFILE.png"
  ],
  [
    "EK Prosper",
    "attivo",
    ""
  ],
  [
    "Elio LeFleur",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/03/Elio-Lefleur_02242026MP_2480_Profile.png"
  ],
  [
    "Grayson Waller",
    "attivo",
    ""
  ],
  [
    "Hank Walker",
    "attivo",
    ""
  ],
  [
    "Jackson Drake",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/09/Jackson-Drake_09012026MP_0090_PROFILE.png"
  ],
  [
    "Josh Briggs",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/all/2025/04/Josh_Briggs_PROFILE--1d2eb377803cab22377ffb4663ac3ceb.png"
  ],
  [
    "Kale Dixon",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/07/Kale-Dixon_05192026MP_068_Profile.png"
  ],
  [
    "Lexis King",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/04/lexis_king_PROFILE.png"
  ],
  [
    "Myles Borne",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/all/2025/05/Myles_Borne_Profile--f79f37896292d97128949956f6a4e040.png"
  ],
  [
    "Naraku",
    "attivo",
    ""
  ],
  [
    "Niko Vance",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/07/Niko-Vance_05052026CK_4820_Profile.png"
  ],
  [
    "Noam Dar",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/05/Noam_Dar_PROFILE.png"
  ],
  [
    "Osiride Grifone",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/all/2025/04/Osiris-Griffin_03182025MP_0016_Profile--c415f9efddd3b3880c05ad369582f19d.png"
  ],
  [
    "Ricky Smokes",
    "attivo",
    ""
  ],
  [
    "Romeo Moreno",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/09/Romeo_Moreno_PROFILE.png"
  ],
  [
    "Saquon Shugars",
    "attivo",
    ""
  ],
  [
    "Sean Legacy",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/01/Sean_Legacy_profile.png"
  ],
  [
    "Shawn Spears",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/07/Shawn_Spears_PROFILE.png"
  ],
  [
    "Shiloh Hill",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/03/shiloh_hill_PROFILE.png"
  ],
  [
    "Registro del serbatoio",
    "attivo",
    ""
  ],
  [
    "Tavion Heights",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/all/2024/07/Tavion_Heights_PROFILE--4badfe17d2f5af5d25dac84c319871ff.png"
  ],
  [
    "Tony D'Angelo",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/04/tony_dangelo_PROFILE%202.png"
  ],
  [
    "Tristan Angels",
    "attivo",
    ""
  ],
  [
    "Uriah Connors",
    "attivo",
    ""
  ],
  [
    "Zilla Fatu",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/08/ZillaFatu_PROFILE.png"
  ],
  [
    "Arianna Grace",
    "attivo",
    ""
  ],
  [
    "Izzi Dame",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/12/izzidame_PROFILE.png"
  ],
  [
    "Kali Armstrong",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/07/Kali-Armstrong_06092026CK_05692_Profile.png"
  ],
  [
    "Karmen Petrovic",
    "attivo",
    ""
  ],
  [
    "Kelani Jordan",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/09/Kelani-Jordan_09012026MP_0009_Profile.png"
  ],
  [
    "Kendal Grey",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/03/Kendal_Grey_PROFILE.png"
  ],
  [
    "Layla Diggs",
    "ferito",
    ""
  ],
  [
    "Lizzy Rain",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/05/Lizzy-Rain_04142026CK_0421_Profile.png"
  ],
  [
    "Myka Lockwood",
    "attivo",
    ""
  ],
  [
    "Nikkita Lyons",
    "attivo",
    ""
  ],
  [
    "Reina Volcan",
    "attivo",
    ""
  ],
  [
    "Skylar Raye",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/01/Skylar-Raye_11112025MP_0083_Profile.png"
  ],
  [
    "Thea Hail",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/12/Thea-Hail_12012026CK_000682_PROFILE.png"
  ],
  [
    "Wren Sinclair",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/08/Wren-Sinclair_01212025BR_5800_Profile.png"
  ],
  [
    "Zaria",
    "attivo",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/05/Zaria_02102026MP_1038_Profile.png"
  ]
];
const aewRoster = [
  [
    "AR Fox",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/A_yp0H2CGvV6bvagUmM0FtcxpkDzkgcT1UTXU4iw_gs/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMDgvMjEvYTgzZjcwZjEtYTk4NC00ZTgxLWE4MTYtYjcwYWYxNzM0NjI3LmpwZw.jpg"
  ],
  [
    "Aaron Solo",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/iVBslg1n0e-sPcNNNL7xeJhOTkFHha1L6FW3mK8VYNo/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMDgvMjQvZTNkNzUxYmItZWQzNy00ZmRiLTkyZjQtOGYwNDdkNTJkMTA5LmpwZw.jpg"
  ],
  [
    "Ace Austin",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/AquxFf2b3xq2b9cbus6anMgtFJGMB9VUsNZBuXnoc74/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTMvOTI5ZDgyZDYtM2E4ZS00ZTM3LWI4YjItZTM3YWYxZjlhZTI5LmpwZw.jpg"
  ],
  [
    "Azione Andretti",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/BHGDJls0qHokk3_gVv9IitH61HlGvnWw6lgAmwcvhUo/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMDgvMjQvNmY1NzgxODMtNjZkYi00MmUxLWJlZjgtMzE1ZDMxMjBjY2ZjLmpwZw.jpg"
  ],
  [
    "Adam Cole",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/varcpjRAzB4_7ou-JUbA6qjKQQFHvgrXCSg0ZXF8Zsg/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvNTliMTFlOGQtNWI0OS00MDQxLWI0ZjItODMwZGY1OTFiODg0LmpwZw.jpg"
  ],
  [
    "Adam Page",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/8LWeC9shwGi4wDsxKGD__O8_1ROZD1NCQKVJzMYffHY/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMDgvMjQvMzQ0NWI5YTYtM2Y5Mi00OTA4LTg0NzgtZjE3MTZjOWIxMDJlLmpwZw.jpg"
  ],
  [
    "Adam Copeland",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/uqjlcwTQv55faZOHpltgs1aur6KE6EuaUVxIS8zOopk/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMDkvMjUvZGEwMThlZDktMDgwNC00MmY3LTgzMGItYTRjNWRhN2Y0NjAxLmpwZw.jpg"
  ],
  [
    "Alec Price",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/8CyBDUaPowAo2zZMiOrhegJWWXAf4qw4pvPGBkhKy60/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMDgvMjEvOWY3MmMzYmEtZmRhNi00MDE1LWEyMGItOWE2OTNiYmFlNjU1LmpwZw.jpg"
  ],
  [
    "Alex Reynolds",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/C1_Hk9x-blS7-DBlST1I6N-dvXZDf7sDVKSIP07plvo/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvNzY4OWNlYWUtOTk1Yi00MGZlLTg0MGYtMDQwYTE0M2E0NTE3LmpwZw.jpg"
  ],
  [
    "Alex Shelley",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/mF2ynvgbb_Gh07HpAPzYmRU2s7_l2C8Ta9XwEWbCu4Y/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvZGZjNzI1OTItNzk1OC00NmNiLThhMmMtMDVjZGZlZTZiN2EwLmpwZw.jpg"
  ],
  [
    "Alex Windsor",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/af9IDowx1JpPI-rIMDabAceMD_tR-NthN5yLbpLHJL8/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvMDgwMTZmYTYtNmEzYS00YjFkLTg5NjYtOTNhOWQ0OWE2NTk2LmpwZw.jpg"
  ],
  [
    "Andrade El Idolo",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/EDp66OSIz4euhG_4GSnE6Mv0APKYowp-9ZBbmwDMGmE/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvOGIxMTU4YjctNTQ1OS00NWJhLThiMWUtYjIxM2FhODU5NjE4LmpwZw.jpg"
  ],
  [
    "Angelico",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/GvSjcmrfFb9oIG-LoWZMmK4PCE3CmlsEp43fSiP7ifs/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMDgvMjQvNWQzM2EyMmItZjg5MC00YTA2LTlkNWEtZWI1ZTQ1Yzk0NzFkLmpwZw.jpg"
  ],
  [
    "Angelo Parker",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/3V6O2unaxHawIjEzYygb0oXv8q7hCMBs3Azy1O-N_vo/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTkvZjYwOTc3NzEtMjUzYi00MjQ0LWJjMTQtZTRhNDg1NjIzOGRmLmpwZw.jpg"
  ],
  [
    "Anna Jay",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/0MR8pNOEh4Ud7b9fjm_uxBXxYwh12Z5aLwMFqvSOaIk/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvNGRjNGMwYzctYmI0My00NjY0LWFlYTYtYjc1NGQxOGJhYTdlLmpwZw.jpg"
  ],
  [
    "Anthony Bowens",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/-MvVI61SWHGcqkCa75CSeNeD8TDIRs25iom0gJxAHyg/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMDgvMjEvM2MzY2YwNWMtZGYzOS00MDFkLTgwZTktOTcxM2VhOGQ2MzE5LmpwZw.jpg"
  ],
  [
    "Anthony Ogogo",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/IHmZyCXtkDt1Mfta8v-JtPHbIBJD8qA4-Cs-pE5_F3g/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTkvMTg1ZTZkYWItNWM4NS00NmVmLWI5NTUtZjYyZjI3OTlmZmVlLmpwZw.jpg"
  ],
  [
    "Ariel Levy",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/X_ly6I8J7dCSR-7Ki3YkPjAwZDQs94GKYbnj5v7t25s/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTAvMjcvZmVlMzY2MjgtMzQ0NC00NTljLWJlYTgtOTlhNWMyZGU2NmNkLmpwZw.jpg"
  ],
  [
    "Ariya Daivari",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/JGe5hQsPt9gFs1CTFMbVvyxmj4wP_PFXcHRR2bYjazw/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvYTZhZWU0ODAtYzk3NC00YjA4LThjNDEtZDQyZjMyNzJmMmQwLmpwZw.jpg"
  ],
  [
    "Athena",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/TAP92Bkspj8xbeV6SU1sYw4I7zYZSxBFG6LwjVJOy30/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvZjc3MTk1OWUtYTBlZC00MDBhLWI5ODItMTY2MTU5MTRkOTgwLmpwZw.jpg"
  ],
  [
    "Austin Gunn",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/HuNLEzpzDYj41OW5cp0zHCvsegQaOmdyhKzp6v-OecI/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvY2RlZGYxYmEtNTM5My00M2NhLWIwZWUtMjM3ZmVjNzFmZGUzLmpwZw.jpg"
  ],
  [
    "Austin Creed",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/jWA8_3949V0MttqwJ_kR4zGaNKB1LOJJnJvblnLOxb0/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvNmUxNzE2MDgtNmVhOS00ZGI2LWE3ZWEtNjZjN2E5YWU0OTkwLmpwZw.jpg"
  ],
  [
    "Bandido",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/dH-xct8bu47DCSPKT_NWujux-ybum8PgDXrbytzJXgs/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvZTE2ZTA0NjktMjQ4NS00M2QxLWI5MTQtNGZiMmQyZDBlMjE1LmpwZw.jpg"
  ],
  [
    "Big Boom AJ",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/0T2ujoSOUpDTcalc0nmBxLFFT5iHCddJ_NEmY6L2l-s/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTkvNTM1YmRmOTYtOTQ2Yi00ZTEzLTk5M2YtZGI0ZjIzZTU4YjBjLmpwZw.jpg"
  ],
  [
    "Billy Gunn",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/Inxzj3jdSobRhtbUyt0K4qslvjcxvnc97g1qsukhS5A/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvYmNmODY5MGEtOTEyNS00MTI0LWFkYTMtOTliOGM4NjZmOGM1LmpwZw.jpg"
  ],
  [
    "Vescovo Kaun",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/eM6n2m2dgnR3IghIn5zonFCv1p8_4SB36ZoLHgQUazs/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvMGNmZmM4NjktMWE5NC00ZmJkLWFjYTQtOWJhYjI0NGYwMDQ4LmpwZw.jpg"
  ],
  [
    "Blake Christian",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/AqqSEbkEDMa6CooVt1IrIq110-f5GUEJKea3rJ5zz-Q/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvOThlOTE0NmMtNzM0Ni00ZmNjLWIyMWMtMDYzOGI5OTA1NDNjLmpwZw.jpg"
  ],
  [
    "Bobby Lashley",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/maV6nLN70DTirKlg6jh5FarrDvsb6KBi1sdOZGG12SY/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvYTNlNDE1NjMtMjIwMS00M2QxLTg3MzUtNjU3YTIzMDJjZDUwLmpwZw.jpg"
  ],
  [
    "Brandon Cutler",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/s97LRb9YE2P44VVrGfKBD0lwyj1mPa2lP8sMYSUAvTY/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTkvOGJhNTYyYTktNzIwNy00YjI3LWE4NTctNDI4MzY4NjY3NWE1LmpwZw.jpg"
  ],
  [
    "Brian Cage",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/UIjfokmbjeWdtpEunT9x2R0I7Doh_XJZclEA2YrreVQ/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvYzkxODIzMDItNjQ1NC00MWIxLTlmZmMtNmI3ZGE2MDY3NDgwLmpwZw.jpg"
  ],
  [
    "Britt Baker DMD",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/bdQpb218zQBBfEpv54YumN0MkIjx7YUv6VQWPz4vamU/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMDgvMjEvZDk0YTQ5MzQtNzc1NS00NmQxLTllOWUtN2VmMzZhMDk0ZWI5LmpwZw.jpg"
  ],
  [
    "Brody King",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/d1Gm2N9zc9dvUxD1adAMj_kur8JUFNaahLfRzRp4DnY/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvZjBhNTIwYzgtYTgwMC00ZjE4LTg5ZDQtYmNhNTUzOGIyMzVjLmpwZw.jpg"
  ],
  [
    "Bryan Keith",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/kcOL7en6DvXEgy5LZxrBcmp3lfhYi4FwyBl9cp7DOBg/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvZTgzMDgyNTctNzRlNC00OGE1LWEzMjctYTJlN2I5NmZjODQwLmpwZw.jpg"
  ],
  [
    "Buddy Matthews",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/JSaS2VUT7XghTzXDRCXmrs5rYTlPkymI_bDwwgBLoE0/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvODNjOThlY2QtZDlkMC00YTExLThhY2ItZTU2NGE4NTFjMzY1LmpwZw.jpg"
  ],
  [
    "Carlie Bravo",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/ORVK8wc0LjCgRCBLrzYZY5C4JeOWyV_A0GwayYcdk3Y/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvODAxNDRmODItODRlOC00YjAxLTllZmYtYTYxN2E4YjRjMzU1LmpwZw.jpg"
  ],
  [
    "Cash Wheeler",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/RwqepES_k1A6gmHomYhKD4o9XMbKVWOpoCS0tFLGiuY/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvNTJhNTU4NjktMDZjMC00Y2YzLTgwZDYtNmNjNWZhNzNjMzNhLmpwZw.jpg"
  ],
  [
    "Chris Jericho",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/fvUhEUU1Qb0lMPqGyYupbzR0jjKnd56t0t4UjGO6Pak/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvZmI1MGI0MTMtZWNkOS00NzQ2LWFhNjYtZmQ3NWE4ZTljYjVlLmpwZw.jpg"
  ],
  [
    "Chris Sabin",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/jurN4kS1TCJ3MATHV33BMDBzTYZ-8GbrUWqMv5X6zYo/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvNDE2MmZmYzItMzcxNy00N2Y4LThjYWYtMzQ1NWEwMGQ0NGEyLmpwZw.jpg"
  ],
  [
    "Christian Cage",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/BV-OxPZck9db2nt72Tm6mWEQt-NAi0Ny2J2i8QeE5WU/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMDkvMjUvYmNjMzMzMmItZWI3MC00NDRmLWJmOTctZGM1MjA5NDQ3ODU1LmpwZw.jpg"
  ],
  [
    "Clark Connors",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/u40fJgQjHpyhDaLY5sWtK2JV1nEM2m4Z1a99R3vte9E/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvMWNhN2IyMGEtNzU4Ny00ZDZjLTliMjQtNGU0NjY0YjYxNzUyLmpwZw.jpg"
  ],
  [
    "Claudio Castagnoli",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/Mwt6BZS4U31hOFxidoGdPXG1LNzHISQtl3yv_5y5w84/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvODUxMGE2MjUtYjg1Yy00ZTU1LTgwNDUtNGJjZGVmOTU4YzZlLmpwZw.jpg"
  ],
  [
    "Colt Cabana",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/06n5_il3Je9rfaeSxxC-VhAkqiMKhZYx2ctptWz95JQ/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMDgvMjEvMGRjNzQwOGUtOTdmYi00YzRhLWJkOWYtNzRjZjVkMGQ2ZGNiLmpwZw.jpg"
  ],
  [
    "Colten Gunn",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/8TGTAukMRmEMChzPUVsj902AD_Xz9epDnrq8mxJlGHs/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvY2I4ZThlZGItMDc4ZS00YWRiLWI0MjMtMjNkYjViNTUyY2I4LmpwZw.jpg"
  ],
  [
    "Dani Luna",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/OXv0Popfe2Zj0N1o5F2XJU-aae8ykKHMilXl8-xH-Hc/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTAvMjIvMzU4NWJjYWItZWRkYi00M2ViLWE4NDAtNjhkODZiYzliMmMyLmpwZw.jpg"
  ],
  [
    "Daniel Garcia",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/HJOmuqLvRShN02X1Hh4MBGy4Zmkl5Wq-MSHclnGj33o/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvOGYxZTJjMmMtYWE2ZS00NWE5LTk2YzYtYzg5YzNlNjQxZGQwLmpwZw.jpg"
  ],
  [
    "Dante Martin",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/jA7ntWG46g-rT10yWEY9a2-UVlrEXek9bQ8tt9glbig/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTkvYTU2YmE0YjYtMTJmYy00YzBhLWFiYTUtYWM4YzkxNTc4ODRkLmpwZw.jpg"
  ],
  [
    "Darby Allin",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/985VwiwxsTdd4E_D5tmzH8ZY5BTohD_Q0yjQ5wOLOLM/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvZmNkYmYzYTgtNWNlZC00Nzg5LTg5YWItMGIyMTBkZGQ5N2FiLmpwZw.jpg"
  ],
  [
    "Darius Martin",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/-bZwC7vu8ROSGbia7K31imIdLz5GkYKEDQrEAd1TMaU/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMDgvMjQvNTI1MmIyMTUtZWM4MC00ZGY3LWJlNmItZWE5ZjQ1NDM4ZWEzLmpwZw.jpg"
  ],
  [
    "David Finlay",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/6HoX_fa1zP2fwgLxIEDX-mS7J0CImXK34sqX0AevzcY/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvM2Y5MTU5ZTYtY2FhYi00OTU5LTk1MGQtOGU3ZjA4OWJhMWEyLmpwZw.jpg"
  ],
  [
    "Dax Harwood",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/Ekb5G1Mk-rmf4TeO0wVPAxkcswgfyoksFVWrVHy8Edk/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvN2I5MjJmZjktZDIxZS00OTU4LThkODItNzJlYTNiYTgwYjc3LmpwZw.jpg"
  ],
  [
    "Deonna Purrazzo",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/WqNwkXfLahoopgLRklmzuY2_-clysXJ2YxzK_QIhoMI/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvMDRhM2VlODktNGMzNC00NDE3LThkZmItMTA4YzMyNjE5ODIzLmpwZw.jpg"
  ],
  [
    "Dezmond Xavier",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/gwjd2LOpDp2hfp3VEbo1FhArC8SkWo27gnY225ASuyI/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvMGExZDdlZDEtNGM1MS00ZTk5LTg4YTgtNTliNTA2NjFhNmY2LmpwZw.jpg"
  ],
  [
    "Diamante",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/Ci9xdDuIg2X_Nf7TBem8MX2W3ST_deZH3QIrjyJVdkE/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMDgvMjEvN2JmMGU0MDItNGRjNC00NWNhLTk3MGQtODI4ZTU0MWUwMjc1LmpwZw.jpg"
  ],
  [
    "Dralistico",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/elNCjGUBn1HWchlZwitwFNbr5RyU3bkkeX18cti3Z2E/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvNjdmNWJlMTItMjIzYi00ZjUzLTgzZDQtNGJiMDNhY2Y4MDQxLmpwZw.jpg"
  ],
  [
    "Drew Kasper",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/95cdLfBIkLuvMzk-80ZcP27dVHi-xcaV2DIi-GiK1HM/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTUvNjVlMGI3MGItYjYyNC00Mjc4LWJjOTAtODJmNjg5OWM4NzNkLmpwZw.jpg"
  ],
  [
    "Dustin Rhodes",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/nSL3We3ykozb0fTZRXBWj8fIVXpIT7dbBSNLKJPhf3M/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMDgvMjEvOTYzMTc2OTMtNGFkYS00NWUyLWEzZTgtYzc1NjU2YjQ1YWZiLmpwZw.jpg"
  ],
  [
    "Eddie Kingston",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/gH6gslH8XZ2PW7te_2U_UNqsnharb7-A4o11PzC3FKQ/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTkvOWQwNjU1ODItOTVlMy00N2M0LTgxNTctNTgyMmY5MDIxYzM0LmpwZw.jpg"
  ],
  [
    "El Clon",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/0tMIPS-e0qNhE2MrN4igf2GDA28hAWKBqrQkYRMvkOI/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvOTc4NTc0Y2MtNmRlOS00ZTY4LWFhNjQtZGQ0MDNhNzQ5YWYyLmpwZw.jpg"
  ],
  [
    "Emi Sakura",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/fJLt81ZpCG5pYqrCys-oeQn8hTsALYqyYJkwhTvYeNU/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTkvZWYzN2EwNTItZGQ1MS00ZDc3LWJkZDMtODdmYTI3OTc1MjU4LmpwZw.jpg"
  ],
  [
    "Evil Uno",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/qgPCE_xX8hTdKTwMHCLRfmkdMxPNuGqOjHA8V5N1V38/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMDgvMjEvOTIyNjczNjQtZmI5Zi00NGFiLWE0MzItY2I0NDQ5NjVjZjdiLmpwZw.jpg"
  ],
  [
    "Gabe Kidd",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/PdEU03JypnVE2aJ7Zgu6GmX0s2dLsn0aRLfjYHMot8w/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvNGY5YWM5MGQtYmE2Ni00ZmUzLWIzNjItOWQxM2VlNGRkOWRiLmpwZw.jpg"
  ],
  [
    "Griff Garrison",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/vDRCvw7SQK-YPCfo4mwJ1ZeLylUxnwoiTMJdgMVbK9c/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMDgvMjEvZTlkYmRhYjctOTU4Ny00MWQ0LThiMTAtNTY5ZDY2Y2JiY2EzLmpwZw.jpg"
  ],
  [
    "GANCI",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/hh6csK4oLNPaInbOZYcNSals_cwBryI3SoXPgikzGnI/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvN2QyMjUwMWYtNjIyYS00N2EzLWFmMTktZTZmMzI3YmY2NDg5LmpwZw.jpg"
  ],
  [
    "Harley Cameron",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/ejWKeC1JqMp0D7Z_cWAv5-zlCSCffdlH_lfcWJSIO3M/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvYjY3YjNlNjMtZmNmMS00N2NiLWFmNTMtNjEwNDVhZDZmMzRkLmpwZw.jpg"
  ],
  [
    "Esecutore",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/WeWkcRB87hUeXMCZ7KNokOXDK3PiLDjb-q7wHU9zQdU/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvMjIwMjVjMTUtNDQyOC00MjZlLWFkNTMtYzI2N2VmN2NiNmFhLmpwZw.jpg"
  ],
  [
    "Hikaru Shida",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/lXVSM64zdeCUFq4MCnuHR9tudHcLaOKmqPBPdWJ04UA/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvMjUxOGYzNDAtZDdiYi00MWRmLWE3NDItMWY4ZDg1NTY0OTg5LmpwZw.jpg"
  ],
  [
    "Ologramma",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/NDSs0CtUucuLCZFMycguP2i8wvf5zLGDMKA3V9e19w8/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvMTMwMDEwYjEtMjQzZi00NGNkLWI3YWUtMGEzYWUzOTEzMTYzLmpwZw.jpg"
  ],
  [
    "Hyan",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/woRCQrMhEzQ0kHxFmxYLNMZmM32RTpS-3zK5WENiLRI/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvOWNlZmVmY2QtMDc1Mi00ZmY0LTlhODEtNGYwOWZlZDQwZGQxLmpwZw.jpg"
  ],
  [
    "Ilja Dragunov",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/0eBqPQQu_LfjZRVHKnOdxRY_PLfragJgqLPI8RwAPJM/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTAvMjIvYmJjNjliYjctMjYzZS00YTQwLWI4OTUtMTJiNjhkOTk3NDU4LmpwZw.jpg"
  ],
  [
    "Isiah Kassidy",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/GzmkcC-i0SvRanYjfB01bA2VUDJDWDPzLsfHDoJJGX8/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMDgvMjEvOTMzNDNhNDQtMGIzMC00ODY2LWJlMGYtYTAzZjA2NTBkYzIxLmpwZw.jpg"
  ],
  [
    "Jack Perry",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/m2S1mSrgbG1dreDe9GHjUPC8tIXh9iz7xqvevs5R1mw/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvN2ZlZDNiZTMtMTQ5MS00Y2IzLWIyNmEtMDU0ZDQwMjRkNzIzLmpwZw.jpg"
  ],
  [
    "Jacob Kasper",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/qa5uAuHFILzZhrUfmiTceN5-hePRfv8BO_w2pKCi3b8/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvYTM3YjI5ZmYtZTIwMi00MWU0LWFlOGYtNjFlMzJmNDA2OGYzLmpwZw.jpg"
  ],
  [
    "Jake Doyle",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/3BfJSxxr7A1E-Dsj3DToRWjKER3jVGwziuV60Rek7GY/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvNTAzZGM5MmEtMDk2Ny00NWY4LWI3MTAtODI4YTNhYzc5NjY0LmpwZw.jpg"
  ],
  [
    "James Drake",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/uBwgiNj_ShAAjfvX_tuosMZxRaYCwYTyAxkA5jx2sQI/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTkvMjY5ZDNkM2EtOGVhYy00MzUxLWIyOWUtNjMyNDZjNTNlN2IyLmpwZw.jpg"
  ],
  [
    "Jamie Hayter",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/NxeMebF_KuXhmxIcufynx1_vMJt082MrkUaN4MLClG4/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvZGQ2MGY0NmYtZjc4Mi00MGE1LTliZjEtYmFiZDYxMzhmMDJhLmpwZw.jpg"
  ],
  [
    "Jay Lethal",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/7IZ66vs7DPCD3yitWJXL4HqvhsnU3Dvv8yQ2gNED48s/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvMmIyMTBmNGUtODVlYS00MmFjLWEyNmMtZTBlYTc1YWY1MjQ2LmpwZw.jpg"
  ],
  [
    "Jay White",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/SaSW5GvuTqub2SqN5aMOgemnqLbpKZ81mmfhTDtA4VQ/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvNTlkZWFjZTktYWExZS00NThhLTlkN2EtYmIwMTU2ZmFhMmNlLmpwZw.jpg"
  ],
  [
    "John Silver",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/2HW4W8qruRDBCGKlKZ3ZcR3L_mddQCUYi19iAzhYqzs/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTkvMzg4YmM4MzEtYjQzNS00ZDU3LWE1OWMtMTUwZmE5YmE1ODBmLmpwZw.jpg"
  ],
  [
    "Johnny TV",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/DpdOCKf4GTkAVBvbNbRLF6Ut86EXUkb_wl9kvMnOQAo/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTkvOTAwNmIwZDgtODE0NS00NDQwLTkwMTUtNjMwODQ3ZmFhMWRmLmpwZw.jpg"
  ],
  [
    "Jon Moxley",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/RKQD2tx1jXUdBw5q5VuzrS-BbaEP5d7e4hXT1DIWLcI/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMDgvMjEvNDQxYmE3MDMtOWQ1Zi00YjJjLWI1OWYtYjAzZmM0NzM4MzQyLmpwZw.jpg"
  ],
  [
    "Jordan Oliver",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/LB6AEiNjIN5YxMqBWMn1a2Y_GFe5khUvNFTIoj3-88c/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMDgvMjEvOGIxNzYwNmQtNzhjNC00N2ZkLTliMjEtYWM5NTBiNTRiNjZhLmpwZw.jpg"
  ],
  [
    "Josh Alexander",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/_jT-hU-ttHsCbB2x1BqSAzuxNGy_JCz-IqihF9HPI7s/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvZWJiMDhjYzAtZDIyNS00ZDYxLWJjMWYtZWRiMDdlMTUwMDA4LmpwZw.jpg"
  ],
  [
    "Josh Woods",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/2GWnAY4Tce2uqPT9lvLQ286AMBTLKfSH35H8BfVpZjE/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTkvNThhNWYzMzQtNjgwZC00ZTMyLThjNmYtZGNkMmEzYjJkZTMyLmpwZw.jpg"
  ],
  [
    "Juice Robinson",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/bP1s4pgzze6IAxcmn_0hmdXn_v_mQGRoxnwqa30JP1o/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTkvMTE0NTA2YTMtYWUwNi00NWNhLWFhOTUtN2M3YWI1NmJhNWYwLmpwZw.jpg"
  ],
  [
    "Julia Hart",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/eQgySyUB0HXmJMSfQ0e4kCuTAywa9UggzSB_NQ40LAQ/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMDgvMjEvY2U4YzRiOWYtNzVhOC00MzY0LThiZjQtMDQwMThkYmFlYWM0LmpwZw.jpg"
  ],
  [
    "Kamille",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/f6OhuvXfb10jHFqmzDfx7BDxYtKTWLywkpfuJqGuGnE/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvNTRkOTZhYzEtMTJkNi00ZDZhLWEyNmYtYzNjNWYzMTA0NTBiLmpwZw.jpg"
  ],
  [
    "Katsuyori Shibata",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/R-ANxMY05sMcsmI_QFGA_yz11bVrVV6alWevw6PBybw/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMDgvMjEvMGJiZTc3MzMtMjFmOC00OGJiLTg0NTctYTAwZmM0ZDM4MmM3LmpwZw.jpg"
  ],
  [
    "Kazuchika Okada",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/mTO0v5uP7wB_2Vc0WdhFl0N0iSMnSICo-abW13QY1fI/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvN2Y2N2UxNzAtYzM1Yy00ZWJiLThkNjctYWU3MzkyMmNiYTlhLmpwZw.jpg"
  ],
  [
    "Keith Lee",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/Nj4y1lObPlGXKUEKgUGm2xwS6wfR12BXgNM8I_Tdg3o/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMDgvMjEvZWQxY2Y4ZTctNjZlNC00YTVmLTk4Y2ItMDQxM2U5ZWI0ZTk3LmpwZw.jpg"
  ],
  [
    "Kenny Omega",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/eh25Zx7_20e1ouRx5VwJWgy2UDNlVo6Jyiv9d7zYSrQ/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvZTE2ZGNjNzctY2JlNC00OTQ0LWE4N2EtNDFhOGE0NGY2MDRlLmpwZw.jpg"
  ],
  [
    "Kevin Knight",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/eCvwFvd8jckmm6hZgFSUPo_HoI9r9KFHF2mr_E7MIAc/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvMjk0ZDcxNDYtNDE1YS00MjVmLTgxNzgtZTZhZTRmY2FmYThhLmpwZw.jpg"
  ],
  [
    "Kip Sabian",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/mlRTU4kwImKhBY1nfpo2MaGURMqszXK71U4KzPXOEtE/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvODY0NWMzYzctMTVmMy00ZDhlLWJkZWMtMGY4MGRlMzY5ZjYzLmpwZw.jpg"
  ],
  [
    "Kofi",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/6hjbTVm9LeNgK-eR4LiueFlei7Crk41sPHFYqMOLVDE/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvMjYwMzkxMTEtMzlmMi00NmVjLWE0ODYtNmU0M2ZiMTBkNjVlLmpwZw.jpg"
  ],
  [
    "Comandante",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/iaKkVjdSW7hWgg54poqgSFwwIyjEv9KCPUdqmM818y4/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvNjczOTUwOWMtNWM1OS00OGUzLTkwMjQtM2JkNTFiYzE1NTIyLmpwZw.jpg"
  ],
  [
    "Konosuke Takeshita",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/ANCZDibqpyycTbr2QB1crucyBh0k0ADTCf1QkzmOglE/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMDgvMjEvNzBjMjFkZWMtOGRmNC00MGIyLWFiYTYtNmJmNzQ0MTgzYzI1LmpwZw.jpg"
  ],
  [
    "Kota Ibushi",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/yI6zu40lKbW1FhYO_CS9yu4PeiBPq3owG5G69bengug/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvOGYwZjhiMWEtNzE3NC00OTkwLTgzMjgtNzQ3ZWRlNDU3NDg2LmpwZw.jpg"
  ],
  [
    "Kris Statlander",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/Hrze4Bu8ATBGIqP-Wc-O5yeFWo3b5_xY1NWyqERuANA/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvZDFhYWM0YmYtNmIyOS00YzhjLTk2MmMtMzM4MjljYmVmMzBiLmpwZw.jpg"
  ],
  [
    "Kyle Fletcher",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/aIBNFhCFts1mYc1Uio9u_1EqiH3n5BmHuoOCavmfM4A/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvNWY2ZjE5ZTYtY2YyYi00YmQ5LWEzYzItY2YyNGM1Nzg0ZjY5LmpwZw.jpg"
  ],
  [
    "Kyle O'Reilly",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/OaWxwFWvFFvhxg5rJZbq7bn1a3_EJzQ1msHcWU84ci8/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvZDE2OTA0ZmUtMmM5Zi00NWY3LWEwZjUtMWZjMGVkNzY0MGI3LmpwZw.jpg"
  ],
  [
    "Lance Archer",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/uXXjl5S6Wxte7AzyC0VQIvAGDYLvoLpkjdLVJZMfPq0/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvOTRlMDZhMTUtNmFhMC00Y2RjLThlZTktN2FjYTczNGU3ZWM2LmpwZw.jpg"
  ],
  [
    "Lee Johnson",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/9hCVRwvGIGiHY_eb89laZwQ8rSMOH3qYl6ZNOnGPydM/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvODNmMTI2ZGYtODdhOC00MTA4LWFmNmYtMjRmMDIyOTM3OTJlLmpwZw.jpg"
  ],
  [
    "Lee Moriarty",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/-wXP610UDfYQB8YKD2lshwqAP6Lr-niM5cIUN5RhmNg/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvY2Q2ZjcyMjMtMGQwMS00MTVmLWJkMWYtZjU4NzRjNzVkZDA0LmpwZw.jpg"
  ],
  [
    "Leila Grey",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/hQHu9UaDO48nZbwwBNgxg7ZQZSHNdhbDNJ50jOOgCE8/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTkvM2Q0MWRiNDAtNDcwNi00NmE1LThhMDktNDY1NzlmNmI1NjBlLmpwZw.jpg"
  ],
  [
    "Lena Kross",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/QcBY5PierxSN3h7LzoxEYQeb0L7WBPcVvqdpy7wHDOY/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvNTE1YWM1NGEtZmNiNy00Yzg3LTllMzMtMjM4Y2NlNzAzYzFjLmpwZw.jpg"
  ],
  [
    "Lio Rush",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/Jlo3TzQIEyMCJztCDqTmaK4pE17ak1Qcz0JaDOmTyBI/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTkvMWFkZWNkOWItMDE4My00OGZjLWEyZjQtNzcwZGQ1ZmEyZDU3LmpwZw.jpg"
  ],
  [
    "Luchasaurus",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/Yf-4m5dPLFUXm_XPO68d5_F5AMS7XlBvBoU8-gq4Ejc/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTkvYmRkOTY2ZDYtZWJhZS00Njc1LTliMGUtYjdkNDljMzM1OWJkLmpwZw.jpg"
  ],
  [
    "MJF",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/7DMUikVWdDH-zrB6vUeYdQ9my7CL4h-uzJZllg0kaRM/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvNWIzYWUwNjgtYzFhMC00ZjIwLWFhMmEtNWVlOTRlY2YxMGY2LmpwZw.jpg"
  ],
  [
    "Mansoor",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/WB6NwxgLEwsKGY3wLCByYr9AMKPhL48AcNIZ3ELuQKo/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvZDBlNjc1MDYtYmI4Mi00NDIxLWFlYjYtZDM1MDg1YWI3NDlmLmpwZw.jpg"
  ],
  [
    "Marina Shafir",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/utoSutRok_Rix-5j6tOMmsnFEjyEQ01jY2HD-EzVW5Q/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvZmU5YmY0NGUtNmFmMC00ZmM3LTliYjYtMDlmYTZmMWU1YmZkLmpwZw.jpg"
  ],
  [
    "Mark Briscoe",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/M7Pas6oI9zzAqzVfUxSZn2ZZKCSAdr7JuL0vZyChvu8/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvOTFkZGRlMzAtYzdjNy00NzEzLWJjMzYtOTdlMjYwNDhiOTQyLmpwZw.jpg"
  ],
  [
    "Mark Davis",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/ZETKNtniEH0aZadojbhH3aP0kL6tpmmBDEwIf39tCtE/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvNjUyNzgyM2EtMmU4NC00ZjQ1LWEwODgtYWI2YmY1NjJjYWQ3LmpwZw.jpg"
  ],
  [
    "Marq Quen",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/zUCuAJJBVEf_ROJgYMk_6p0DUPtZAKY9COj8HpASX1Y/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTkvNzY5ZjM5YmUtYjA0OS00Yzg2LWEzNWUtN2E0ZDdiOTIwZTVmLmpwZw.jpg"
  ],
  [
    "Mason Madden",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/bbU49G0ZSgDcsJUpn5EDrcyGQFCyERW6o2iikbi9Z2o/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTAvMjIvZDI0NzM0ZDctNmU3NC00MGZkLTgwYWUtNWE5ZmRiOWEyOWMxLmpwZw.jpg"
  ],
  [
    "Matt Menard",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/yg-nnheGHtGoz-lGGU4ImVQU2wi8ILyxp9kI-Btdem4/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMDgvMjEvMWYzOWIxODktODAzMy00MzVhLWEzY2ItMDY4ZGEzZGM3MTE0LmpwZw.jpg"
  ],
  [
    "Matt Sydal",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/cDNufSr4MQOgjINdUAwYp9PNj3Cog7TMBkvjK4Wone0/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvZjRkZGMwZDUtNmMxZC00NzZkLWI4ZGItOGM3YWE4Zjk3MzAwLmpwZw.jpg"
  ],
  [
    "Matt Jackson",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/V7yn13HgREzJoXs5CYdzyD1t7CRXUnrQJha7YKmgQmQ/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMDMvYTJiMzM3ODEtYTExNi00OWY2LWIyNDQtNWYzMjRjZGZiMDhjLmpwZw.jpg"
  ],
  [
    "Maya World",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/mMisnaM1llWjMdnZamDIz7D1Cd3HyUxo15oJ5qZ2DxM/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvMzhlYjhkOGMtOWFmYy00MGNkLWJiMDAtMDc4YWYxNWM1NmY1LmpwZw.jpg"
  ],
  [
    "Megan Bayne",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/NP99-8gtQz3P6qlqRjIFeyjWAVJl0ussrGJdmuRo4Ws/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvMzVhNmM2NTUtNTk1My00OGVjLWIyNzEtMWZiNGZiYTE3OGFmLmpwZw.jpg"
  ],
  [
    "Mercedes Moné",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/R6NdzgHJHHchwCpIP4efvb5n1JtgSb7pzb_kgPsqr_Q/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvYTU3MjRlMzUtMjBlNS00MWRkLWFiODUtMWZkYjBkZGM1NzJkLmpwZw.jpg"
  ],
  [
    "Mike Bailey",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/Y-8XBR8VcbwCUi1hmQpOmYms_N-Df7CstBdpSOaTFA8/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvODkxN2Y0OGMtNWIzNi00NzYwLWE2ZmMtYjgyNTI1NDcwYjQ5LmpwZw.jpg"
  ],
  [
    "Mike Bennett",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/o4sCnw_Gz0hDhIPhdyt41mshw8dYs7xicVld9AXc1Xc/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMDgvMjEvYmRjMGE5ZjctN2ExYi00ODI4LWFjYTktZTMzNDI3OWRlZjM1LmpwZw.jpg"
  ],
  [
    "Mina Shirakawa",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/cI0WF0duASi1vu0n6GjRGWNSFhau732cyQtn6LrGN9I/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvMTM5NjI3NjctNmFkNS00Nzk0LWExNDAtZGMxOTIyYTJmYTgyLmpwZw.jpg"
  ],
  [
    "Myron Reed",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/wkp40VjBT6RPsd4wTNjtK5dedfuYQV6oIZYCJwA-ix4/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvYmE1MDg3N2QtOWY5Zi00N2M2LWIxOTAtNDk1ZWFiNmRhN2M2LmpwZw.jpg"
  ],
  [
    "Mascherina Dorata",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/fhqzz30VYV2he91FagFcZMrEjfUXiTUZiI_fx_sPppU/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvOTA2YWM4NWEtNWE0Mi00OWE4LTk4NDgtZWQ1ZGE3ZjA5ODhmLmpwZw.jpg"
  ],
  [
    "Místico",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/d66W0Rz-nwqtMsntiJ5FyAxB5gf5VLjCmzFMuThx2HU/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvMWZiMGY5NTctMWJlZC00MTk4LTgxMDItYzQ3YjQ2YWI0ZGM2LmpwZw.jpg"
  ],
  [
    "Nick Jackson",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/H9QygGgUIlKU1MI7XzIt8JvRJMWGofLclvwmj-eGK1g/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMDMvOGIwNzIyMjItODA5NS00NDZmLWIyOTYtMjdhZTYzYTIwODgxLmpwZw.jpg"
  ],
  [
    "Nick Wayne",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/G0qJ9A98ban8o2IkqCTnpekX_4D7Vrukb6K7PiZyCLo/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvMTM0M2IxZDEtZjNjOC00ODBkLWIzOTEtYmI1NTYzMWE4NjY1LmpwZw.jpg"
  ],
  [
    "Nyla Rose",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/1OL4odYGCfX1d7WQl5jqvFWeCJqkub2MvwV5zhXzhEc/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTkvODhlMDNlNzEtNTE2MS00MDNlLTkxNGEtOGUzNWFjNjViMWEyLmpwZw.jpg"
  ],
  [
    "Orange Cassidy",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/grOkJGn05gTlCahSGEk1buXcJdp06yXl3nIZBbzGRis/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvNDBiMzg4ZDUtYmFhZS00Mjg3LTk4ZDctOGZmYjRmYTQzNzUwLmpwZw.jpg"
  ],
  [
    "Ortiz",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/y9rG6Zp937VObdzribLRGvteOHy5-0bDTC6YshiDH78/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTkvODUzNDNlYTktNDQ4Yi00ODlhLTg2YjgtYmE5NjQ1MzQyNjE3LmpwZw.jpg"
  ],
  [
    "Penelope Ford",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/4mZZfp6wUOxwtgF2fMKRLjT4a8wE4WjKI071Gi1kUPw/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvZThjNDcxY2MtNjQyMC00NzY4LWFlOWMtMzM4NzUwYjk5ZGNhLmpwZw.jpg"
  ],
  [
    "Persefone",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/oHvMnF5ACsQbHi32E5ZUOvYb3pavd7jSbrMfnNSMr-c/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvYzUwNTRiOGItZmQ1YS00ZjlkLTljNTktZTMzNjFmYzMyNzQ3LmpwZw.jpg"
  ],
  [
    "Peter Avalon",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/z1gNobwqX3YNEiruLGAFOaKhtWks-M4m8RyR5KFoqYQ/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTkvMDU0OWIxZDctODEyZi00ZjQxLWJlMmQtYmNjMDEwOWIyMzkzLmpwZw.jpg"
  ],
  [
    "Preston Vance",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/ZKmuct1LnbC1ddnFH84iZCXBcsOGmD99H2UPk3NekqM/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTkvMjEzY2YzMDgtYjY5MC00MDU3LTgzY2UtMTE5OWI3NmM0YTMxLmpwZw.jpg"
  ],
  [
    "QT Marshall",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/xwwnEoBud0TkYh6kunCQINXixDyJJr71HtBH-QrDjLU/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMjUvZWNiMzI2NDQtMTllYS00ZDFiLTk2NDYtMWI1ZWNmODJmNWY4LmpwZw.jpg"
  ],
  [
    "Regina Aminata",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/5EmELwXsJpm0fbw1v08Be26Y2VKSVBejAOca8xE3BeQ/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvZmJjY2M4NzEtYzI5OS00ZWM3LTg0N2QtMDAwM2I3ZDJkMWQwLmpwZw.jpg"
  ],
  [
    "Red Velvet",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/y9DQeZOXRKzQBnnkQAr3LaIWaoqY30IHCIU5YBSwWkQ/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvMWZjOGVlZDItYjY3Ny00ZDQ5LTljZWUtYmE1ODNjNmQ4ZmQ4LmpwZw.jpg"
  ],
  [
    "Ricochet",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/7xRCG3tiwCKVrL9lMT3OtU5wXNWHCxps0MVlppON5kQ/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvZjU3YTg4NjYtNWRhNi00NGY2LWFlODYtNTc1NWM2MDVlMDA3LmpwZw.jpg"
  ],
  [
    "Riho",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/8yXypA8LhklbibX29kvUL5tOrGI1GQVwXRpr7_9a_XY/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvN2I3ZWUyN2MtOTgxYy00ZjAxLTljYjgtMGVmNGE2YTk0NTc5LmpwZw.jpg"
  ],
  [
    "Rocky Romero",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/xGmPqRD7Z8AauREI5kVnj6ljHjBPfHYAx-X8AO7deVM/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvOTk0ZmZjNzYtOGIwOC00YzgwLTkwNGUtMTJlMjc4ODA4MjkwLmpwZw.jpg"
  ],
  [
    "Roderick Strong",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/A81z_Fs7-4uHkhx7N75GIyiO6RM05gVUFtG8zerPBr0/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvMmViODUwMGYtNGRjNi00NTFhLWFjMmYtYzBiNDU5MzRkYzU1LmpwZw.jpg"
  ],
  [
    "Ruby Soho",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/4I1OPkSJtTaVhcLy3pE2_JcaSM-gHQpcpDMtddm2J54/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTkvZmFjMTI0ODYtMmQ4My00ZTBiLTlhNzgtYjNjYmVjOWU2MWVmLmpwZw.jpg"
  ],
  [
    "Rush",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/Wzk0d2XJBojP17mZ-uYXAxJvTiT6Qa7tfjSvOwa63zo/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvNWUzMGQ5ZmMtMjI3Yi00Y2U1LWJmMjAtNjIzYTkyYmIxNzA3LmpwZw.jpg"
  ],
  [
    "Sammy Guevara",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/e5DveH8_7xy_FV8HtnVO0naAT4rCaR7xq4ntcutkesA/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvZGE1NzQzZGUtZTY3MC00YTQ1LTkxMWItOGE3YjVjM2M5ZGE5LmpwZw.jpg"
  ],
  [
    "Samoa Joe",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/KQ_W9ql-06LQJxE8UQNy1uXqvbiqKlzLBX8lqtpTgTA/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMDgvMjEvZWU5ODg2ZDgtMGE1NS00MDJhLWFlZGUtZGNmNGQ5M2FkMTcwLmpwZw.jpg"
  ],
  [
    "Satnam Singh",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/c_7CT9tbdQudAit3k0CCDDD33lvzI1atuCu6ZU2kN-A/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTkvYjQzMGYzN2EtM2M4Mi00NTZmLWE3Y2ItNjg0ZjkzNWE3MzE0LmpwZw.jpg"
  ],
  [
    "Cielo Scorpione",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/g0AUj7dRDlIX_5P9e1OWeAKOcTzoaImc1iUMUUVVZyU/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvZjkxNGI5MmMtY2QwYS00OThkLWJjMzItZDAyODNhZTAxN2U4LmpwZw.jpg"
  ],
  [
    "Serena Deeb",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/OSFnrZ-8CRbR6D8jR5UjL59n6tIoZw_KMp9Pza5SiJs/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvMGNhYWFiZTUtN2JiNS00NTc3LTlkMzUtN2M5MjEzMGM4ZTEyLmpwZw.jpg"
  ],
  [
    "Serpentico",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/sCFtkGzgy5_cw_7Y67V5sCmbwpkm5VXxc2IAnapuAi0/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvYzY3NWVhZTAtZjMwNC00OWJmLTllMDgtZDY3YWJmNGMxMjM1LmpwZw.jpg"
  ],
  [
    "Shane Taylor",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/ina5Ibo-rOjh_iSe9r2nJQ8Qqn0r5fHEA70tK1mPHeQ/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvOTNhNzk1Y2UtODdjNi00YWU2LTlkYTUtZGVlZDZiYzUxMTRiLmpwZw.jpg"
  ],
  [
    "Shawn Dean",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/_3pEDHES8L5eO0yZUTtDeJ19yS_RyNrhxHFBs4eOcic/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvZjg4OTNjNzctNzQxOS00YTI5LWJkNGItNmFkMGQ1ZWIxYmMzLmpwZw.jpg"
  ],
  [
    "Shelton Benjamin",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/C-JOFd2cyOIjgwUb_MENCuoe7xnTgNYUMvNJHQP5TtU/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvNjk5MjM5NmUtYjJjNS00ZWM3LThiMTItOWY2MDdiNmM5MjU0LmpwZw.jpg"
  ],
  [
    "Azzurro cielo",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/KpB00dzOP3F569PHIrk86QmQoHy_kDSXyYtP_CntIMQ/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvYWE5ZmYyYWMtNmEzZC00ODNjLTk0ZjUtOTc0NjEzNGIzNWI0LmpwZw.jpg"
  ],
  [
    "Swerve Strickland",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/Da_dT7LZa3LQgaC8Dttrg_a5xpPltvnRd40wZsFBGMs/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvMDkxMjRhMzktMmExYS00MGFhLWJiNjgtZTliZThlYWNjMGJhLmpwZw.jpg"
  ],
  [
    "La Bestia Mortos",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/W7V_3YPA0ZFsJ9M91IbiEScpGdIYfXikWkiuJhsegfU/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTAvMDEvNjY1MzUxOTgtMGUyNC00N2QxLTg4ZmMtZWYxZjc0ODA1NmIwLmpwZw.jpg"
  ],
  [
    "La Lama",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/UE8qDcD7EuQS_Y_t_STs8wOu-_kO2OY77j3N9MKP1Pk/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTkvMTQ3NWFhNzktZjVmZi00MzI5LTlhMGEtMmQwM2E3MjUyZTI5LmpwZw.jpg"
  ],
  [
    "Il Macellaio",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/F2x2bBIISpHlj3pgZcUy0KT1AmO-ccLfTUVIykj_dsE/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMDkvMTQvNTBjNmE5ZjItNjFkMS00M2E4LTk3ZTAtMDllNDQ4NDI5YTNjLmpwZw.jpg"
  ],
  [
    "Thekla",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/qE0UKpiNeGRfiuYOouR9IgmsqL3bY2atKl-AAy9v83Q/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvNjBhMzRhZWUtNWNiNi00NmJjLTk4NWEtZDA0YzM3NTMzYTllLmpwZw.jpg"
  ],
  [
    "Thunder Rosa",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/2KoayTfJzt-y3Ge-77rSkiFzcpXTMDldOLxEoNoEkOM/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zd G9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvODc0Y2U1ZDYtNDM2Yi00ZmU4LThkMTQtYzdhNzY1NTEyYmE5LmpwZw.jpg"
  ],
  [
    "Toa Liona",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/nWt3ZVKiqnsTz2X8wkzIJ0UgOyhBVF0BKvnoyov468k/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvMDc4NGIwMTUtNGVjNy00OGZiLWJhNmMtNDBkOWEyOGUyZjNiLmpwZw.jpg"
  ],
  [
    "Tommaso Ciampa",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/2qOngJmHpXt5PPm2nkpiiGVFtScH9sQXzGqzYm4l7u0/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMDgvMjEvYWI4NmUzODAtNTQ2NC00NzQ2LTgzNTAtYmY2MGJhNjI0YzExLmpwZw.jpg"
  ],
  [
    "Toni Storm",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/CVmtsr867wh3iM0LmdmCy-13leHrEaZsGpair9VEvns/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMDgvMjEvNGI2Y2FiMGEtMWYyZC00OTBhLWI2MDUtODc1NGRiOWE0N2RlLmpwZw.jpg"
  ],
  [
    "Tony Nese",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/HsEdlYwQeB3ugwXr5tBLXYTXP7YG82H738-2rIzMRpM/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMDgvMjEvZjJlZDllOTgtY2M5NS00M2RhLWE2YzAtMjllMmZiYmI3NWZlLmpwZw.jpg"
  ],
  [
    "Trent Beretta",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/OH5dSEeBtXatl7SnhXcaKZOasUhFzPegQU0f3qcMhMg/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvYTQ0ZjQ0MWMtY2Y5Ny00YTdmLTk4MTYtZTNjYTc1NDFjMDFiLmpwZw.jpg"
  ],
  [
    "Truth Magnum",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/NxWi0Z1RG-35YpObGmFWRMkbxNvtGdKxLhpMBLt3D-E/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTAvMjIvNjZjNzAzMmItOWVmOS00ZjU3LWJkOTQtM2U0MjcxN2I0MTRhLmpwZw.jpg"
  ],
  [
    "Turbo Floyd",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/nshX7rdQysHoj7Rn6pvZlRLlQnqdSMdVe8P7YtzAtDE/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTAvMjIvYmIzOWIzYjMtOGU5Mi00ZWIyLTk3ZTktZmFlMTg4MDBkZTM2LmpwZw.jpg"
  ],
  [
    "Wardlow",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/mxsz4NdVrv689ucaHrL3Hp5KKG2heNEeCpImlQ904RI/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvNjI0MGMyMjUtZDFhOC00Y2M3LTg3ZWUtMWFiY2QzNTRjNWJmLmpwZw.jpg"
  ],
  [
    "Wheeler Yuta",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/7rA2saqPWPxO43bkAs8iY7_a8t-cYdJRtDcen5p6XXY/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMDgvMjQvNWZlYTEyNTYtZDY3Yy00OTMxLTk2ZjgtNjhmYmE0ZDBiNjE5LmpwZw.jpg"
  ],
  [
    "Will Ospreay",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/Zx4O2LcjdCayBIp04t7TZMMvIYLQPzEDU5p6IDRpSnE/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMDkvMjUvZmI3MTIzYWYtODIzZi00NDU5LTg1ODYtM2FmMWVmMDRmM2Y3LmpwZw.jpg"
  ],
  [
    "Usignolo del salice",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/iZHKwvLVGPKGPx7G5uuJmD9hGVMa4VstO5IOd952gK4/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvNzExMmIzYmEtMDgwMC00MWUyLWI5MWQtNWQwODJjNDUxZGVkLmpwZw.jpg"
  ],
  [
    "Yuka Sakazaki",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/HS325xDT52CtHhQ4Eavh-gwehx9bah_s2BiM_hDjryY/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTkvMDlhMTkyMDAtMGJhZi00NTZiLWE4OTktZGFkZWZlYjEzMzRhLmpwZw.jpg"
  ],
  [
    "Zachary Wentz",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/C_pf-z5M82LflsZ7xKpQoRu8o59zMPnOivS27xbusU4/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTgvZjI3OWFkYzctNGYzZS00NWY3LWI0MGYtYmI4ODFjZGE2NTI1LmpwZw.jpg"
  ],
  [
    "Zack Gibson",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/KMB1ZXqxLMLSPNBJx0mr59UW-02IPKbSZuPGmdGN0Eo/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTkvMmE0NzgxZGItMzI4Zi00MzM0LWE1ZGUtMjdhMDdkMzYyZTk5LmpwZw.jpg"
  ],
  [
    "Zayda Steel",
    "sconosciuto",
    "https://www.allelitewrestling.com/imgproxy/D0DdGCDSytn6uzDXjiBBQFrx0FY3zlrsMkDoCGndDL0/rs:fit:3000:0:0/g:ce/q:90/aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2FsbGVsaXRld3Jlc3RsaW5nLWNvbS1wcm9kLzIwMjYvMTEvMTkvZDJlY2VkZmMtZGM1Ny00ZDljLWEyY2MtN2YwYmYzZGZiNWIwLmpwZw.jpg"
  ]
];
const aaaRoster = [
  [
    "Abismo Negro Jr.",
    "sconosciuto",
    ""
  ],
  [
    "Angelo",
    "sconosciuto",
    ""
  ],
  [
    "Berto",
    "sconosciuto",
    ""
  ],
  [
    "Bravo Americano",
    "sconosciuto",
    "2026/02/Los_Americanos_PROFILE.png"
  ],
  [
    "Daga",
    "sconosciuto",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/10/Daga_PROFILE.png"
  ],
  [
    "Dominik Mysterio",
    "sconosciuto",
    "2026/09/dommysterio_PROFILE.png"
  ],
  [
    "El Carnicero",
    "sconosciuto",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/10/elcarnicero_PROFILE.png"
  ],
  [
    "El Fiscal",
    "sconosciuto",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/09/El_Fiscal_PROFILE.png"
  ],
  [
    "El Grande Americano",
    "sconosciuto",
    "2026/10/elgrande_Americano_PROFILE.png"
  ],
  [
    "El Hijo de Dr. Wagner Jr.",
    "sconosciuto",
    ""
  ],
  [
    "Galeno",
    "sconosciuto",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/09/galeno_PROFILE.png"
  ],
  [
    "Figlio del Vichingo",
    "ferito",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/03/hijo_del_vikingo_PROFILE.png"
  ],
  [
    "La Parka",
    "sconosciuto",
    ""
  ],
  [
    "Laredo Kid",
    "sconosciuto",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/09/Laredo_Kid_PROFILE%202.png"
  ],
  [
    "Mecha Wolf",
    "sconosciuto",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/09/mecha_Wolf_PROFILE.png"
  ],
  [
    "Signor Iguana",
    "sconosciuto",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/09/Mr_Iguana_PROFILE.png"
  ],
  [
    "Clown assassino",
    "sconosciuto",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/10/MurderClown_PROFILE.png"
  ],
  [
    "Octagón Jr.",
    "sconosciuto",
    ""
  ],
  [
    "Omos",
    "sconosciuto",
    ""
  ],
  [
    "Pagano",
    "sconosciuto",
    ""
  ],
  [
    "Pimpinella Scarlata",
    "sconosciuto",
    ""
  ],
  [
    "Pagliaccio psicopatico",
    "sconosciuto",
    "2026/06/Psycho_Clown_PRO.png"
  ],
  [
    "Rayo Americano",
    "sconosciuto",
    "2025/10/rayo_profile.png"
  ],
  [
    "Flammer",
    "sconosciuto",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/09/Flammer_PROFILE.png"
  ],
  [
    "La Catalina",
    "sconosciuto",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/09/la_catalina_PROFILE.png"
  ],
  [
    "La Hiedra",
    "sconosciuto",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/09/La_Hiedra_PROFILE.png"
  ],
  [
    "Lady Shani",
    "sconosciuto",
    "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/09/Lady_Shani_PROFILE.png"
  ],
  [
    "Lady Maravilla",
    "sconosciuto",
    ""
  ]
];
const rosterSections = [
 {federazione:'WWE',roster:'RAW',atleti:rawRoster,fonte:'https://www.fightful.com/wrestling/complete-wwe-roster/'},
 {federazione:'WWE',roster:'SmackDown',atleti:smackdownRoster,fonte:'https://www.fightful.com/wrestling/complete-wwe-roster/'},
 {federazione:'WWE',roster:'NXT',atleti:nxtRoster,fonte:'https://www.fightful.com/wrestling-news/full-wwe-nxt-rosters'},
 {federazione:'AEW',roster:'AEW',atleti:aewRoster,fonte:'https://www.allelitewrestling.com/roster'},

 {federazione:'AAA',elenco:'AAA',atleti:aaaRoster,fonte:'https://www.fightful.com/wrestling/aaa-roster/'}
];
const rosterAthletes = new Map();
const rosterEntries=[];
per (sezione costante di rosterSections) {
 per(costante [nome,stato,foto] della sezione atleti){
  const slug=athleteSlug(name);
  const id=rosterAthletes.has(slug)?slug+'-'+section.federation.toLowerCase()+'-'+section.roster.toLowerCase():slug;
  const entry={id,name,status,federation:section.federation,roster:section.roster,source:section.source,photo:photo?(photo.startsWith('https://')?photo:wweImage+photo):''};
  rosterAthletes.set(id,entry);rosterEntries.push(entry);
 }
}
