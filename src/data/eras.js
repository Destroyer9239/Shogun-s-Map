import { puzzles as original } from './puzzles.js';
import { provinces } from './provinces.js';
import { direction } from '../game/engine.js';

export const eras = [
  {
    id: 'heian',
    name: 'Heian',
    kanji: '平安',
    year: 1150,
    years: '794–1185',
    subtitle: 'Letters from the imperial court',
    offset: 0,
    description:
      'Travel in the late Heian period, when court culture flourishes in Kyoto and the northern Fujiwara patronize Hiraizumi.',
    source: 'https://www.metmuseum.org/essays/heian-period-794-1185',
  },
  {
    id: 'kamakura',
    name: 'Kamakura',
    kanji: '鎌倉',
    year: 1300,
    years: '1185–1333',
    subtitle: 'Along the warriors’ roads',
    offset: 8,
    description:
      'Travel in the Kamakura period, with warrior government in Kamakura and new centers of Buddhist practice.',
    source: 'https://www.metmuseum.org/essays/kamakura-and-nanbokucho-periods-1185-1392',
  },
  {
    id: 'muromachi',
    name: 'Muromachi',
    kanji: '室町',
    year: 1450,
    years: '1336–1573',
    subtitle: 'An envoy’s quiet journey',
    offset: 0,
    description:
      'Travel around 1450, when Kyoto is the court and Ashikaga center, before the Ōnin War.',
    source: 'https://www.metmuseum.org/essays/muromachi-period-1392-1573',
  },
  {
    id: 'sengoku',
    name: 'Sengoku',
    kanji: '戦国',
    year: 1565,
    years: 'c.1467–1600',
    subtitle: 'Roads through the warring provinces',
    offset: 16,
    description:
      'Travel in 1565, amid competing regional lords. The Sengoku age overlaps late Muromachi and the following unification period; its endpoints vary by convention.',
    source:
      'https://www.metmuseum.org/exhibitions/listings/2019/kyoto-capital-artistic-imagination/exhibition-guide',
  },
  {
    id: 'edo',
    name: 'Edo',
    kanji: '江戸',
    year: 1700,
    years: '1603–1868',
    subtitle: 'A country of castles and pilgrims',
    offset: 21,
    description:
      'Travel around 1700 under Tokugawa rule, among castle towns, older sacred places and provincial landscapes.',
    source:
      'https://blogs.loc.gov/loc/2023/08/the-scenic-route-the-librarys-117-foot-map-from-17th-century-japan/',
  },
];
export const eraById = Object.fromEntries(eras.map((era) => [era.id, era]));
const byId = Object.fromEntries(provinces.map((p) => [p.id, p]));
const mapSource = {
  title: 'Ash Crow · Historical province cartography',
  url: 'https://commons.wikimedia.org/wiki/File:Provinces_of_Japan_with_names.svg',
};
const fact = (title, clue, explanation, year, url) => ({
  title,
  clue,
  explanation,
  eventYear: year,
  sources: [{ title: 'Historical evidence', url }],
});
const facts = {
  heian: {
    yamashiro: fact(
      'A phoenix beside the water',
      'At Uji, Byōdō-in’s Amida Hall was completed in 1053.',
      'Byōdō-in in Uji, Yamashiro, offers a surviving connection to Heian Pure Land devotion. Its Amida Hall, now called the Phoenix Hall, was completed in 1053.',
      1053,
      'https://www.byodoin.or.jp/en/learn/history/',
    ),
    yamato: fact(
      'Echoes of the old capital',
      'Nara’s eighth-century capital lies here, older than the court at Kyoto.',
      'Yamato contains Nara, the capital from 710 to 784. In our late-Heian setting its temples already recall a much earlier center of imperial government.',
      784,
      'https://whc.unesco.org/en/list/870/',
    ),
    mutsu: fact(
      'The northern Pure Land',
      'Hiraizumi’s Buddhist temples belong to a flourishing northern cultural center.',
      'Hiraizumi in Mutsu developed under the northern Fujiwara during the eleventh and twelfth centuries. The clue concerns that cultural landscape, not the later northern province subdivisions.',
      1100,
      'https://whc.unesco.org/en/list/1277/',
    ),
    chikuzen: fact(
      'A scholar remembered',
      'A shrine began at Sugawara Michizane’s grave in Dazaifu in 905.',
      'Dazaifu Tenmangū in Chikuzen traces its first shrine to 905 and a larger sanctuary to 919. Its present main sanctuary is later and is not part of this Heian clue.',
      919,
      'https://www.dazaifutenmangu.or.jp/en/discover-dazaifu-tenmangu/history/',
    ),
    omi: fact(
      'Moonlight on the lake',
      'A tradition links Ishiyamadera, beside Lake Biwa, with Murasaki Shikibu.',
      'Ishiyamadera in Ōmi is associated by legend with the writing of The Tale of Genji. This is a literary tradition, not a verified account of where Murasaki wrote the novel.',
      1100,
      'https://www.metmuseum.org/exhibitions/listings/2019/tale-of-genji/exhibition-galleries',
    ),
    kii: fact(
      'Into the sacred mountains',
      'The Kōyasan religious landscape lies in this southern mountain province.',
      'Kii contains Kōyasan, part of a sacred landscape whose traditions predate our late-Heian journey. Sacred sites and pilgrimage routes connect this mountainous peninsula to the capital region.',
      1100,
      'https://whc.unesco.org/en/list/1142/',
    ),
  },
  kamakura: {
    sagami: fact(
      'A new bronze Buddha',
      'Casting of Kamakura’s great bronze Buddha began around 1252.',
      'Sagami contains Kamakura, the center of warrior government in this era. The bronze Buddha dates to around 1252; details of its original commission remain uncertain.',
      1252,
      'https://visit.trip-kamakura.com/japanheritage/english/japanheritage-en/21487.html',
    ),
    echizen: fact(
      'The mountain monastery',
      'Dōgen founded Eihei-ji here in 1244.',
      'Eihei-ji in Echizen was founded during the Kamakura period. The date refers to the institution; it does not imply all of today’s buildings already stood in 1300.',
      1244,
      'https://www.eiheiji.jp/en/',
    ),
    yamashiro: fact(
      'The court beyond the mountains',
      'The imperial court remains in Kyoto while warrior government is based farther east.',
      'Yamashiro contains Kyoto. During the Kamakura period, imperial court culture continued there while the warrior government operated from Kamakura in Sagami.',
      1185,
      'https://www.metmuseum.org/essays/kamakura-and-nanbokucho-periods-1185-1392',
    ),
    sanuki: fact(
      'The shore of Yashima',
      'Yashima recalls the fighting between the Minamoto and Taira in 1185.',
      'Sanuki contains Yashima, associated with a battle of the Genpei War. By 1300, that conflict is part of the history behind the rise of warrior government.',
      1185,
      'https://www.japan.travel/en/spot/1977/',
    ),
    aki: fact(
      'A sanctuary over the tide',
      'Itsukushima’s waterside shrine was shaped by twelfth-century patronage.',
      'Itsukushima in Aki was already a major sacred place before the Kamakura era. The clue refers to the shrine’s twelfth-century development rather than a claim that every present structure is original.',
      1168,
      'https://whc.unesco.org/en/list/776/',
    ),
    bizen: fact(
      'Earth, ash and flame',
      'Medieval potters around Inbe make sturdy unglazed wares here.',
      'Bizen pottery developed from the late Heian into the Kamakura period. Its unglazed wares provide an era-appropriate clue, alongside the province’s position on the Inland Sea.',
      1200,
      'https://www.city.bizen.lg.jp/site/bizen/632.html',
    ),
  },
  sengoku: {
    owari: fact(
      'The victory at Okehazama',
      'Oda Nobunaga defeated Imagawa Yoshimoto at Okehazama in 1560.',
      'Owari contains the Okehazama battlefield, near modern Nagoya. Nobunaga’s victory in 1560 belongs to the recent past of this 1565 journey.',
      1560,
      'https://www.nagoya-info.jp/en/feature/detail/62/',
    ),
    yamashiro: fact(
      'The city after the fires',
      'The Ōnin War began in Kyoto in 1467, leaving this province’s capital scarred.',
      'Yamashiro contains Kyoto. The Ōnin War of 1467–1477 devastated much of the city and helped usher in the Sengoku age.',
      1477,
      'https://www2.city.kyoto.lg.jp/somu/rekishi/fm/nenpyou/htmlsheet/toshi14.html',
    ),
    kai: fact(
      'A sanctuary in a divided age',
      'Erin-ji, founded in 1330, stands in this inland province.',
      'Erin-ji in Kai predates this journey through 1565. The temple’s foundation belongs to 1330; its later surviving structures must not all be projected back into the Sengoku age.',
      1330,
      'https://erinji.jp/history/erinji',
    ),
    sagami: fact(
      'Bronze through the ages',
      'Kamakura’s great bronze Buddha, cast from around 1252, stands in this province.',
      'Sagami contains Kamakura and its Great Buddha. By 1565 the bronze image has already survived several centuries of political change.',
      1252,
      'https://visit.trip-kamakura.com/japanheritage/english/japanheritage-en/21487.html',
    ),
    echizen: fact(
      'The Asakura valley',
      'Ichijōdani is the Asakura clan’s cultural and military center in this province.',
      'Echizen contains Ichijōdani. In our 1565 setting the Asakura town is still active; its destruction in 1573 lies in the future.',
      1565,
      'https://www.japan.travel/en/spot/1383/',
    ),
    aki: fact(
      'Across the sacred tide',
      'Itsukushima’s tidal sanctuary recalls Taira patronage in the twelfth century.',
      'Aki contains Itsukushima. Its waterside shrine landscape developed under twelfth-century patronage, before the competing regional powers of the Sengoku age.',
      1168,
      'https://whc.unesco.org/en/list/776/',
    ),
    bizen: fact(
      'Kilns beside the Inland Sea',
      'The potters of Inbe continue a medieval tradition of unglazed wares.',
      'Bizen’s unglazed ceramics developed in the medieval period. The province’s pottery and Inland Sea position remain useful landmarks amid changing political control.',
      1200,
      'https://www.city.bizen.lg.jp/site/bizen/632.html',
    ),
  },
  edo: {
    harima: fact(
      'The white castle',
      'Himeji’s white-walled castle complex rose in its present great form in the early seventeenth century.',
      'Himeji Castle stands in Harima. Its surviving early-seventeenth-century ensemble belongs to the age of castle towns encountered in this journey around 1700.',
      1610,
      'https://whc.unesco.org/en/list/661/',
    ),
    yamashiro: fact(
      'An emperor’s visit',
      'The emperor visited Nijō Castle in Kyoto in 1626.',
      'Nijō Castle in Yamashiro hosted Emperor Go-Mizuno-o in 1626. The castle was enlarged for the visit, with paintings, performances and ceremonies expressing Tokugawa power.',
      1626,
      'https://nijo-jocastle.city.kyoto.lg.jp/introduction/highlights/history/?lang=en',
    ),
    higo: fact(
      'The castle on the plateau',
      'Katō Kiyomasa’s new Kumamoto Castle was completed in 1607.',
      'Kumamoto Castle in Higo was completed in 1607. This clue belongs to the Edo collection; that castle must not be projected backward into the earlier journeys.',
      1607,
      'https://castle.kumamoto-guide.jp/en/history/',
    ),
    shinano: fact(
      'A dark keep in the basin',
      'Matsumoto’s castle was developed under the Ishikawa family after 1590.',
      'Matsumoto Castle stands in Shinano. The Ishikawa family’s late-sixteenth-century building work predates this Edo journey, and distinguishes it from the province’s earlier temple-centered clues.',
      1600,
      'https://www.matsumoto-castle.jp/eng/about/history',
    ),
    chikuzen: fact(
      'The rebuilt sanctuary',
      'Dazaifu Tenmangū’s main sanctuary was rebuilt in 1591.',
      'Chikuzen contains Dazaifu Tenmangū. In the Edo setting, its 1591 main sanctuary already exists; earlier collections instead refer to the shrine’s medieval predecessors.',
      1591,
      'https://www.dazaifutenmangu.or.jp/en/discover-dazaifu-tenmangu/history/',
    ),
    kai: fact(
      'A temple from an earlier age',
      'Erin-ji has stood as a Zen institution here since its foundation in 1330.',
      'Erin-ji in Kai was founded in 1330. By 1700 it connects travelers to a much older religious landscape. The institutional foundation does not date every surviving temple building.',
      1330,
      'https://erinji.jp/history/erinji',
    ),
  },
};
const geographicTitles = [
  'The inland letter',
  'Beside the great lake',
  'The old basin',
  'The southern peninsula',
  'Along the eastern bay',
  'The northern shoreline',
  'A sheltered sea',
  'The small island province',
  'The eastern shore',
  'Beyond the passes',
  'The mountain basin',
  'A northern coast',
  'Between two neighbors',
  'The western gateway',
  'The far northeast',
  'West of the frontier',
  'The long coastal ribbon',
  'The reaching peninsula',
  'Below the peninsula',
  'A landlocked country',
  'East of the lake',
  'The broad southern shore',
  'Between the coastal lands',
  'The next inlet',
  'Toward the western tip',
  'Across the island',
  'The western reach',
  'The open ocean',
  'The western coast',
  'At the southern end',
];

function makeCollection(era) {
  if (era.id === 'muromachi') return original;
  return Array.from({ length: 30 }, (_, day) => {
    const i = (day + era.offset) % 30,
      base = original[i],
      featured = facts[era.id][base.answer];
    const anchor =
      original[(i + { heian: 7, kamakura: 13, sengoku: 11, edo: 19 }[era.id]) % 30].answer;
    const bearing = direction(byId[anchor].center, byId[base.answer].center).name;
    const navigation = `From ${byId[anchor].name}, look ${bearing} on the map. Follow the north mark.`;
    const geography = [base.clues[0], base.clues[1], base.clues[2]];
    // Each era has its own order and fourth clue. No later landmark leaks backward.
    const clues =
      era.id === 'heian'
        ? [geography[0], navigation, geography[1], featured?.clue || geography[2], base.clues[4]]
        : [...geography, featured?.clue || navigation, base.clues[4]];
    return {
      id: `${era.id}-${base.id}`,
      answer: base.answer,
      title: featured?.title || geographicTitles[i],
      clues,
      eventYear: featured?.eventYear || null,
      kind: featured ? 'history' : 'geography',
      explanation:
        featured?.explanation ||
        `${byId[base.answer].name} is the destination. ${geography[1]} ${geography[2]} This journey follows the provincial landscape using coastlines, relative positions and the map’s north mark.`,
      sources: featured ? [...featured.sources, mapSource] : [mapSource],
    };
  });
}
export const collections = Object.fromEntries(eras.map((era) => [era.id, makeCollection(era)]));
