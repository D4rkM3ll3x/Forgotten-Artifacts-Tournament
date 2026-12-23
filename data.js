// Tournament data, shared by the English page (/) and the Russian page (/ru/).
// Edit this file only: both pages update together.

// Teams: [in-game name, faction, Discord]; '' = not given yet (shown as "?")
const T={
 a:{n:'Anglo-Soviet Treaty of 1942',p:[['Thentox','Astra Militarum','Thentox'],['Exarsist',"T'au",'exarsist']]},
 b:{n:'Team R',p:[['Гробовщик','Orks','.slizen'],['дядя ugrep','Space Marines','ugrep']]},
 c:{n:'What',p:[['Who','Adeptus Mechanicus','fonrir'],['Why','Space Marines','pepsioriginal'],['BlackCanario','Orks','blackcanario']]},
 d:{n:'Azure Legion of Phobetor',p:[['ddutch.guyy','Astra Militarum','Dutch_Guy'],['Peikko13','Space Marines','Peikko13']]},
 e:{n:'Space gypsies',p:[['ВАГХ','Chaos Space Marines','HUNTE44'],['Shishkosvin','Craftworld Aeldari','andruxavelichajshijizandrux']]},
 f:{n:'Daughters of the Four-Armed Emperor',p:[['Greed','Adepta Sororitas','Greed'],['Creme','Tyranids','CremeBrouillet']]},
 g:{n:'Gorky Boyz',p:[['Skifling','Craftworld Aeldari','Skifling'],['SHYMASTORM','Orks','SHYMASTORM']]},
 h:{n:'The B-Team',p:[['Johannes',"T'au",'Johannes'],['Blizzard','Craftworld Aeldari','Blizzard']]},
 i:{n:'Goal: one win',p:[['Saganaki117','Space Marines','xraptor117'],['hirondelle_3000','Adeptus Mechanicus','hirondelle_3000']]},
 j:{n:'Skill Issue',p:[['M3ll3x','Drukhari','M3ll3x'],['Fuziorak','Necrons','Fuziorak'],['peppi','Adepta Sororitas','peppi33']]},
 k:{n:'T36 Planes or GG',p:[['Nitro','Drukhari','koji._.'],['Graffy','Adeptus Mechanicus','Thegraffy']]},
 l:{n:'Armageddon Relics',p:[['snori','Astra Militarum','snori'],['Шрек','Orks','shefunkmyfetus']]},
 m:{n:'GL4L',p:[['Sanyos','Space Marines','sanyos7768'],['Slickback','Necrons','.patohitler']]},
 n:{n:'Ultrarabbis',p:[['dirolka','Adeptus Mechanicus','dirolka5361'],['Кощькц','Chaos Space Marines','merzota14_79828']]},
 // Line-up for a single wildcard game only, not a registered team (adhoc: not shown on the Teams page or in the qualifier)
 o:{n:'Last Minute',p:[['peppi','Adepta Sororitas','peppi33'],['Johannes',"T'au",'Johannes']],adhoc:1}

};

// Solo players without a team: [in-game name, faction, Discord, note]
const S=[
 ['OldManSart','Craftworld Aeldari','sart_rts',''],
 ['icestorm845','Adeptus Mechanicus','mothmanhighpriest',''],
 ['mefisto',"T'au",'mrhardcoree',''],

];

// Open Qualifier, 1–7 December: every game as [teamA, teamB, winner or '', status].
// Game in progress: start the status with '!', e.g. '!Tue, Dec 1 · 7:45 PM UTC' (shows "Playing now").
// Optional 5th entry: line-up for this game, e.g. {j:['M3ll3x','Fuziorak']} (otherwise all team players are shown; use {} to skip).
// Optional 6th entry: a short note shown under the game, e.g. how it was won.
// Scheduled game: winner '' and a date as status, e.g. ['a','b','','Tue 3 Dec, 19:00 CET']. Played game: ['a','b','a'].
// Teams may play one or more games against any registered team. The best QCUT teams advance.
const QCUT=10;
// Places right below the cut that may still advance as Wildcards (Style Points, organizer decides).
const QWC=2;
// Qualifier finished? Shows "Completed" next to the qualifier headings.
const QDONE=true;
// Teams in the Main Event (decided by the organizer after the qualifier, ties included).
const MAIN=['h','g','j','a','f','e','l','b','k','c'];
// Number of wildcard places in the Main Event. The wildcard teams change from round to round (chosen by the organizer),
// so the overview only shows "Wildcard" bubbles; the wildcard game itself is entered in R like any other game.
const WCS=2;
// Teams that left the Main Event (cannot continue). Shown at the bottom of the standings as "Eliminated", without a place.
const OUT=['l'];
const QG=[
 ['j','g','g','Tue, Dec 1 · 4:15 PM UTC · Turn 27',{j:['M3ll3x','peppi']},"Finished by an Ork boss 2v1 rush on M3ll3x's city."],
 ['j','g','g','Tue, Dec 1 · 5:30 PM UTC · Turn 38',{j:['M3ll3x','peppi']},'Da Boss Again'],
 ['h','i','h','Tue, Dec 1 · 7:30 PM UTC',{},'Double Production Opener > Double Crane'],
 ['a','g','a','Tue, Dec 1 · 7:45 PM UTC',{},'A scan, a Basilisk and a Seeker Missile go into a bar'],
 ['f','m','f','Wed, Dec 2 · 6:15 PM GMT-6 (Thu, Dec 3 · 12:15 AM UTC, midnight)',{},"It's not over until it's over, mate"],
 ['j','k','j','Thu, Dec 3 · 1:00 PM UTC · Turn 57',{j:['M3ll3x','Fuziorak']},'Wyched to death'],
 ['l','c','l','Fri, Dec 4 · 10:00 PM UTC · Turn 34',{},'Axed Warboss finds a Pathcutter'],
 ['e','b','e','Sun, Dec 6',{},'You can run, but you cannot hide'],
 ['i','h','h','Sun, Dec 6 · 5:00 PM UTC',{},'8 Books, 3 Cranes... and planes'],
 ['l','b','b','Sun, Dec 6 · 5:00 PM UTC',{},'Devastating food issues'],
 ['j','n','j','Sun, Dec 6 · 6:00 PM UTC',{j:['peppi','Fuziorak']},'Flayed and repented']
];

// Main Event rounds: one array per round, each match [teamA, teamB, winner or '', status]
// Use '_' as team key for a slot that is not decided yet.
// Game not played (technical forfeit): enter the winner and add ff:1 to the 5th entry, e.g. {ff:1} (shows "Forfeit" instead of "Played").
// Status 'Not scheduled yet' is translated automatically; any other text (e.g. a date) is shown as written.
const R=[
 // Round 1
 [['e','a','a','Sat, Dec 12 · 5:00 PM UTC',{},'Backdoor action'],['h','g','g','Mon, Dec 14 · 6:00 PM UTC',{},'Last minute action'],['l','j','j','Mon, Dec 14 · 7:00 PM UTC',{j:['M3ll3x','Fuziorak']},'MVBeeees'],['k','c','c','Fri, Dec 11 · 5:00 PM UTC',{c:['Why','BlackCanario']},'Burn it Baby'],['f','b','b','Sun, Dec 13 · 5:00 PM UTC',{},'How to turn a 2v2 into a 1v1'],['i','n','i','Sat, Dec 12 · 8:30 AM UTC',{},'4 Books and affordable Intelligence']],
 // Round 2
 [['c','a','c','Sun, Dec 20 · 5:00 PM UTC',{c:['Why','BlackCanario']},'67 Research, why not?'],['b','g','g','Wed, Dec 16 · 4:00 PM UTC',{},'If in doubt, pull out'],['h','j','j','Tue, Dec 22 · 6:00 PM UTC',{j:['M3ll3x','peppi'],ff:1},'Technical forfeit by The B-Team'],['l','e','e','Fri, Dec 18 · 5:00 PM UTC',{ff:1},'Technical forfeit by Armageddon Relics'],['f','k','f','Sun, Dec 20 · 10:00 PM UTC',{},'Greed can kill you'],['i','o','o','Sat, Dec 19 · 10:00 AM UTC',{},'Mortified']],
 // Round 3 (draft)
 [['g','c','','Not scheduled yet'],['j','e','','Not scheduled yet'],['b','a','','Not scheduled yet'],['h','k','','Not scheduled yet'],['f','_','','Not scheduled yet']],
 [],[]
];

// Style Points, highest first: [team key, points, reason]
const SP=[
 ['b',60,'50 for saving their Warboss by founding a city, 10 for a Captain who teleported in and then used the ring'],
 ['c',50,'50 for forcing me to change the rules by using an exploit'],
 ['i',45,'40 for stealing back their Castellan, 5 for a naming convention that made the commentators laugh'],
 ['e',30,'30 for backdooring Exarsist and killing a city'],
 ['n',25,'25 for stealing a Castellan'],
 ['l',10,'10 for snori deleting HWT to spawn an extra bee'],
 ['f',5,'5 for being able to get a compliment out of Thentox'],
 ['g',5,'5 for a Warboss who survived. Either very lucky or very skilled?']
];
