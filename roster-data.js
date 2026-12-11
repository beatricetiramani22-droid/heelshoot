// HEELSHOOT — elenco condiviso tra roster e profili.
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


  ["Bron Breakker","active","2026/11/Bron_Breakker_Profile.png"],
  ["Bronco Nima","active","2026/12/bronco_PROFILE.png"],
["Carmelo Hayes","active","2026/11/Melo_11162026MM_16319_Profile.png"],
["Chad Gable","active","2026/07/Chad_06292026ca_091_PROFILE_0.png"],


  ["Cruz Del Toro","active","2026/07/Cruz_Del_Toro_05302026EG_0021_Profile.png"],
 ["Cruz Montana","active","2026/11/Cruz_11162026MM_16262_Profile.png"],
 ["Dominik Mysterio","active","2026/09/dommysterio_PROFILE.png"],
  ["Dragon Lee","active","all/2023/04/DragonLee_PROFILE--1f4a6234a174e11bd6c26fda0292e73f.png"],
 ["El Grande Americano","active","2026/10/elgrande_Americano_PROFILE.png"],
  ["Ethan Page","active","2026/11/EthanPage_11022026RW_2300_Profile.png"],
 ["Ivy Nile","active","2026/03/Ivy_Nile_PROFILE.png"],
  ["IYO SKY","active","https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHu-OllnLgY0NZcO44jT_wITzFRECWXqXK42UoS6diEg&s=10"],
  ["Jacob Fatu","active","2026/12/Jacubfatu_PROFILE.png"],
  ["Jaida Parker","active","2026/12/jaida_PROFILE.png"],
  ["JD McDonagh","active","2026/08/JD_PROFILE.png"],
  ["Je'Von Evans","active","https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrcff1aOnj-Hgkt8Qspzuaae2-H-y_IA7ynB4X7_H5nQ&s=10"],
  ["Jey Uso","active","2026/12/jeyuso_PROFILE.png"],
 ["Jimmy Uso","active","2026/05/Jimmy_Uso_PROFILE.png"],
  ["Joe Hendry","active","2026/04/Joe_Hendry_PROFILE.png"],
  ["LA Knight","active","2026/05/LA_Kniggt_PROFILE.png"],
  ["Liv Morgan","active","https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/b0816407-a1dd-41ef-b9a7-c127be3b0915/dlctwoz-5624bbfd-db2e-4697-8d62-a5f5a3494ae1.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiIvZi9iMDgxNjQwNy1hMWRkLTQxZWYtYjlhNy1jMTI3YmUzYjA5MTUvZGxjdHdvei01NjI0YmJmZC1kYjJlLTQ2OTctOGQ2Mi1hNWY1YTM0OTRhZTEucG5nIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.6jOePK2zUKy-kNr5c5ME_sHW5CrXVxUzRlcKcoIpVUU"],
  ["Logan Paul","injured","all/2022/07/Logan_Paul_PROFILE--479a7c8503950ea02f1b6f2819b79f81.png"],
  ["Lola Vice","active","2026/06/Loyla_07132025ca_071_Profile.png"],
  ["Lucien Price","active","2026/11/Lucien_Price_PROFILE.png"],
  ["Lyra Valkyria","active","2026/07/Lyra_PROFILE.png"],
  ["Maxxine Dupri","active","2026/08/Maxxine_PROFILE.png"],
  ["Montez Ford","injured","2026/07/PROFITS_05042026RW_4936_Profile.png"],
  ["Nattie","active","2026/02/Nattie_PROFILE.png"],
 ["Oba Femi","active","2026/05/Oba_Femi_PROFILE.png"],
 ["Otis","active","2026/08/Otis_PROFILE.png"],
  ["Penta","active","https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnOKnsI5NUxHeAGFjnIlRK5U4eido83sRoP7hFbxNUWw&s=10"],
 ["Raquel Rodriguez","active","2026/11/RAQUEL_07272026sb_0032_notitle_Profile.png"],
  ["Rayo Americano","active","2025/10/rayo_profile.png"],
 ["Rey Mysterio","active","all/2025/02/Rey_Mysterio_Profile--4fedfa691c9ac3c8938c953a1fb0a8bd.png"],
 ["Roman Reigns","active",""],
  ["Roxanne Perez","active","2026/08/Roxanne_Perez_PROFILE.png"],
  ["Royce Keys","active","2026/12/roycekeys_PROFILE.png"],
  ["Rusev","active","all/2025/04/Rusev_04212025rf_098_Profile--86d07e43e6fa49c789ee40bb7ec05827.png"],
  ["Seth Rollins","active","2026/05/SETH_ROLLINS_04132026sb_0095_Profile.png"],
  ["Sol Ruca","active","2026/07/Sol_Ruca_PROFILE-3.png"],
  ["Solo Sikoa","active","all/2025/06/SOLO_10042024ej_00384_Profile--ae796f2b5c5a8c408ec3e09dc5b3bad3.png"],
  ["Stephanie Vaquer","active","all/2024/10/StephanieVaquer_09242024AK_1145_Profile--088352bcc50c017c1708e7d67850ccd0.png"],


];

const smackdownRoster = [
["Brie Bella","injured","2026/03/Bella_03202026ca_030_Profile.png"],
["Charlotte Flair","active","2025/11/Charlotte_Profile.png"],
["Tatum Paxley","active","2026/02/Tatum-Paxley_12092025MP_0022_profile.png"],
["Angel", "active", ""],
["Axiom", "active", ""],
["Baron Corbin", "active", ""],
["Berto", "active", ""],
["CM Punk", "active", ""],
["Cody Rhodes", "active", ""],
["Damian Priest", "active", ""],
["Danhausen", "active", ""],
["Drew McIntyre", "active", ""],
["Elton Prince", "injured", ""],
["Erik", "active", ""],
["Finn Balor", "active", "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/07/Finn_07102026MM_25382_Profile.png"],
["Gunther", "active", "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/02/GUNTHER_07122025gd_0142_Profile.png"],
["Ivar", "active", ""],
["Johnny Gargano", "active", ""],
["Kevin Owens", "active", "https://www.wwe.com/f/styles/talent_champion_lg/public/2026/08/KevinOwens_PROFILE.png"],
["Kit Wilson", "active", ""],
["Kyoki", "active", ""],
["Matt Cardona", "injured", ""],
["The Miz", "active", ""],
["Nathan Frazer", "active", ""],
["R-Truth", "active", ""],
["Randy Orton", "active", ""],
["Rey Fenix", "active", ""],
["Ricky Saints", "active", ""],
["Sami Zayn", "active", "https://www.thesmackdownhotel.com/images/wrestling/wrestlers/full-body/sami-zayn.png"],
["Shinsuke Nakamura", "active", ""],
["Talla Tonga", "active", ""],
["Tama Tonga", "active", ""],
["Trick Williams", "active", ""],
["B-Fab", "active", ""],
["Bianca Belair", "inactive", ""],
["Blake Monroe", "active", ""],
["Candice LeRae", "active", ""],
["Chelsea Green", "active", "https://www.wwe.com/f/styles/talent_champion_lg/public/all/2025/06/CHELSEA_01102025ej_00647_Profile--fc1f8351757c9acea0e887bfcf97d58c.png"],
["Fallon Henley", "active", ""],
["Giulia", "active", ""],
["Jade Cargill", "active", ""],
["Jacy Jayne", "active", ""],
["Jordynne Grace", "inactive", ""],
["Kiana James", "active", ""],
["Lainey Reid", "active", ""],
["Lash Legend", "active", ""],
["Michin", "active", ""],
["Naomi", "inactive", ""],
["Nia Jax", "active", ""],
["Paige", "active", ""],
["Piper Niven", "injured", ""],
["Rhea Ripley", "injured", ""],
["Tiffany Stratton", "active", "https://www.thesmackdownhotel.com/images/wrestling/wrestlers/full-body/tiffany-stratton.png"],


 
["Alexa Bliss","injured","2026/10/Alexa_Bliss_profile.png"],

];

function athleteSlug(name) {
  return name.normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}


const nxtRoster = [["Brad Baylor", "active", ""], ["Brooks Jensen", "active", ""], ["Channing Stacks Lorenzo", "active", ""], ["Charlie Dempsey", "active", ""], ["Cutler James", "active", ""], ["Dion Lennox", "active", ""], ["Dorian Van Dux", "active", ""], ["EK Prosper", "active", ""], ["Elio LeFleur", "active", ""], ["Grayson Waller", "active", ""], ["Hank Walker", "active", ""], ["Jackson Drake", "active", ""], ["Josh Briggs", "active", ""], ["Kale Dixon", "active", ""], ["Lexis King", "active", ""], ["Myles Borne", "active", ""], ["Naraku", "active", ""], ["Niko Vance", "active", ""], ["Noam Dar", "active", ""], ["Osiris Griffin", "active", ""], ["Ricky Smokes", "active", ""], ["Romeo Moreno", "active", ""], ["Saquon Shugars", "active", ""], ["Sean Legacy", "active", ""], ["Shawn Spears", "active", ""], ["Shiloh Hill", "active", ""], ["Tank Ledger", "active", ""], ["Tavion Heights", "active", ""], ["Tony D’Angelo", "active", ""], ["Tristan Angels", "active", ""], ["Uriah Connors", "active", ""], ["Zilla Fatu", "active", ""], ["Arianna Grace", "active", ""], ["Izzi Dame", "active", ""], ["Kali Armstrong", "active", ""], ["Karmen Petrovic", "active", ""], ["Kelani Jordan", "active", ""], ["Kendal Grey", "active", ""], ["Layla Diggs", "injured", ""], ["Lizzy Rain", "active", ""], ["Myka Lockwood", "active", ""], ["Nikkita Lyons", "active", ""], ["Reina Volcan", "active", ""], ["Skylar Raye", "active", ""], ["Thea Hail", "active", ""], ["Wren Sinclair", "active", ""], ["Zaria", "active", ""]];
const aewRoster = [["AR Fox", "unknown", ""], ["Aaron Solo", "unknown", ""], ["Ace Austin", "unknown", ""], ["Action Andretti", "unknown", ""], ["Adam Cole", "unknown", ""], ["Adam Page", "unknown", ""], ["Adam Copeland", "unknown", ""], ["Alec Price", "unknown", ""], ["Alex Reynolds", "unknown", ""], ["Alex Shelley", "unknown", ""], ["Alex Windsor", "unknown", ""], ["Andrade El Idolo", "unknown", ""], ["Angelico", "unknown", ""], ["Angelo Parker", "unknown", ""], ["Anna Jay", "unknown", ""], ["Anthony Bowens", "unknown", ""], ["Anthony Ogogo", "unknown", ""], ["Ariel Levy", "unknown", ""], ["Ariya Daivari", "unknown", ""], ["Athena", "unknown", ""], ["Austin Gunn", "unknown", ""], ["Austin Creed", "unknown", ""], ["Bandido", "unknown", ""], ["Big Boom AJ", "unknown", ""], ["Billy Gunn", "unknown", ""], ["Bishop Kaun", "unknown", ""], ["Blake Christian", "unknown", ""], ["Bobby Lashley", "unknown", ""], ["Brandon Cutler", "unknown", ""], ["Brian Cage", "unknown", ""], ["Britt Baker D.M.D", "unknown", ""], ["Brody King", "unknown", ""], ["Bryan Keith", "unknown", ""], ["Buddy Matthews", "unknown", ""], ["Carlie Bravo", "unknown", ""], ["Cash Wheeler", "unknown", ""], ["Chris Jericho", "unknown", ""], ["Chris Sabin", "unknown", ""], ["Christian Cage", "unknown", ""], ["Clark Connors", "unknown", ""], ["Claudio Castagnoli", "unknown", ""], ["Colt Cabana", "unknown", ""], ["Colten Gunn", "unknown", ""], ["Dani Luna", "unknown", ""], ["Daniel Garcia", "unknown", ""], ["Dante Martin", "unknown", ""], ["Darby Allin", "unknown", ""], ["Darius Martin", "unknown", ""], ["David Finlay", "unknown", ""], ["Dax Harwood", "unknown", ""], ["Deonna Purrazzo", "unknown", ""], ["Dezmond Xavier", "unknown", ""], ["Diamante", "unknown", ""], ["Dralistico", "unknown", ""], ["Drew Kasper", "unknown", ""], ["Dustin Rhodes", "unknown", ""], ["Eddie Kingston", "unknown", ""], ["El Clon", "unknown", ""], ["Emi Sakura", "unknown", ""], ["Evil Uno", "unknown", ""], ["Gabe Kidd", "unknown", ""], ["Griff Garrison", "unknown", ""], ["HOOK", "unknown", ""], ["Harley Cameron", "unknown", ""], ["Hechicero", "unknown", ""], ["Hikaru Shida", "unknown", ""], ["Hologram", "unknown", ""], ["Hyan", "unknown", ""], ["Ilja Dragunov", "unknown", ""], ["Isiah Kassidy", "unknown", ""], ["Jack Perry", "unknown", ""], ["Jacob Kasper", "unknown", ""], ["Jake Doyle", "unknown", ""], ["James Drake", "unknown", ""], ["Jamie Hayter", "unknown", ""], ["Jay Lethal", "unknown", ""], ["Jay White", "unknown", ""], ["John Silver", "unknown", ""], ["Johnny TV", "unknown", ""], ["Jon Moxley", "unknown", ""], ["Jordan Oliver", "unknown", ""], ["Josh Alexander", "unknown", ""], ["Josh Woods", "unknown", ""], ["Juice Robinson", "unknown", ""], ["Julia Hart", "unknown", ""], ["Kamille", "unknown", ""], ["Katsuyori Shibata", "unknown", ""], ["Kazuchika Okada", "unknown", ""], ["Keith Lee", "unknown", ""], ["Kenny Omega", "unknown", ""], ["Kevin Knight", "unknown", ""], ["Kip Sabian", "unknown", ""], ["Kofi", "unknown", ""], ["Komander", "unknown", ""], ["Konosuke Takeshita", "unknown", ""], ["Kota Ibushi", "unknown", ""], ["Kris Statlander", "unknown", ""], ["Kyle Fletcher", "unknown", ""], ["Kyle O’Reilly", "unknown", ""], ["Lance Archer", "unknown", ""], ["Lee Johnson", "unknown", ""], ["Lee Moriarty", "unknown", ""], ["Leila Grey", "unknown", ""], ["Lena Kross", "unknown", ""], ["Lio Rush", "unknown", ""], ["Luchasaurus", "unknown", ""], ["MJF", "unknown", ""], ["Mansoor", "unknown", ""], ["Marina Shafir", "unknown", ""], ["Mark Briscoe", "unknown", ""], ["Mark Davis", "unknown", ""], ["Marq Quen", "unknown", ""], ["Mason Madden", "unknown", ""], ["Matt Menard", "unknown", ""], ["Matt Sydal", "unknown", ""], ["Matt Jackson", "unknown", ""], ["Maya World", "unknown", ""], ["Megan Bayne", "unknown", ""], ["Mercedes Moné", "unknown", ""], ["Mike Bailey", "unknown", ""], ["Mike Bennett", "unknown", ""], ["Mina Shirakawa", "unknown", ""], ["Myron Reed", "unknown", ""], ["Máscara Dorada", "unknown", ""], ["Místico", "unknown", ""], ["Nick Jackson", "unknown", ""], ["Nick Wayne", "unknown", ""], ["Nyla Rose", "unknown", ""], ["Orange Cassidy", "unknown", ""], ["Ortiz", "unknown", ""], ["PAC", "unknown", ""], ["Penelope Ford", "unknown", ""], ["Persephone", "unknown", ""], ["Peter Avalon", "unknown", ""], ["Preston Vance", "unknown", ""], ["QT Marshall", "unknown", ""], ["Queen Aminata", "unknown", ""], ["Red Velvet", "unknown", ""], ["Ricochet", "unknown", ""], ["Riho", "unknown", ""], ["Rocky Romero", "unknown", ""], ["Roderick Strong", "unknown", ""], ["Ruby Soho", "unknown", ""], ["Rush", "unknown", ""], ["Sammy Guevara", "unknown", ""], ["Samoa Joe", "unknown", ""], ["Satnam Singh", "unknown", ""], ["Scorpio Sky", "unknown", ""], ["Serena Deeb", "unknown", ""], ["Serpentico", "unknown", ""], ["Shane Taylor", "unknown", ""], ["Shawn Dean", "unknown", ""], ["Shelton Benjamin", "unknown", ""], ["Skye Blue", "unknown", ""], ["Swerve Strickland", "unknown", ""], ["The Beast Mortos", "unknown", ""], ["The Blade", "unknown", ""], ["The Butcher", "unknown", ""], ["Thekla", "unknown", ""], ["Thunder Rosa", "unknown", ""], ["Toa Liona", "unknown", ""], ["Tommaso Ciampa", "unknown", ""], ["Toni Storm", "unknown", ""], ["Tony Nese", "unknown", ""], ["Trent Beretta", "unknown", ""], ["Truth Magnum", "unknown", ""], ["Turbo Floyd", "unknown", ""], ["Wardlow", "unknown", ""], ["Wheeler Yuta", "unknown", ""], ["Will Ospreay", "unknown", ""], ["Willow Nightingale", "unknown", ""], ["Yuka Sakazaki", "unknown", ""], ["Zachary Wentz", "unknown", ""], ["Zack Gibson", "unknown", ""], ["Zayda Steel", "unknown", ""]];
const njpwRoster = [["Aaron Wolf", "unknown", ""], ["Alex Zayne", "unknown", ""], ["Andrade El Idolo", "unknown", ""], ["Atlantis Jr.", "unknown", ""], ["Boltin Oleg", "unknown", ""], ["Callum Newman", "unknown", ""], ["Chase Owens", "unknown", ""], ["Clark Connors", "unknown", ""], ["DOUKI", "unknown", ""], ["Daiki Nagai", "unknown", ""], ["David Finlay", "unknown", ""], ["Dick Togo", "unknown", ""], ["Don Fale", "unknown", ""], ["Drilla Moloney", "unknown", ""], ["El Desperado", "unknown", ""], ["El Phantasmo", "unknown", ""], ["Francesco Akira", "unknown", ""], ["Gabe Kidd", "unknown", ""], ["Gedo", "unknown", ""], ["Great-O-Khan", "unknown", ""], ["HENARE", "unknown", ""], ["Hartley Jackson", "unknown", ""], ["Hirooki Goto", "unknown", ""], ["Jado", "unknown", ""], ["Jake Lee", "unknown", ""], ["Jakob Austin Young", "unknown", ""], ["Jeff Cobb", "unknown", ""], ["Jon Moxley", "unknown", ""], ["KUSHIDA", "unknown", ""], ["Katsuya Murashima", "unknown", ""], ["Kevin Knight", "unknown", ""], ["Konosuke Takeshita", "unknown", ""], ["Kosei Fujita", "unknown", ""], ["Masatora Yasuda", "unknown", ""], ["Máscara Dorada", "unknown", ""], ["Master Wato", "unknown", ""], ["Mikey Nicholls", "unknown", ""], ["Místico", "unknown", ""], ["OKUMURA", "unknown", ""], ["OSKAR", "unknown", ""], ["Ren Narita", "unknown", ""], ["Robbie Eagles", "unknown", ""], ["Robbie X", "unknown", ""], ["Rocky Romero", "unknown", ""], ["Ryohei Oiwa", "unknown", ""], ["Ryusuke Taguchi", "unknown", ""], ["SANADA", "unknown", ""], ["SHO", "unknown", ""], ["Satoshi Kojima", "unknown", ""], ["Shane Haste", "unknown", ""], ["Shingo Takagi", "unknown", ""], ["Shoma Kato", "unknown", ""], ["Shota Umino", "unknown", ""], ["Shun Skywalker", "unknown", ""], ["Soberano Jr.", "unknown", ""], ["TAKA Michinoku", "unknown", ""], ["Taichi", "unknown", ""], ["Taiji Ishimori", "unknown", ""], ["Taisei Nakahara", "unknown", ""], ["Tatsuya Matsumoto", "unknown", ""], ["Templario", "unknown", ""], ["Titán", "unknown", ""], ["Togi Makabe", "unknown", ""], ["Tomoaki Honma", "unknown", ""], ["Tomohiro Ishii", "unknown", ""], ["Toru Yano", "unknown", ""], ["Ultimo Guerrero", "unknown", ""], ["Will Ospreay", "unknown", ""], ["YOH", "unknown", ""], ["YOSHI-HASHI", "unknown", ""], ["Yoshinobu Kanemaru", "unknown", ""], ["Yota Tsuji", "unknown", ""], ["Yuji Nagata", "unknown", ""], ["Yujiro Takahashi", "unknown", ""], ["Yushin Hatazawa", "unknown", ""], ["Yuto-Ice", "unknown", ""], ["Yuya Uemura", "unknown", ""], ["Zack Sabre Jr.", "unknown", ""], ["Zane Jay", "unknown", ""]];
const rosterSections = [
 {federation:'WWE',roster:'RAW',athletes:rawRoster,source:'https://www.fightful.com/wrestling/complete-wwe-roster/'},
 {federation:'WWE',roster:'SmackDown',athletes:smackdownRoster,source:'https://www.fightful.com/wrestling/complete-wwe-roster/'},
 {federation:'WWE',roster:'NXT',athletes:nxtRoster,source:'https://www.fightful.com/wrestling-news/full-wwe-nxt-rosters'},
 {federation:'AEW',roster:'AEW',athletes:aewRoster,source:'https://www.allelitewrestling.com/roster'},
 {federation:'NJPW',roster:'NJPW',athletes:njpwRoster,source:'https://www.njpw1972.com/'},
 {federation:'AAA',roster:'AAA',athletes:[],source:'https://www.luchalibreaaa.com/'}
];
const rosterAthletes = new Map();
const rosterEntries=[];
for(const section of rosterSections){
 for(const [name,status,photo] of section.athletes){
  const slug=athleteSlug(name);
  const id=rosterAthletes.has(slug)?slug+'-'+section.federation.toLowerCase()+'-'+section.roster.toLowerCase():slug;
  const entry={id,name,status,federation:section.federation,roster:section.roster,source:section.source,photo:photo?(photo.startsWith('https://')?photo:wweImage+photo):''};
  rosterAthletes.set(id,entry);rosterEntries.push(entry);
 }
}
