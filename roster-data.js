
// HEELSHOOT — Archivio condiviso degli atleti

const wweImage =
  "https://www.wwe.com/f/styles/talent_champion_lg/public/";

const rawRoster = [
  ["Akira Tozawa","active","2026/07/Akira_Tozawa_PROFILE.png"],
  ["Angelo Dawkins","injured","2026/07/PROFITS_05042026RW_5024_Profile.png"],
  ["Asuka","inactive","2026/02/Asuka_PROFILE.png"],
  ["Austin Theory","active","2026/01/Austen_Theory_profile.png"],
  ["Bayley","active","2025/11/Bayley_PROFILE.png"],
  ["Becky Lynch","active","2026/07/BeckyLynch_05232026_CN_00288_PROFILE.png"],
  ["Big Cass","active","2026/08/Big_Cass_PROFILE.png"],
  ["Bravo Americano","active","2026/02/Los_Americanos_PROFILE.png"],
  ["Brie Bella","injured","2026/03/Bella_03202026ca_030_Profile.png"],
  ["Bron Breakker","active","2026/11/Bron_Breakker_Profile.png"],
  ["Bronco Nima","active","2026/12/bronco_PROFILE.png"],
  ["Carmelo Hayes","active","2026/11/Melo_11162026MM_16319_Profile.png"],
  ["Chad Gable","active","2026/07/Chad_06292026ca_091_PROFILE_0.png"],
  ["Charlotte Flair","active","2025/11/Charlotte_Profile.png"],
  ["Cruz Del Toro","active","2026/07/Cruz_Del_Toro_05302026EG_0021_Profile.png"],
  ["Cruz Montana","active","2026/11/Cruz_11162026MM_16262_Profile.png"],
  ["Dominik Mysterio","active","2026/09/dommysterio_PROFILE.png"],
  ["Dragon Lee","active","all/2023/04/DragonLee_PROFILE--1f4a6234a174e11bd6c26fda0292e73f.png"],
  ["El Grande Americano","active","2026/10/elgrande_Americano_PROFILE.png"],
  ["Ethan Page","active","2026/11/EthanPage_11022026RW_2300_Profile.png"],
  ["Ivy Nile","active","2026/03/Ivy_Nile_PROFILE.png"],
  ["IYO SKY","active","2026/12/iyo_PROFILE.png"],
  ["Jacob Fatu","active","2026/12/Jacubfatu_PROFILE.png"],
  ["Jaida Parker","active","2026/12/jaida_PROFILE.png"],
  ["JD McDonagh","active","2026/08/JD_PROFILE.png"],
  [["Je'Von Evans","active","2026/12/jevon_PROFILE.png"],
  ["Jey Uso","active","2026/12/jeyuso_PROFILE.png"],
  ["Jimmy Uso","active","2026/05/Jimmy_Uso_PROFILE.png"],
  ["Joe Hendry","active","2026/04/Joe_Hendry_PROFILE.png"],
  ["LA Knight","active","2026/05/LA_Kniggt_PROFILE.png"],
  ["Liv Morgan","active","2026/10/LivTitle_Profile.png"],
  ["Logan Paul","injured","all/2022/07/Logan_Paul_PROFILE--479a7c8503950ea02f1b6f2819b79f81.png"],
  ["Lola Vice","active","2026/06/Loyla_07132025ca_071_Profile.png"],
  ["Lucien Price","active","2026/11/Lucien_Price_PROFILE.png"],
  ["Lyra Valkyria","active","2026/07/Lyra_PROFILE.png"],
  ["Maxxine Dupri","active","2026/08/Maxxine_PROFILE.png"],
  ["Montez Ford","injured","2026/07/PROFITS_05042026RW_4936_Profile.png"],
  ["Nattie","active","2026/02/Nattie_PROFILE.png"],
  ["Oba Femi","active","2026/05/Oba_Femi_PROFILE.png"],
  ["Otis","active","2026/08/Otis_PROFILE.png"],
  ["Penta","active","2026/12/Penta_11232026br_775_Profile.png"],
  ["Raquel Rodriguez","active","2026/11/RAQUEL_07272026sb_0032_notitle_Profile.png"],
  ["Rayo Americano","active","2025/10/rayo_profile.png"],
  ["Rey Mysterio","active","all/2025/02/Rey_Mysterio_Profile--4fedfa691c9ac3c8938c953a1fb0a8bd.png"],
  ["Roman Reigns","active","2026/05/Roman_Reigns_PROFILE.png"],
  ["Roxanne Perez","active","2026/08/Roxanne_Perez_PROFILE.png"],
  ["Royce Keys","active","2026/12/roycekeys_PROFILE.png"],
  ["Rusev","active","all/2025/04/Rusev_04212025rf_098_Profile--86d07e43e6fa49c789ee40bb7ec05827.png"],
  ["Seth Rollins","active","2026/05/SETH_ROLLINS_04132026sb_0095_Profile.png"],
  ["Sol Ruca","active","2026/07/Sol_Ruca_PROFILE-3.png"],
  ["Solo Sikoa","active","all/2025/06/SOLO_10042024ej_00384_Profile--ae796f2b5c5a8c408ec3e09dc5b3bad3.png"],
  ["Stephanie Vaquer","active","all/2024/10/StephanieVaquer_09242024AK_1145_Profile--088352bcc50c017c1708e7d67850ccd0.png"],
  ["Tatum Paxley","active","2026/02/Tatum-Paxley_12092025MP_0022_profile.png"]
];

const smackdownRoster = [
  ["Alexa Bliss","injured","2026/10/Alexa_Bliss_profile.png"]
];

function athleteSlug(name) {
  return name.normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const rosterSections = [
  {
    federation: "WWE",
    roster: "RAW",
    containerId: "raw-roster",
    athletes: rawRoster
  },
  {
    federation: "WWE",
    roster: "SmackDown",
    containerId: "smackdown-roster",
    athletes: smackdownRoster
  }
];

const rosterAthletes = new Map();

for (const section of rosterSections) {
  for (const [name, status, photo] of section.athletes) {

    const id = athleteSlug(name);

    if (rosterAthletes.has(id)) {
      throw new Error("Identificativo duplicato: " + id);
    }

    rosterAthletes.set(id, {
      name,
      status,
      federation: section.federation,
      roster: section.roster,
      photo: photo
        ? (photo.startsWith("https://")
          ? photo
          : wweImage + photo)
        : ""
    });
  }
}
