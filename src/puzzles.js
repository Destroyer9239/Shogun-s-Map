// Clues describe geography and places already established by c.1450.
// Sources are attached to individual evidence, not generated at runtime.
const source=(title,url)=>({title,url});
const unesco=(id,title)=>source(`UNESCO · ${title}`,`https://whc.unesco.org/en/list/${id}/`);
export const puzzles = [
  {
    id:'the-capital-in-the-basin',answer:'yamashiro',title:'A letter from the capital',
    clues:[
      'Seek an inland province on Honshū. It lies near the heart of the map, far from the northern frontier.',
      'It lies immediately west of Ōmi, the province surrounding Lake Biwa.',
      'Yamato lies to its south. The province you seek is much smaller than its eastern neighbor.',
      'Its city of Kyoto is the home of the imperial court and the Ashikaga shoguns.',
      'Find the small province marked Yamashiro, just west of the lake.'
    ],
    explanation:'Yamashiro contains Kyoto, the imperial capital from 794 and the seat of the Ashikaga shoguns. Around 1450, courtly, religious, and warrior cultures met here. These are province boundaries, not the limits of the shogun’s political control.',
    sources:[unesco(688,'Ancient Kyoto'),source('The Metropolitan Museum of Art · Muromachi period','https://www.metmuseum.org/essays/muromachi-period-1392-1573')]
  },
  {
    id:'the-great-lake',answer:'omi',title:'The water at the center',
    clues:['Look inland on Honshū, in the central part of the map.','A conspicuous lake lies inside this province. No sea touches its boundary.','Yamashiro lies to the west and Mino to the east.','This province surrounds Lake Biwa, Japan’s largest lake.','Its name is Ōmi. Find the province wrapped around the blue lake.'],
    explanation:'Ōmi surrounds Lake Biwa, an important geographical link beside the capital region. Its lake makes this province unusually easy to recognize on a historical map. Ōmi is a historical province; Shiga is the modern prefecture associated with the area.',
    sources:[source('Japan Water Agency · Lake Biwa','https://www.water.go.jp/honsya/honsya/english/dams/lake_biwa.html'),unesco(688,'Kyoto, Uji and Ōtsu')]
  },
  {
    id:'an-older-capital',answer:'yamato',title:'Before Kyoto',
    clues:['Seek a landlocked province in the central part of Honshū.','It is south of Yamashiro and north of the long coastal province of Kii.','Kawachi lies along its western side.','Nara, Japan’s capital from 710 to 784, lies here. Its temples long predate our journey.','Choose Yamato, the inland province above Kii.'],
    explanation:'Yamato contains Nara, whose eighth-century capital and religious institutions shaped Japanese culture long before the Muromachi period. The clue refers to the historic sites, not to a claim that every building visible today survives unchanged from 1450.',
    sources:[unesco(870,'Ancient Nara')]
  },
  {
    id:'pilgrims-on-the-peninsula',answer:'kii',title:'Paths through the cedars',
    clues:['A province on Honshū opens onto the Pacific Ocean.','Look for a broad peninsula south of the capital region.','This province wraps around the south of Yamato.','Kōyasan and the Kumano pilgrimage landscape belong to this mountainous southern region.','Choose Kii, along the southern and western edges of the peninsula.'],
    explanation:'Kii’s mountains were part of a sacred landscape linked by pilgrimage routes to Nara and Kyoto. The Kumano and Kōyasan traditions were well established before 1450. UNESCO’s wider Kii Mountains property also extends into neighboring historical provinces.',
    sources:[unesco(1142,'Kii Mountains and pilgrimage routes')]
  },
  {
    id:'the-shrine-by-the-bay',answer:'ise',title:'A road to the sacred groves',
    clues:['Find a coastal province in central Honshū, facing water to the east.','It runs along the eastern side of the peninsula below the Lake Biwa region.','Small Iga lies inland to its west; Shima lies near its southeastern end.','The great shrine complex of Ise Jingū is found here.','Choose Ise, the long province above tiny Shima.'],
    explanation:'Ise takes its name from the province that contains Ise Jingū. The shrine’s worship and rebuilding tradition long predate 1450. Its sacred origin narratives are religious traditions; the game does not treat their legendary dates as verified events.',
    sources:[source('Ise Jingū · About the shrine','https://www.isejingu.or.jp/en/about/index.html'),source('Ise Jingū · History of rebuilding','https://www.isejingu.or.jp/sengu/senguhistory.html')]
  },
  {
    id:'the-northern-shore',answer:'izumo',title:'Where the gods gather',
    clues:['Travel west of the capital along Honshū’s northern coastline.','This province faces the Sea of Japan, not the Inland Sea.','It lies between Iwami to the west and Hōki to the east.','An ancient shrine here is now widely known as Izumo Taisha. Its traditions appear in early Japanese chronicles.','Choose Izumo on the coast below the Oki Islands.'],
    explanation:'Izumo’s shrine traditions were already ancient in the medieval period. Today’s familiar name, Izumo Taisha, helps identify the site; it was historically also called Kizuki. Stories of gathering deities belong to religious tradition, not documented political history.',
    sources:[source('JNTO · Divine inspiration at Izumo Taisha','https://www.japan.travel/en/experiences-in-japan/1953/')]
  },
  {
    id:'the-tidal-shrine',answer:'aki',title:'A shrine above the tide',
    clues:['Seek a province in western Honshū with a southern coast.','It faces the Inland Sea across from Shikoku.','Suō lies west of it, while Bingo lies to the east.','Itsukushima Shrine, shaped by twelfth-century patronage, stands on an island off this coast.','Choose Aki, on the Inland Sea between Suō and Bingo.'],
    explanation:'Aki includes Itsukushima, whose shrine complex developed its celebrated waterside form during the twelfth century. It was an established sacred place by 1450. Modern Hiroshima city and its later castle are deliberately absent from these clues.',
    sources:[unesco(776,'Itsukushima Shinto Shrine')]
  },
  {
    id:'the-small-northern-province',answer:'sanuki',title:'Across the Inland Sea',
    clues:['Leave Honshū. The answer lies on Shikoku.','It is on the north side of that island, facing the Inland Sea.','It is smaller than Iyo, Tosa, and Awa, Shikoku’s other three provinces.','The Yashima battlefield recalls fighting between the Minamoto and Taira in the twelfth century.','Choose Sanuki, the small province along Shikoku’s northeastern coast.'],
    explanation:'Sanuki occupied northeastern Shikoku. Yashima is remembered for fighting in the Genpei War, centuries before our setting. The shape and north-facing coastline are enough to distinguish it without knowing the battle story.',
    sources:[source('JNTO · Yashima','https://www.japan.travel/en/spot/1977/')]
  },
  {
    id:'the-former-shoguns-seat',answer:'sagami',title:'The bronze witness',
    clues:['Look to eastern Honshū for a province facing the Pacific.','Musashi lies to its north, and the narrow Izu Peninsula is farther west.','This province lies southeast of inland Kai.','Kamakura is here. Casting of its great bronze Buddha began around 1252.','Choose Sagami, on the coast south of Musashi.'],
    explanation:'Sagami contains Kamakura, the earlier center of warrior government. The Great Buddha was already present by the Muromachi period. The clue uses the approximate casting date; the origins of its commission remain uncertain.',
    sources:[source('Kamakura Tourism Association · Great Buddha','https://visit.trip-kamakura.com/japanheritage/english/japanheritage-en/21487.html')]
  },
  {
    id:'mountain-country',answer:'shinano',title:'Beyond the mountain passes',
    clues:['Seek a large landlocked province in central Honshū.','It stretches north to south between several smaller provinces.','Hida lies to the west; Kai lies toward its southeast.','Zenkō-ji, an established center of Buddhist worship in what is now Nagano, lies here.','Choose Shinano, the tall inland province east of Hida.'],
    explanation:'Shinano is a mountain province associated with the region now called Nagano. Zenkō-ji’s institutional history predates 1450. The temple dates its origin to 642; the game does not present its sacred image’s traditional origin story as independently verified history.',
    sources:[source('Zenkō-ji · Temple history','https://www.zenkoji.jp/en/'),source('Zenkō-ji · Documentary history','https://www.zenkoji.jp/about/')]
  },
  {
    id:'a-zen-retreat',answer:'kai',title:'A retreat among mountains',
    clues:['An inland province east of the central mountains is your destination.','It lies southeast of Shinano, with Suruga toward its south.','Sagami lies to its southeast, beyond the inland basin.','Erin-ji was founded here in 1330, when Musō Soseki was invited to establish a Zen temple.','Choose Kai, the compact landlocked province above Suruga.'],
    explanation:'Kai includes the Kōfu basin and Erin-ji. The temple’s own history records its foundation in 1330. Later associations with Takeda Shingen are excluded because they belong to the sixteenth century, after our c.1450 setting.',
    sources:[source('Erin-ji · Founding history (Japanese)','https://erinji.jp/history/erinji')]
  },
  {
    id:'a-place-for-meditation',answer:'echizen',title:'The temple of eternal peace',
    clues:['Seek a province on Honshū’s Sea of Japan side.','It lies northwest of the province containing Lake Biwa.','Wakasa lies to its southwest, and Kaga lies to its northeast.','Dōgen founded Eihei-ji here in 1244 as a place for Zen practice.','Choose Echizen, between Wakasa and Kaga.'],
    explanation:'Echizen contains Eihei-ji, founded by Dōgen in 1244. The institution was more than two centuries old by 1450. The clue concerns its foundation, not the dates of the temple buildings seen by visitors today.',
    sources:[source('Eiheiji town · Temple history','https://www.eiheiji.jp/en/')]
  },
  {
    id:'earth-and-fire',answer:'bizen',title:'The potter’s province',
    clues:['Look west of the capital, on Honshū’s Inland Sea coast.','This small province faces toward northeastern Shikoku.','Harima lies to its east; Bitchū lies to its west.','Its potters made durable, unglazed wares during the medieval period, especially around Inbe.','Choose Bizen, the coastal province south of Mimasaka.'],
    explanation:'Bizen pottery developed into practical everyday wares from the late Heian into the Kamakura period. This tradition was established before 1450. The province is also known for swordmaking, but the puzzle can be solved from its coastal position alone.',
    sources:[source('Bizen City · Pottery and its beauty','https://www.city.bizen.lg.jp/site/bizen/632.html')]
  },
  {
    id:'a-scholar-remembered',answer:'chikuzen',title:'The scholar’s resting place',
    clues:['The answer is on Kyūshū, the southwestern main island.','Look along its northern side, facing the sea toward the Asian continent.','Hizen lies to its west, and Buzen lies to its east.','Dazaifu Tenmangū began at Sugawara Michizane’s grave in 905.','Choose Chikuzen, above Chikugo on northern Kyūshū.'],
    explanation:'Chikuzen contains Dazaifu, an important historical administrative and religious center. A shrine to Sugawara Michizane began in 905. The present main sanctuary dates to 1591, so its current appearance is not used as a medieval clue.',
    sources:[source('Dazaifu Tenmangū · History','https://www.dazaifutenmangu.or.jp/en/discover-dazaifu-tenmangu/history/')]
  },
  {
    id:'the-northern-pure-land',answer:'mutsu',title:'A memory of the north',
    clues:['Travel to the far northeast of Honshū.','Seek a very large province with a long Pacific coastline.','Dewa lies along its western side.','Hiraizumi’s temples and gardens recall a northern center that flourished in the eleventh and twelfth centuries.','Choose Mutsu, the large province at Honshū’s northeastern end.'],
    explanation:'Medieval Mutsu was much larger than the later province of the same name. Hiraizumi’s Pure Land sites preserve evidence of its earlier cultural importance. This map uses undivided Mutsu and Dewa, avoiding the subdivisions introduced after the medieval period.',
    sources:[unesco(1277,'Hiraizumi')]
  },
  // Map-reading journeys: evidence is visible in the bundled historical cartography.
{
  "id": "the-western-north",
  "answer": "dewa",
  "title": "Along the northern sea",
  "clues": [
    "Travel to northern Honshū, far beyond the capital region.",
    "Your destination has a long coast on the Sea of Japan.",
    "The vast province of Mutsu lies to its east.",
    "Look for the tall northern province on the opposite coast from the Pacific.",
    "Choose Dewa, west of Mutsu in northern Honshū."
  ],
  "explanation": "Dewa occupies the Sea of Japan side of northern Honshū on this map. Its long coastal shape contrasts with Mutsu to the east. Both are shown undivided, as appropriate to this medieval geography exercise.",
  "sources": [
    {
      "title": "Ash Crow · Labeled historical province map",
      "url": "https://commons.wikimedia.org/wiki/File:Provinces_of_Japan_with_names.svg"
    }
  ]
},
{
  "id": "the-long-coast",
  "answer": "echigo",
  "title": "A ribbon beside the sea",
  "clues": [
    "Seek a province on the Sea of Japan coast of Honshū.",
    "It is southwest of Dewa, but northeast of the capital region.",
    "Its long shape follows the coast beside the northern central mountains.",
    "The island province of Sado lies offshore from this stretch of coast.",
    "Choose Echigo, the long coastal province southeast of Sado."
  ],
  "explanation": "Echigo stretches along the Sea of Japan side of Honshū. The island of Sado provides a useful offshore landmark, while the long mainland outline helps distinguish Echigo from smaller coastal provinces.",
  "sources": [
    {
      "title": "Ash Crow · Labeled historical province map",
      "url": "https://commons.wikimedia.org/wiki/File:Provinces_of_Japan_with_names.svg"
    }
  ]
},
{
  "id": "the-reaching-peninsula",
  "answer": "noto",
  "title": "A finger into the sea",
  "clues": [
    "Look on the Sea of Japan side of central Honshū.",
    "This province projects out into the water.",
    "It is a peninsula rather than a separate island.",
    "Kaga is toward its southwest and Etchū toward its southeast.",
    "Choose Noto, the hooked peninsula reaching north into the sea."
  ],
  "explanation": "Noto is recognizable from the shape of its peninsula. Its projection into the Sea of Japan is visible without knowing any temple, battle or city. Use the compass: north points toward the upper right on this rotated map.",
  "sources": [
    {
      "title": "Ash Crow · Labeled historical province map",
      "url": "https://commons.wikimedia.org/wiki/File:Provinces_of_Japan_with_names.svg"
    }
  ]
},
{
  "id": "between-coast-and-hills",
  "answer": "kaga",
  "title": "At the peninsula’s foot",
  "clues": [
    "Seek a coastal province on central Honshū.",
    "Its shoreline faces the Sea of Japan.",
    "Look southwest of the projecting Noto Peninsula.",
    "Echizen is toward its southwest; Etchū is farther northeast.",
    "Choose Kaga, along the coast below Noto."
  ],
  "explanation": "Kaga is a coastal province near the base of the Noto Peninsula. Tracing the Sea of Japan shoreline from Echizen toward Noto provides a way to find it. The clue concerns provincial geography rather than later political domains.",
  "sources": [
    {
      "title": "Ash Crow · Labeled historical province map",
      "url": "https://commons.wikimedia.org/wiki/File:Provinces_of_Japan_with_names.svg"
    }
  ]
},
{
  "id": "the-inland-pocket",
  "answer": "hida",
  "title": "Among the highlands",
  "clues": [
    "Your destination is inland on Honshū.",
    "Look west of the large province of Shinano.",
    "The coastal province of Etchū lies to its north.",
    "Mino lies to its south. The answer has no coastline.",
    "Choose Hida, the inland province between Etchū and Mino."
  ],
  "explanation": "Hida is one of the inland provinces in central Honshū. Its position between Etchū, Mino and Shinano is the key to this puzzle. The miniature hills on the game map are decorative and do not measure elevation.",
  "sources": [
    {
      "title": "Ash Crow · Labeled historical province map",
      "url": "https://commons.wikimedia.org/wiki/File:Provinces_of_Japan_with_names.svg"
    }
  ]
},
{
  "id": "the-inland-crossroads",
  "answer": "mino",
  "title": "The country beyond the lake",
  "clues": [
    "Find a landlocked province on central Honshū.",
    "It lies east of the province surrounding Lake Biwa.",
    "Look south of Hida, away from the Sea of Japan coast.",
    "Ōmi is toward its west and Owari toward its south.",
    "Choose Mino, the broad inland province south of Hida."
  ],
  "explanation": "Mino sits inland in central Honshū, east of the Lake Biwa region. Its size and position below Hida help separate it from the smaller provinces nearer the capital. These clues can be solved entirely from the map.",
  "sources": [
    {
      "title": "Ash Crow · Labeled historical province map",
      "url": "https://commons.wikimedia.org/wiki/File:Provinces_of_Japan_with_names.svg"
    }
  ]
},
{
  "id": "a-shore-westward",
  "answer": "harima",
  "title": "Westward along the shore",
  "clues": [
    "Look west of the capital region on Honshū.",
    "The province has a southern coast facing the Inland Sea.",
    "Bizen lies to its west.",
    "It is the broad coastal province east of Bizen and south of Tajima.",
    "Choose Harima, on the northern shore of the Inland Sea."
  ],
  "explanation": "Harima lies on the Honshū side of the Inland Sea, west of the capital region. Follow the coast east from Bizen to find its broad outline. This is a geographical province, not a claim about who controlled it in 1450.",
  "sources": [
    {
      "title": "Ash Crow · Labeled historical province map",
      "url": "https://commons.wikimedia.org/wiki/File:Provinces_of_Japan_with_names.svg"
    }
  ]
},
{
  "id": "between-the-bi-provinces",
  "answer": "bitchu",
  "title": "The middle coastal country",
  "clues": [
    "Travel to western Honshū, facing toward Shikoku.",
    "Look on the Inland Sea side rather than the Sea of Japan side.",
    "Bizen lies to the east of your destination.",
    "Bingo lies to its west. Find the province between the two.",
    "Choose Bitchū, between Bingo and Bizen."
  ],
  "explanation": "Bitchū lies between Bingo and Bizen in western Honshū. Following the neighboring labels along this part of the Inland Sea coast is enough to solve the puzzle. Macrons in the names mark long vowels.",
  "sources": [
    {
      "title": "Ash Crow · Labeled historical province map",
      "url": "https://commons.wikimedia.org/wiki/File:Provinces_of_Japan_with_names.svg"
    }
  ]
},
{
  "id": "the-next-inlet",
  "answer": "bingo",
  "title": "One shore farther west",
  "clues": [
    "Your destination lies in western Honshū.",
    "It has a coast along the Inland Sea.",
    "Look east of Aki, the province associated with Itsukushima.",
    "Bitchū lies to its east; the answer is between Aki and Bitchū.",
    "Choose Bingo, on the coast east of Aki."
  ],
  "explanation": "Bingo is found along the Inland Sea between Aki and Bitchū. The coastline and the order of the province labels provide the evidence for this journey. Offshore water separates this shore from Shikoku.",
  "sources": [
    {
      "title": "Ash Crow · Labeled historical province map",
      "url": "https://commons.wikimedia.org/wiki/File:Provinces_of_Japan_with_names.svg"
    }
  ]
},
{
  "id": "toward-the-strait",
  "answer": "suo",
  "title": "Near Honshū’s western end",
  "clues": [
    "Look near the western end of Honshū.",
    "The province faces the Inland Sea to the south.",
    "It lies west of Aki.",
    "Nagato is farther toward Honshū’s western tip.",
    "Choose Suō, west of Aki and beside Nagato."
  ],
  "explanation": "Suō lies near the western end of Honshū, on the Inland Sea side. Its position relative to Aki and Nagato distinguishes it from the provinces farther along the northern coast. The game uses the romanization Suō.",
  "sources": [
    {
      "title": "Ash Crow · Labeled historical province map",
      "url": "https://commons.wikimedia.org/wiki/File:Provinces_of_Japan_with_names.svg"
    }
  ]
},
{
  "id": "the-quiet-northern-shore",
  "answer": "iwami",
  "title": "The other side of Honshū",
  "clues": [
    "Seek a province in western Honshū.",
    "Its coast faces the Sea of Japan.",
    "Izumo lies to its northeast.",
    "Look north of Aki, across the island from the Inland Sea.",
    "Choose Iwami, along the coast southwest of Izumo."
  ],
  "explanation": "Iwami occupies part of western Honshū’s Sea of Japan coast. Comparing the island’s two coastlines helps here: Aki faces the Inland Sea, while Iwami lies on the northern side. Follow Izumo southwest to find it.",
  "sources": [
    {
      "title": "Ash Crow · Labeled historical province map",
      "url": "https://commons.wikimedia.org/wiki/File:Provinces_of_Japan_with_names.svg"
    }
  ]
},
{
  "id": "the-western-island-shore",
  "answer": "iyo",
  "title": "Shikoku’s western reach",
  "clues": [
    "Leave Honshū and travel to Shikoku.",
    "Your destination occupies much of the island’s western side.",
    "It reaches toward Kyūshū across the water.",
    "Tosa lies toward its south, while small Sanuki is farther northeast.",
    "Choose Iyo, along western and northwestern Shikoku."
  ],
  "explanation": "Iyo occupies the western and northwestern part of Shikoku on this map. Its long outline and position toward Kyūshū distinguish it from Sanuki, Awa and Tosa, the island’s other three provinces.",
  "sources": [
    {
      "title": "Ash Crow · Labeled historical province map",
      "url": "https://commons.wikimedia.org/wiki/File:Provinces_of_Japan_with_names.svg"
    }
  ]
},
{
  "id": "the-pacific-island-shore",
  "answer": "tosa",
  "title": "Facing the open ocean",
  "clues": [
    "The answer is one of Shikoku’s four provinces.",
    "Look for a long coastline facing the Pacific Ocean.",
    "Your destination covers much of the island’s southern side.",
    "Iyo lies toward its northwest and Awa toward its east.",
    "Choose Tosa, the broad province along southern Shikoku."
  ],
  "explanation": "Tosa is the large southern province of Shikoku. Its Pacific coastline contrasts with Sanuki’s position on the Inland Sea. Identifying which side of the island faces open water is the main observation in this journey.",
  "sources": [
    {
      "title": "Ash Crow · Labeled historical province map",
      "url": "https://commons.wikimedia.org/wiki/File:Provinces_of_Japan_with_names.svg"
    }
  ]
},
{
  "id": "the-western-kyushu-shore",
  "answer": "higo",
  "title": "A coast on the western island",
  "clues": [
    "Travel to Kyūshū, the southwestern main island.",
    "Your destination is on the western side of that island.",
    "It is north of Satsuma.",
    "Hyūga lies toward its east, across the island’s interior.",
    "Choose Higo, the large western province above Satsuma."
  ],
  "explanation": "Higo occupies part of western Kyūshū. Satsuma to the south and Hyūga toward the east make useful reference points. The puzzle uses the arrangement of provinces rather than modern prefecture boundaries.",
  "sources": [
    {
      "title": "Ash Crow · Labeled historical province map",
      "url": "https://commons.wikimedia.org/wiki/File:Provinces_of_Japan_with_names.svg"
    }
  ]
},
{
  "id": "the-southwestern-banner",
  "answer": "satsuma",
  "title": "The last southern banner",
  "clues": [
    "Seek a province on Kyūshū.",
    "Follow the island toward its southern end.",
    "Your destination lies on the western side of that southern region.",
    "Higo is to its north; Ōsumi lies toward its east.",
    "Choose Satsuma, in southwestern Kyūshū."
  ],
  "explanation": "Satsuma lies in southwestern Kyūshū, with Ōsumi toward its east. It is a useful starting point for reading the whole map: the capital region lies far to its northeast. This completes the collection’s thirty distinct destinations.",
  "sources": [
    {
      "title": "Ash Crow · Labeled historical province map",
      "url": "https://commons.wikimedia.org/wiki/File:Provinces_of_Japan_with_names.svg"
    }
  ]
}
];
