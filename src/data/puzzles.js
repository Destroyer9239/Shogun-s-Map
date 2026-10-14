// Clues describe geography and places already established by c.1450.
// Sources are attached to individual evidence, not generated at runtime.
const source = (title, url) => ({ title, url });
const unesco = (id, title) => source(`UNESCO · ${title}`, `https://whc.unesco.org/en/list/${id}/`);
export const puzzles = [
  {
    id: 'the-capital-in-the-basin',
    answer: 'yamashiro',
    title: 'A letter from the capital',
    clues: [
      'Seek an inland province on Honshū. It lies near the heart of the map, far from the northern frontier.',
      'It lies immediately west of Ōmi, the province surrounding Lake Biwa.',
      'Yamato lies to its south. The province you seek is much smaller than its eastern neighbor.',
      'Its city of Kyoto is the home of the imperial court and the Ashikaga shoguns.',
      'Find the small province marked Yamashiro, just west of the lake.',
    ],
    explanation:
      'Yamashiro contains Kyoto, the imperial capital from 794 and the seat of the Ashikaga shoguns. Around 1450, courtly, religious, and warrior cultures met here. These are province boundaries, not the limits of the shogun’s political control.',
    sources: [
      unesco(688, 'Ancient Kyoto'),
      source(
        'The Metropolitan Museum of Art · Muromachi period',
        'https://www.metmuseum.org/essays/muromachi-period-1392-1573',
      ),
    ],
  },
  {
    id: 'the-great-lake',
    answer: 'omi',
    title: 'The water at the center',
    clues: [
      'Look inland on Honshū, in the central part of the map.',
      'A conspicuous lake lies inside this province. No sea touches its boundary.',
      'Yamashiro lies to the west and Mino to the east.',
      'This province surrounds Lake Biwa, Japan’s largest lake.',
      'Its name is Ōmi. Find the province wrapped around the blue lake.',
    ],
    explanation:
      'Ōmi surrounds Lake Biwa, an important geographical link beside the capital region. Its lake makes this province unusually easy to recognize on a historical map. Ōmi is a historical province; Shiga is the modern prefecture associated with the area.',
    sources: [
      source(
        'Japan Water Agency · Lake Biwa',
        'https://www.water.go.jp/honsya/honsya/english/dams/lake_biwa.html',
      ),
      unesco(688, 'Kyoto, Uji and Ōtsu'),
    ],
  },
  {
    id: 'an-older-capital',
    answer: 'yamato',
    title: 'Before Kyoto',
    clues: [
      'Seek a landlocked province in the central part of Honshū.',
      'It is south of Yamashiro and north of the long coastal province of Kii.',
      'Kawachi lies along its western side.',
      'Nara, Japan’s capital from 710 to 784, lies here. Its temples long predate our journey.',
      'Choose Yamato, the inland province above Kii.',
    ],
    explanation:
      'Yamato contains Nara, whose eighth-century capital and religious institutions shaped Japanese culture long before the Muromachi period. The clue refers to the historic sites, not to a claim that every building visible today survives unchanged from 1450.',
    sources: [unesco(870, 'Ancient Nara')],
  },
  {
    id: 'pilgrims-on-the-peninsula',
    answer: 'kii',
    title: 'Paths through the cedars',
    clues: [
      'A province on Honshū opens onto the Pacific Ocean.',
      'Look for a broad peninsula south of the capital region.',
      'This province wraps around the south of Yamato.',
      'Kōyasan and the Kumano pilgrimage landscape belong to this mountainous southern region.',
      'Choose Kii, along the southern and western edges of the peninsula.',
    ],
    explanation:
      'Kii’s mountains were part of a sacred landscape linked by pilgrimage routes to Nara and Kyoto. The Kumano and Kōyasan traditions were well established before 1450. UNESCO’s wider Kii Mountains property also extends into neighboring historical provinces.',
    sources: [unesco(1142, 'Kii Mountains and pilgrimage routes')],
  },
  {
    id: 'the-shrine-by-the-bay',
    answer: 'ise',
    title: 'A road to the sacred groves',
    clues: [
      'Find a coastal province in central Honshū, facing water to the east.',
      'It runs along the eastern side of the peninsula below the Lake Biwa region.',
      'Small Iga lies inland to its west; Shima lies near its southeastern end.',
      'The great shrine complex of Ise Jingū is found here.',
      'Choose Ise, the long province above tiny Shima.',
    ],
    explanation:
      'Ise takes its name from the province that contains Ise Jingū. The shrine’s worship and rebuilding tradition long predate 1450. Its sacred origin narratives are religious traditions; the game does not treat their legendary dates as verified events.',
    sources: [
      source('Ise Jingū · About the shrine', 'https://www.isejingu.or.jp/en/about/index.html'),
      source(
        'Ise Jingū · History of rebuilding',
        'https://www.isejingu.or.jp/sengu/senguhistory.html',
      ),
    ],
  },
  {
    id: 'the-northern-shore',
    answer: 'izumo',
    title: 'Where the gods gather',
    clues: [
      'Travel west of the capital along Honshū’s northern coastline.',
      'This province faces the Sea of Japan, not the Inland Sea.',
      'It lies between Iwami to the west and Hōki to the east.',
      'An ancient shrine here is now widely known as Izumo Taisha. Its traditions appear in early Japanese chronicles.',
      'Choose Izumo on the coast below the Oki Islands.',
    ],
    explanation:
      'Izumo’s shrine traditions were already ancient in the medieval period. Today’s familiar name, Izumo Taisha, helps identify the site; it was historically also called Kizuki. Stories of gathering deities belong to religious tradition, not documented political history.',
    sources: [
      source(
        'JNTO · Divine inspiration at Izumo Taisha',
        'https://www.japan.travel/en/experiences-in-japan/1953/',
      ),
    ],
  },
  {
    id: 'the-tidal-shrine',
    answer: 'aki',
    title: 'A shrine above the tide',
    clues: [
      'Seek a province in western Honshū with a southern coast.',
      'It faces the Inland Sea across from Shikoku.',
      'Suō lies west of it, while Bingo lies to the east.',
      'Itsukushima Shrine, shaped by twelfth-century patronage, stands on an island off this coast.',
      'Choose Aki, on the Inland Sea between Suō and Bingo.',
    ],
    explanation:
      'Aki includes Itsukushima, whose shrine complex developed its celebrated waterside form during the twelfth century. It was an established sacred place by 1450. Modern Hiroshima city and its later castle are deliberately absent from these clues.',
    sources: [unesco(776, 'Itsukushima Shinto Shrine')],
  },
  {
    id: 'the-small-northern-province',
    answer: 'sanuki',
    title: 'Across the Inland Sea',
    clues: [
      'Leave Honshū. The answer lies on Shikoku.',
      'It is on the north side of that island, facing the Inland Sea.',
      'It is smaller than Iyo, Tosa, and Awa, Shikoku’s other three provinces.',
      'The Yashima battlefield recalls fighting between the Minamoto and Taira in the twelfth century.',
      'Choose Sanuki, the small province along Shikoku’s northeastern coast.',
    ],
    explanation:
      'Sanuki occupied northeastern Shikoku. Yashima is remembered for fighting in the Genpei War, centuries before our setting. The shape and north-facing coastline are enough to distinguish it without knowing the battle story.',
    sources: [source('JNTO · Yashima', 'https://www.japan.travel/en/spot/1977/')],
  },
  {
    id: 'the-former-shoguns-seat',
    answer: 'sagami',
    title: 'The bronze witness',
    clues: [
      'Look to eastern Honshū for a province facing the Pacific.',
      'Musashi lies to its north, and the narrow Izu Peninsula is farther west.',
      'This province lies southeast of inland Kai.',
      'Kamakura is here. Casting of its great bronze Buddha began around 1252.',
      'Choose Sagami, on the coast south of Musashi.',
    ],
    explanation:
      'Sagami contains Kamakura, the earlier center of warrior government. The Great Buddha was already present by the Muromachi period. The clue uses the approximate casting date; the origins of its commission remain uncertain.',
    sources: [
      source(
        'Kamakura Tourism Association · Great Buddha',
        'https://visit.trip-kamakura.com/japanheritage/english/japanheritage-en/21487.html',
      ),
    ],
  },
  {
    id: 'mountain-country',
    answer: 'shinano',
    title: 'Beyond the mountain passes',
    clues: [
      'Seek a large landlocked province in central Honshū.',
      'It stretches north to south between several smaller provinces.',
      'Hida lies to the west; Kai lies toward its southeast.',
      'Zenkō-ji, an established center of Buddhist worship in what is now Nagano, lies here.',
      'Choose Shinano, the tall inland province east of Hida.',
    ],
    explanation:
      'Shinano is a mountain province associated with the region now called Nagano. Zenkō-ji’s institutional history predates 1450. The temple dates its origin to 642; the game does not present its sacred image’s traditional origin story as independently verified history.',
    sources: [
      source('Zenkō-ji · Temple history', 'https://www.zenkoji.jp/en/'),
      source('Zenkō-ji · Documentary history', 'https://www.zenkoji.jp/about/'),
    ],
  },
  {
    id: 'a-zen-retreat',
    answer: 'kai',
    title: 'A retreat among mountains',
    clues: [
      'An inland province east of the central mountains is your destination.',
      'It lies southeast of Shinano, with Suruga toward its south.',
      'Sagami lies to its southeast, beyond the inland basin.',
      'Erin-ji was founded here in 1330, when Musō Soseki was invited to establish a Zen temple.',
      'Choose Kai, the compact landlocked province above Suruga.',
    ],
    explanation:
      'Kai includes the Kōfu basin and Erin-ji. The temple’s own history records its foundation in 1330. Later associations with Takeda Shingen are excluded because they belong to the sixteenth century, after our c.1450 setting.',
    sources: [source('Erin-ji · Founding history (Japanese)', 'https://erinji.jp/history/erinji')],
  },
  {
    id: 'a-place-for-meditation',
    answer: 'echizen',
    title: 'The temple of eternal peace',
    clues: [
      'Seek a province on Honshū’s Sea of Japan side.',
      'It lies northwest of the province containing Lake Biwa.',
      'Wakasa lies to its southwest, and Kaga lies to its northeast.',
      'Dōgen founded Eihei-ji here in 1244 as a place for Zen practice.',
      'Choose Echizen, between Wakasa and Kaga.',
    ],
    explanation:
      'Echizen contains Eihei-ji, founded by Dōgen in 1244. The institution was more than two centuries old by 1450. The clue concerns its foundation, not the dates of the temple buildings seen by visitors today.',
    sources: [source('Eiheiji town · Temple history', 'https://www.eiheiji.jp/en/')],
  },
  {
    id: 'earth-and-fire',
    answer: 'bizen',
    title: 'The potter’s province',
    clues: [
      'Look west of the capital, on Honshū’s Inland Sea coast.',
      'This small province faces toward northeastern Shikoku.',
      'Harima lies to its east; Bitchū lies to its west.',
      'Its potters made durable, unglazed wares during the medieval period, especially around Inbe.',
      'Choose Bizen, the coastal province south of Mimasaka.',
    ],
    explanation:
      'Bizen pottery developed into practical everyday wares from the late Heian into the Kamakura period. This tradition was established before 1450. The province is also known for swordmaking, but the puzzle can be solved from its coastal position alone.',
    sources: [
      source(
        'Bizen City · Pottery and its beauty',
        'https://www.city.bizen.lg.jp/site/bizen/632.html',
      ),
    ],
  },
  {
    id: 'a-scholar-remembered',
    answer: 'chikuzen',
    title: 'The scholar’s resting place',
    clues: [
      'The answer is on Kyūshū, the southwestern main island.',
      'Look along its northern side, facing the sea toward the Asian continent.',
      'Hizen lies to its west, and Buzen lies to its east.',
      'Dazaifu Tenmangū began at Sugawara Michizane’s grave in 905.',
      'Choose Chikuzen, above Chikugo on northern Kyūshū.',
    ],
    explanation:
      'Chikuzen contains Dazaifu, an important historical administrative and religious center. A shrine to Sugawara Michizane began in 905. The present main sanctuary dates to 1591, so its current appearance is not used as a medieval clue.',
    sources: [
      source(
        'Dazaifu Tenmangū · History',
        'https://www.dazaifutenmangu.or.jp/en/discover-dazaifu-tenmangu/history/',
      ),
    ],
  },
  {
    id: 'the-northern-pure-land',
    answer: 'mutsu',
    title: 'A memory of the north',
    clues: [
      'Travel to the far northeast of Honshū.',
      'Seek a very large province with a long Pacific coastline.',
      'Dewa lies along its western side.',
      'Hiraizumi’s temples and gardens recall a northern center that flourished in the eleventh and twelfth centuries.',
      'Choose Mutsu, the large province at Honshū’s northeastern end.',
    ],
    explanation:
      'Medieval Mutsu was much larger than the later province of the same name. Hiraizumi’s Pure Land sites preserve evidence of its earlier cultural importance. This map uses undivided Mutsu and Dewa, avoiding the subdivisions introduced after the medieval period.',
    sources: [unesco(1277, 'Hiraizumi')],
  },
];
