// Parampara and History data for Sode Vadiraja Matha

export interface WorkAuthored {
  title?: string;
  description?: string;
  status?: string;
  note?: string;
}

export interface Artifact {
  name: string;
  origin?: string;
  description?: string;
  transferHistory?: string;
}

export interface Miracle {
  event: string;
  description: string;
}

export interface Disciple {
  name: string;
  mathaLineage?: string;
}

export interface Guru {
  id: number;
  peethaNumber?: number;
  name: string;
  nameKannada?: string;
  titles?: string[];
  lineagePosition: number;
  guru?: string;
  asramaGuru?: number; // Previous peetadhipathi ID
  asramaShishya?: number; // Next peetadhipathi ID
  photo?: string;
  peethaFrom?: string;
  peethaTo?: string;
  poorvashramaName?: string;
  aradhana?: string;
  aradhanaKannada?: string;
  pontificalDuration?: string;
  asramaSweekara?: string;
  biography?: {
    summary?: string;
    earlyLife?: string;
    initiationStory?: string;
    asceticPractices?: {
      location?: string;
      discipline?: string;
      result?: string;
    };
    currentStatus?: string;
    futureMission?: string;
    education?: string;
    scholasticLife?: string;
    devotionalPractices?: string;
    ministry?: string;
    spiritualAttainment?: string;
    serviceToSociety?: string;
    reputation?: string;
    preachingStyle?: string;
    mission?: string;
    pilgrimage?: string;
    devotionalFocus?: string;
    oratorySkills?: string;
    succession?: string;
    scholarlyFocus?: string;
    devotionToTexts?: string;
    lifestyle?: string;
    scholarship?: string;
    debatingSkill?: string;
    expertise?: string;
    discipleship?: string;
    spiritualPractice?: string;
    spiritualPowers?: string;
    nature?: string;
    observance?: string;
    residence?: string;
    devotion?: string;
  };
  personalityAttributes?: string[];
  worksAuthored?: (string | WorkAuthored)[];
  artifactsAssociated?: Artifact[];
  disciples?: Disciple[];
  miracles?: Miracle[];
  importantDates?: {
    vrindavanaPrevesha?: string;
    tithi?: string;
    event?: string;
    notes?: string;
    pontificalDuration?: string;
    paryayaPeriod?: string;
    location?: string;
  };
  vrindavanaLocation?: {
    name: string;
    address: string;
    latitude?: number;
    longitude?: number;
  };
  description?: string;
}

export interface BhootarajaInfo {
  name: string;
  nameKannada: string;
  photo?: string;
  description: string;
  significance?: string;
  miracles?: string[];
  templeLocation?: {
    name: string;
    address: string;
    latitude?: number;
    longitude?: number;
  };
}

export interface MadhwacharyaInfo {
  name: string;
  nameKannada: string;
  photo?: string;
  birthPlace: string;
  birthYear?: string;
  mahasamadhi?: string;
  parents: string;
  asramaGuru: string;
  philosophy?: string;
  keyWorks: string[];
  description: string;
}

export interface MathaHistoryInfo {
  title: string;
  titleKannada: string;
  subTitle?: string;
  established?: string;
  founder?: string;
  location: {
    name: string;
    description: string;
    address: string;
    latitude: number;
    longitude: number;
  };
  content: string;
  description?: string;
  significance?: string;
  keyMilestones?: Array<{ year: string; event: string }>;
  branches?: string[];
}

// Complete Parampara of Sri Sode Vadiraja Matha (36 Peetadhipathis)
export const paramparaData: Guru[] = [
  {
    id: 1,
    name: 'Sri Vishnutirtha',
    nameKannada: 'ಶ್ರೀ ವಿಷ್ಣುತೀರ್ಥರು',
    titles: ['Adya Peethadhipati', 'Embodiment of Vairagya'],
    lineagePosition: 1,
    guru: 'Sri Madhvacharya',
    asramaShishya: 2,
    biography: {
      earlyLife: 'Vishnutirtha was the younger brother and direct disciple of Madhva. He served his parents devotedly in person. After their demise, he approached Madhva residing in Vishnumangala for Chaturmasya and begged him for Samnyasashrama.',
      initiationStory: 'Since it was the period of Chaturmasya, Vishnutirtha was not given Samnyasashrama immediately at Vishnumangala. He was asked to go back to Pajaka. Renouncing food and relaxation, Vishnutirtha awaited Madhva\'s arrival like Bharat waited for Rama.',
      asceticPractices: {
        location: 'Harishchandra Mountain',
        discipline: 'He engaged in deep and rigorous austerity. He renounced regular food and used to sip Panchagavya once in five days. Later, he renounced that sipping and resorted to taking only a few dried leaves or a small quantity of water. Eventually, with fully controlled breathing, he meditated on the Indwelling Lord and subsisted on air.',
        result: 'He grew up with unique mystic powers. Even the gods wondered at his peak achievement in spiritual discipline.',
      },
      currentStatus: 'Tradition and ancient documentation confirm he is still alive and doing rigorous penance in the Kumara mountain of Western Ghats near Kukke Subrahmanya.',
      futureMission: 'After the completion of one thousand years by divine calculation, at the instruction of Madhva, he will come down and uncover the copy of "Sarvamula" works kept underground at Kadtil to re-establish and propagate the Dvaita Siddanta.',
    },
    personalityAttributes: [
      'Foremost among all disciples',
      'Unique treasure of Vairagya (Detached Attachment)',
      'Eminent Orator',
      'Endowed with rich spiritual power',
      'One of the Rujugods (according to tradition)',
    ],
    worksAuthored: [
      'Samnyasapaddhati',
      'Shravanadwadashinirnaya',
      'Vishnupanchakanirnaya',
      'Panchasamskarasangraha',
    ],
    artifactsAssociated: [
      {
        name: 'Bhuvaraha Icon',
        origin: 'Blessed by Madhva to Vishnutirtha.',
        description: 'A unique styled icon where Bhuvaraha rests on the hood of a serpent with Bhudevi sitting on the left thigh of the Lord. The Lord appears pleased and eager to grant merciful bliss.',
        transferHistory: 'Vishnutirtha presented this icon to Sri Vyasatirtha.',
      },
      {
        name: 'Abhedyasamputa',
        origin: 'Blessed by Madhva to Vishnutirtha.',
        transferHistory: 'Vishnutirtha presented this to Sri Aniruddhatirtha (Subrahmanya Matha).',
      },
      {
        name: 'Hayagriva Icon',
        origin: 'Personal worship icon of Vishnutirtha.',
        description: 'Vishnutirtha was specially involved in the adoration of Hayagriva formed Lord.',
        transferHistory: 'He gave it to Sri Vadirajatirtha when the latter visited the cave of penance in Harishchandra mountain. It is currently worshipped daily in Sode Vadiraja Matha.',
      },
    ],
    disciples: [
      { name: 'Sri Vyasatirtha', mathaLineage: 'Sode Vadiraja Matha (formerly Kumbhasi Matha)' },
      { name: 'Sri Aniruddhatirtha', mathaLineage: 'Subrahmanya Matha' },
    ],
    importantDates: {
      event: 'Resorted to Kumara Mountain (Alive)',
      tithi: 'Pushya Poornima',
      notes: 'The day he resorted to the mountain alive to continue penance.',
    },
    description: 'Sri Vishnutirtha was the first peetadhipathi of the Sode Matha lineage, directly ordained by Sri Madhwacharya himself. He was one of the eight celebrated monks entrusted with the worship of Lord Krishna and propagation of Dvaita Siddhanta. He is believed to still be alive in deep meditation in the Kumara mountains.',
  },
  {
    id: 2,
    name: 'Sri Vyasatirtha',
    nameKannada: 'ಶ್ರೀ ವ್ಯಾಸತೀರ್ಥರು',
    titles: ['Undaunted Scholar', 'Great Poet'],
    lineagePosition: 2,
    guru: 'Sri Vishnutirtha',
    asramaGuru: 1,
    asramaShishya: 3,
    biography: {
      summary: 'Sri Vyasatirtha was the direct disciple of Sri Vishnutirtha and was famous in the line of sages.',
      devotionalPractices: 'He was virtuous and lucky in worshipping the adorable icons of the hierarchy in a glorious manner.',
    },
    personalityAttributes: [
      'Undaunted Scholar',
      'Great Poet',
      'Virtuous',
      'Affectionate Pupil',
    ],
    worksAuthored: [
      { status: 'Lost', note: 'The great scholar and poet Vyasatirtha might have authored some works, but none of his works is found till today.' },
    ],
    importantDates: {
      vrindavanaPrevesha: '1327 A.D.',
      event: 'Entered the holy tomb.',
    },
    description: 'The second in the illustrious lineage, Sri Vyasatirtha continued the sacred tradition of propagating Dvaita philosophy. He was described as a "lovely child" to Madhva and Vishnutirtha.',
  },
  {
    id: 3,
    name: 'Sri Vedyatirtha',
    nameKannada: 'ಶ್ರೀ ವೇದ್ಯತೀರ್ಥರು',
    titles: ['Great Scholar'],
    lineagePosition: 3,
    guru: 'Sri Vyasatirtha',
    asramaGuru: 2,
    asramaShishya: 4,
    biography: {
      scholasticLife: 'Being a great scholar, he was always engaged in the learning-teaching process of Shastras.',
      devotionalPractices: 'Following the instructions of his Guru, he carried out the daily observance in a fruitful manner and performed worship on a grand scale.',
      ministry: 'He travelled this holy land on sacred pilgrimage and delivered good advice to the honest. Through this, he uplifted qualified souls from mundane worries.',
    },
    importantDates: {
      vrindavanaPrevesha: '1336 A.D.',
      pontificalDuration: '9 years',
      event: 'Entered the holy Vrindavana.',
    },
    description: 'Third peetadhipathi who received Samnyasashrama from Sri Vyasatirtha and upheld the traditions with great scholarly dedication.',
  },
  {
    id: 4,
    name: 'Sri Vedagarbhatirtha',
    nameKannada: 'ಶ್ರೀ ವೇದಗರ್ಭತೀರ್ಥರು',
    titles: ['Knower of Mantra Secrecy', 'Siddha'],
    lineagePosition: 4,
    guru: 'Sri Vedyatirtha',
    asramaGuru: 3,
    asramaShishya: 5,
    biography: {
      spiritualAttainment: 'He was famous for knowing the secrecy of Mantras. In return for his good deeds, he obtained spiritual fulfilment (Siddhi).',
      serviceToSociety: 'By virtue of his Siddhi, he saved the grieved from sufferings many times.',
      reputation: 'He became famous and popular by putting the prescribed norms into practice with dedication.',
    },
    personalityAttributes: ['Mantra Siddhi', 'Compassionate Healer'],
    importantDates: {
      vrindavanaPrevesha: '1346 A.D.',
      pontificalDuration: '10 years',
      event: 'Entombed in the holy Vrindavana.',
    },
    description: 'Fourth peetadhipathi known for his mastery over Mantras and spiritual powers (Siddhi), through which he helped many devotees.',
  },
  {
    id: 5,
    name: 'Sri Vareshatirtha',
    nameKannada: 'ಶ್ರೀ ವರೇಶತೀರ್ಥರು',
    titles: ['Master of Sarvamula', 'Propagator of Siddhanta'],
    lineagePosition: 5,
    guru: 'Sri Vedagarbhatirtha',
    asramaGuru: 4,
    asramaShishya: 6,
    biography: {
      education: 'He studied the "Sarvamula" works of Madhva with utmost dedication. His command over many works was commendable, and he had learnt all works by heart.',
      preachingStyle: 'Because of his mastery, it was possible for him to deliver lectures fluently on those great works.',
      mission: 'He succeeded in propagating the Siddhanta on a firm footing. He travelled far and wide and conveyed the true import of Shastra to the pious mass.',
    },
    personalityAttributes: ['Commendable Command over Shastras', 'Fluent Orator', 'Dedicated Scholar'],
    importantDates: {
      vrindavanaPrevesha: '1354 A.D.',
      pontificalDuration: '8 years',
      event: 'Breathed his last.',
    },
    description: 'Fifth peetadhipathi who mastered all Sarvamula works by heart and propagated Dvaita Siddhanta through his eloquent lectures.',
  },
  {
    id: 6,
    name: 'Sri Vamanatirtha',
    nameKannada: 'ಶ್ರೀ ವಾಮನತೀರ್ಥರು',
    titles: ['Devotee of Bhagavata'],
    lineagePosition: 6,
    guru: 'Sri Vareshatirtha',
    asramaGuru: 5,
    asramaShishya: 7,
    biography: {
      pilgrimage: 'After getting initiated into Samnyasashrama, he went on a pilgrimage with an agreeable retinue and paid visits to all holy centres.',
      devotionalFocus: 'He had high regard and keen interest in the Bhagavata Purana. He was regularly giving speeches on that great work.',
      oratorySkills: 'Reciting the Bhagavata-shlokas with his sweet note, he could make the crowd of devotees float into the stream of devotion.',
      succession: 'It is learnt that Vamanatirtha, although having not attained old age, nominated his successor.',
    },
    personalityAttributes: ['Sweet Voice', 'Bhagavata Pravachanakara', 'Precocious Wisdom (nominated successor early)'],
    importantDates: {
      vrindavanaPrevesha: '1362 A.D.',
      pontificalDuration: '8 years',
      event: 'Ended his mortal life.',
    },
    description: 'Sixth peetadhipathi known for his devotion to Bhagavata Purana and sweet melodious discourses that would immerse devotees in bhakti.',
  },
  {
    id: 7,
    name: 'Sri Vasudevatirtha',
    nameKannada: 'ಶ್ರೀ ವಾಸುದೇವತೀರ್ಥರು',
    titles: ['Devotee of Brahmasutrabhashya'],
    lineagePosition: 7,
    guru: 'Sri Vamanatirtha',
    asramaGuru: 6,
    asramaShishya: 8,
    biography: {
      scholarlyFocus: 'Continuing the rich tradition of worship and prescribed observance, he used to teach and give thoughtful lectures on the Brahmasutrabhashya of Srimadhvacharya.',
      devotionToTexts: 'He showed keen interest and devoted inclination towards the Brahmasutrabhashya, regarding it as a replica or an image of the presence of Madhva. The whole text was memorized on his tongue.',
      lifestyle: 'He was not much interested in touring. The major part of his life was spent in the holy presence of Lord Krishna at Udupi.',
    },
    personalityAttributes: ['Memorized entire Brahmasutrabhashya', 'Stationary ascetic (preferred Udupi over touring)'],
    importantDates: {
      vrindavanaPrevesha: '1369 A.D.',
      pontificalDuration: '7 years',
      event: 'Entered the holy tomb.',
    },
    description: 'Seventh peetadhipathi who had memorized the entire Brahmasutrabhashya and spent his life in Udupi near Lord Krishna.',
  },
  {
    id: 8,
    name: 'Sri Vedavyasatirtha',
    nameKannada: 'ಶ್ರೀ ವೇದವ್ಯಾಸತೀರ್ಥರು',
    titles: ['Matchless Scholar', 'Great Debater'],
    lineagePosition: 8,
    guru: 'Sri Vasudevatirtha',
    asramaGuru: 7,
    asramaShishya: 9,
    biography: {
      scholarship: 'He was a matchless scholar and a great debater. He was always at the forefront in debating with opponents.',
      debatingSkill: 'While refuting the tenets of opponents, he could quote the statements spontaneously from their own works. With the choicest blessings of SriHari-Vayu-Guru, he excelled and shined in debates and discourses.',
      expertise: 'He had a good deal of mastery in Shankarabhashya and other works also.',
    },
    personalityAttributes: ['Spontaneous debater', 'Mastery of Opponent Texts (Shankarabhashya)'],
    importantDates: {
      vrindavanaPrevesha: '1377 A.D.',
      pontificalDuration: '8 years',
      event: 'Entered the holy Vrindavana.',
    },
    description: 'Eighth peetadhipathi, a matchless debater who could quote from opponent texts spontaneously during debates.',
  },
  {
    id: 9,
    name: 'Sri Varahatirtha',
    nameKannada: 'ಶ್ರೀ ವರಾಹತೀರ್ಥರು',
    titles: ['Great Yogin', 'Devotee of Japa and Tapa'],
    lineagePosition: 9,
    guru: 'Sri Vedavyasatirtha',
    asramaGuru: 8,
    asramaShishya: 10,
    biography: {
      discipleship: 'He was the direct disciple of Sri Vedavyasatirtha.',
      spiritualPractice: 'He was always engaged in the performance of Japa (muttering prayer) and Tapa (penance). Endowed with deep Yogic power, he preferred to have the pleasure of deep meditation like a great Yogin.',
      lifestyle: 'He liked to be in a lonely place always, avoiding crowds to focus on his austerity.',
      ministry: 'Sri Varahatirtha was known for blessing the fruit of his Tapas to faithful devotees.',
      succession: 'He nominated his successor to the hierarchy while he was still middle-aged and handed over the responsibility to him.',
    },
    personalityAttributes: ['Deep Yogic Power', 'Lover of Solitude', 'Middle-aged Retirement'],
    importantDates: {
      vrindavanaPrevesha: '1386 A.D.',
      pontificalDuration: '9 years',
      event: 'Entered the holy tomb.',
    },
    description: 'Ninth peetadhipathi, a great Yogin who preferred solitude for deep meditation and Japa-Tapa practices.',
  },
  {
    id: 10,
    name: 'Sri Vedatmatirtha',
    nameKannada: 'ಶ್ರೀ ವೇದಾತ್ಮತೀರ್ಥರು',
    titles: ['Great Poet', 'Scholar of Veda and Vedanga'],
    lineagePosition: 10,
    guru: 'Sri Varahatirtha',
    asramaGuru: 9,
    asramaShishya: 11,
    peethaFrom: '1386',
    peethaTo: '1398',
    biography: {
      reputation: 'During the 14th century, he was a popular successor in the hierarchy of Sri Vishnutirtha. The tradition records that he was well versed in Veda and Vedangas.',
    },
    personalityAttributes: ['Poetic Talent', 'Grammatical Skill'],
    worksAuthored: [
      { title: 'Kavikarnamrutam', description: 'Commentary on Vayustuti of Trivikrama Panditacharya. Brims with poetic talent and grammatical skill.', status: 'Available/Published' },
      { title: 'Commentary on Nakhastuti', description: 'A commentary on the Nakhastuti of Madhva.', status: 'Likely authored but not definitively found' },
    ],
    importantDates: {
      vrindavanaPrevesha: '1398 A.D.',
      pontificalDuration: '12 years',
      event: 'Entombed.',
    },
    description: 'Tenth peetadhipathi, a great poet versed in Veda and Vedangas. His work Kavikarnamrutam shows his poetic and grammatical mastery.',
  },
  {
    id: 11,
    name: 'Sri Vishwavandyatirtha I',
    nameKannada: 'ಶ್ರೀ ವಿಶ್ವವಂದ್ಯತೀರ್ಥರು - ೧',
    titles: ['Multi-faceted Personality', 'Master of All Lores and Arts'],
    lineagePosition: 11,
    guru: 'Sri Vedatmatirtha',
    asramaGuru: 10,
    asramaShishya: 12,
    biography: {
      expertise: 'He was highly learned and well experienced in both Shastric fields and worldly affairs. He was the master of all lores and arts.',
    },
    personalityAttributes: ['Expert in Shastra and Worldly Affairs', 'Undefeated Debater', 'Quick-witted'],
    importantDates: {
      vrindavanaPrevesha: '1422 A.D.',
      pontificalDuration: '24 years',
      event: 'Entered the holy Vrindavana.',
    },
    description: 'First of the peetadhipathis bearing the name Vishwavandya. A multi-faceted personality who excelled in scholarly debates with quick-witted responses.',
  },
  {
    id: 12,
    name: 'Sri Ratnagarbhatirtha',
    nameKannada: 'ಶ್ರೀ ರತ್ನಗರ್ಭತೀರ್ಥರು',
    titles: ['Inestimable Yogin', 'Matchless Scholar'],
    lineagePosition: 12,
    guru: 'Sri Vishwavandyatirtha I',
    asramaGuru: 11,
    asramaShishya: 13,
    biography: {
      education: 'He studied Veda, Vedanga, and Vedanta under his Guru and became a matchless scholar within a short period of time.',
    },
    miracles: [
      { event: 'Peace among Beasts', description: 'By the impact of his rigorous Tapas, the cruel beasts of that region gave up their born enmity mutually.' },
      { event: 'Saving the Chowt King', description: 'When the king of the Chowt family was attacked by enemies, Swamiji meditated on Bhuvaraha and Lord Varaha destroyed the enemy force.' },
      { event: 'Creation of Water Spring', description: 'Lord Varaha created a water spring that flows even during summer at the appeal of this seer.' },
      { event: 'Reflection of Varaha', description: 'Even now the reflection of the image of Varaha is seen in the small pond on top of that region.' },
    ],
    personalityAttributes: ['Levitation Power', 'Yogic Discipline'],
    worksAuthored: [
      { title: 'Commentary on Mahabharata Tatparyanirnaya', status: 'Referenced' },
    ],
    vrindavanaLocation: {
      name: 'Narala Kshetra',
      address: 'Narala, near Ganjimatha in Mangalore Taluk',
    },
    importantDates: {
      vrindavanaPrevesha: 'Prior to 1422 A.D.',
      event: 'Departed using Yogic power before his Guru.',
      notes: 'He departed from his mortal body with the help of self Yogic power when his Guru was still alive.',
    },
    description: 'An inestimable Yogin who could levitate over hundred feet in the air for Tapas. His penance brought peace even among wild beasts.',
  },
  {
    id: 13,
    name: 'Sri Vedangatirtha',
    nameKannada: 'ಶ್ರೀ ವೇದಾಂಗತೀರ್ಥರು',
    titles: ['Great Author', 'Scholar of Veda-Vedanga-Vedanta'],
    lineagePosition: 13,
    guru: 'Sri Vishwavandyatirtha I',
    asramaGuru: 11,
    asramaShishya: 14,
    biography: {
      education: 'In the lineage of Vishnutirtha, he happened to be a great author prior to Vadirajatirtha. He took Samnyasashrama from Vishwavandyatirtha and studied Veda-Vedanga-Vedanta.',
      ministry: 'He devotedly engaged in learning and teaching of lores even when he was on pilgrimage.',
    },
    worksAuthored: [
      { description: 'Authored some works that include commentaries, glosses, and independent works.', status: 'Buried underground by Sri Vadirajatirtha near the Vrindavana.' },
    ],
    vrindavanaLocation: {
      name: 'Bilagi',
      address: 'Bilagi near Siddapur in Sirsi Taluk, on the bank of Soma river (Aghanashini)',
    },
    importantDates: {
      vrindavanaPrevesha: '1441 A.D.',
      event: 'Entered the holy Vrindavana.',
      location: 'Bilagi near Siddapur in Sirsi Taluk',
    },
    description: 'Thirteenth peetadhipathi, a great author. Near his Vrindavana, Sri Vadirajatirtha kept a set of all his works underground and installed statues of Lord Vedavyasa, Hanuman, and Garuda.',
  },
  {
    id: 14,
    name: 'Sri Vidyapatitirtha',
    nameKannada: 'ಶ್ರೀ ವಿದ್ಯಾಪತಿತೀರ್ಥರು',
    titles: ['Ardent Disciple', 'Pious and Virtuous'],
    lineagePosition: 14,
    guru: 'Sri Vedangatirtha',
    asramaGuru: 13,
    asramaShishya: 15,
    biography: {
      discipleship: 'He was an ardent disciple of Sri Vedangatirtha.',
      reputation: 'He was known best among the pious and virtuous.',
      lifestyle: 'He spent much of his life period in Udupi.',
      devotion: 'He used to recite and chant the rendering of holy texts even while walking.',
    },
    personalityAttributes: ['Constant Chanter', 'Resident of Udupi'],
    importantDates: {
      vrindavanaPrevesha: '1449 A.D.',
      pontificalDuration: '8 years',
      event: 'Entered the holy Vrindavana.',
    },
    description: 'Fourteenth peetadhipathi known for his constant chanting of holy texts, even while walking.',
  },
  {
    id: 15,
    name: 'Sri Vishwavandyatirtha II',
    nameKannada: 'ಶ್ರೀ ವಿಶ್ವವಂದ್ಯತೀರ್ಥರು - ೨',
    titles: ['Possessor of Mystic Powers (Anima, Mahima, Garima)', 'Compassionate Saint'],
    lineagePosition: 15,
    guru: 'Sri Vidyapatitirtha',
    asramaGuru: 14,
    asramaShishya: 16,
    biography: {
      spiritualPowers: 'Being the successor of Vidyapatitirtha, he was endowed with unique powers of Anima, Mahima, Garima etc.',
      nature: 'Being merciful and compassionate, he had great concern for saving the honest mass.',
      lifestyle: 'Sometimes, he roamed about lonely without any fear.',
    },
    miracles: [
      { event: 'Paralysed Opponents', description: 'Once at the time of Paryaya, he, with his mystic power, paralysed the attempts of his opponents.' },
    ],
    personalityAttributes: ['Mystic Power (Siddhi)', 'Fearless', 'Compassionate Healer'],
    importantDates: {
      vrindavanaPrevesha: '1458 A.D.',
      pontificalDuration: '9 years',
      event: 'Entered the holy tomb.',
    },
    description: 'Second peetadhipathi with the name Vishwavandya. Endowed with mystic powers like Anima, Mahima, and Garima.',
  },
  {
    id: 16,
    name: 'Sri Vishwatirtha',
    nameKannada: 'ಶ್ರೀ ವಿಶ್ವತೀರ್ಥರು',
    titles: ['Propagator of Dvaita Siddhanta'],
    lineagePosition: 16,
    asramaGuru: 15,
    asramaShishya: 17,
    biography: {
      observance: 'He put into practice the prescribed norms of Parampara without any flaws.',
      mission: 'He dedicated his life to propagate the doctrines of Dvaita Siddhanta on a war footing and then attained the holy feet of the Lord.',
    },
    personalityAttributes: ['Flawless Observance', 'Aggressive Propagator of Faith'],
    importantDates: {
      vrindavanaPrevesha: '1466 A.D.',
      pontificalDuration: '8 years',
      event: 'Entered the holy Vrindavana.',
    },
    description: 'Sixteenth peetadhipathi who propagated Dvaita Siddhanta with flawless observance of tradition.',
  },
  {
    id: 17,
    name: 'Sri Vitthalatirtha',
    nameKannada: 'ಶ್ರೀ ವಿಠ್ಠಲತೀರ್ಥರು',
    titles: ['Devotee of Lord Vedavyasa'],
    lineagePosition: 17,
    asramaGuru: 16,
    asramaShishya: 18,
    biography: {
      residence: 'He used to stay at Madhyavatamatha for a longer time.',
      devotion: 'He worshipped Lord Vedavyasa with pure devotion and dedication.',
    },
    personalityAttributes: ['Devotion to Vedavyasa', 'Resident of Madhyavatamatha'],
    importantDates: {
      vrindavanaPrevesha: '1473 A.D.',
      pontificalDuration: '7 years',
      event: 'Entered the holy tomb.',
    },
    description: 'Seventeenth peetadhipathi, devoted especially to Lord Vedavyasa worship at Madhyavatamatha.',
  },
  {
    id: 18,
    name: 'Sri Varadarajatirtha I',
    nameKannada: 'ಶ್ರೀ ವರದರಾಜತೀರ್ಥರು - ೧',
    titles: ['Renovator of Kumbhasimatha', 'Master of Bhagavadgita'],
    lineagePosition: 18,
    asramaGuru: 17,
    asramaShishya: 19,
    biography: {
      pilgrimage: 'He went on sacred pilgrimage and visited the holy centres of this vast land many times.',
      scholarship: 'He had academic mastery over the Bhagavadgita. Hence, he held scholarly debates and discourses in many places.',
    },
    miracles: [
      { event: 'Curing Speechlessness', description: 'With mystic power, Sri Varadarajatirtha blessed a dumb, speechless celibate with good oration.' },
      { event: 'Curing Cancer', description: 'He saved a Brahmin by the name of Narahari of Kumbhasi from the dreadful disease of cancer.' },
    ],
    personalityAttributes: ['Mystic Healer', 'Scholar of Gita'],
    vrindavanaLocation: {
      name: 'Kumbhasimatha',
      address: 'Kumbhasi, Udupi Dist. - by the side of Harihareshwara temple',
    },
    importantDates: {
      vrindavanaPrevesha: '1481 A.D.',
      pontificalDuration: '8 years',
      event: 'Entombed.',
    },
    description: 'First peetadhipathi named Varadaraja. He renovated Kumbhasimatha and was known for healing miracles.',
  },
  {
    id: 19,
    name: 'Sri Vagishatirtha',
    nameKannada: 'ಶ್ರೀ ವಾಗೀಶತೀರ್ಥರು',
    titles: ['Ashramaguru of Sri Vadirajatirtha', 'Trikalajnani (Knower of Past, Present, and Future)'],
    lineagePosition: 19,
    asramaGuru: 18,
    asramaShishya: 20,
    peethaFrom: '1481',
    peethaTo: '1518',
    biography: {
      spiritualPowers: 'He was a saint-scholar having the experience of the vision of the Lord through intuitive knowledge.',
    },
    personalityAttributes: ['Trikalajnani', 'Spiritual Vision', 'Guru of Vadiraja'],
    importantDates: {
      vrindavanaPrevesha: '1518 A.D.',
      tithi: 'Chaitra Bahula Dvitiya',
      pontificalDuration: '37 years',
      event: 'Departed from mortal sight.',
    },
    description: 'Nineteenth peetadhipathi. He was the Ashrama Guru of the great Sri Vadirajatirtha. Through Vagishatirtha\'s blessing, Lord Varaha blessed the Ramacharya couple for Vadiraja\'s incarnation.',
  },
  {
    id: 20,
    name: 'Sri Vadirajatirtha',
    nameKannada: 'ಶ್ರೀ ವಾದಿರಾಜತೀರ್ಥರು',
    titles: ['Crest Jewel of the Succession', 'Latavya Ruju God Incarnation', 'Undaunted Debater', 'Great Poet'],
    lineagePosition: 20,
    guru: 'Sri Vagishatirtha',
    asramaGuru: 19,
    asramaShishya: 21,
    poorvashramaName: 'Varaha',
    peethaFrom: '1488',
    peethaTo: '1600',
    aradhana: 'Phalguna Shukla Dvitiya',
    aradhanaKannada: 'ಫಾಲ್ಗುಣ ಶುಕ್ಲ ದ್ವಿತೀಯಾ',
    biography: {
      earlyLife: 'Born on Magha Shukla Dwadashi of Sharvari Samvatsara (1481 A.D.) to Sri Ramacharya and Gouri. Birth name was Varaha as he was born with the blessings of Lord Varaha.',
      initiationStory: 'Ordained into Samnyasashrama at the age of 7 by Vagishatirtha. Named Vadirajatirtha, signifying rich proficiency and being an undaunted debater like a mighty lion to opponents.',
    },
    personalityAttributes: ['Incarnation of Latavya', 'Mystic Power', 'Compassionate Healer', 'Great Poet'],
    worksAuthored: [
      'Rukminishavijaya (Mahakavya)',
      'Tirthaprabandha',
      'Yuktimallika',
      'Nyayaratnavali',
      'Mahabharatalakshalankara',
      'SvapnaVrindavanakhyana',
      'Lakshmi Shobhane',
      'Numerous Padas and Suladis',
    ],
    artifactsAssociated: [
      { name: 'Hayagriva Icon', description: 'Obtained from Daivajna brahmin. Worshipped with special sweet dish (Hayagriva).' },
      { name: 'Vyasamushti', description: 'Brought from Vyasarajaru, kept in Madhyavatamatha for daily worship.' },
    ],
    miracles: [
      { event: 'Vyasamushti', description: 'Brought the Vyasamushti back from Vyasarajaru and kept it in the Madhyavatamatha for daily worship.' },
      { event: 'Hayagriva Darshana', description: 'As promised, Lord Hayagriva appeared before Vadiraja as an Archavatara.' },
      { event: 'Laksha-lankara', description: 'At the direction of Lord Vedavyasa, he authored an excellent commentary on Mahabharata to fulfill his mother\'s coveted desire.' },
    ],
    vrindavanaLocation: {
      name: 'Pancha Vrindavana',
      address: 'Sode (Sonda), near Sirsi, Uttara Kannada District, Karnataka',
      latitude: 14.4433,
      longitude: 74.8733,
    },
    importantDates: {
      vrindavanaPrevesha: '1600 A.D.',
      event: 'Entered Vrindavana alive at Sode.',
      notes: 'Lived for 120 years - the longest lifespan ever seen. In charge of pontifical seat for 83 years. Assumed five lustrous forms in all five Vrindavanas.',
    },
    description: `Sri Vadiraja was a great saint philosopher, the most facile writer in the Dvaita system. He was a gifted poet, a great mystic, a noted Haridasa. Sri Vadiraja was the only person after Sri Madhwacharya to visit Urdhvabadari. He graced the Sarvajna Peetha 8 times across his life and performed five biennial Paryayas. His mortal life span of 120 years was the longest ever seen.`,
  },
  {
    id: 21,
    name: 'Sri Vedavedyatirtha',
    nameKannada: 'ಶ್ರೀ ವೇದವೇದ್ಯತೀರ್ಥರು',
    titles: ['Gavya Ruju God (Tradition)', 'Rushi of Vadiraja Mantra'],
    lineagePosition: 21,
    guru: 'Sri Vadirajatirtha',
    asramaGuru: 20,
    asramaShishya: 22,
    asramaSweekara: '1540 A.D.',
    peethaFrom: '1540',
    peethaTo: '1616',
    biography: {
      initiationStory: 'Vadiraja gave Samnyasashrama to a qualified candidate in 1540 and named him Sri Vedavedyatirtha.',
    },
    personalityAttributes: ['Ruju God (Gavya)', 'Devoted Disciple', 'Temple Renovator'],
    worksAuthored: [
      { title: 'Commentary on Tantrasara', status: 'Unfound' },
    ],
    importantDates: {
      vrindavanaPrevesha: '1616 A.D.',
      tithi: 'Kartika Krishnapaksha Trayodashi',
      pontificalDuration: '76 years (Ashrama Period), 15 years (Pontifical Charge)',
      event: 'Entombed at Sonda besides Vadiraja\'s Vrindavana.',
    },
    description: 'Twenty-first peetadhipathi ordained by Sri Vadirajatirtha. He introduced the system of "Samapuja" worshipping Vadiraja with god Vayu and his incarnations. Known as one of the Ruju gods namely Gavya.',
  },
  {
    id: 22,
    name: 'Sri Vidyanidhitirtha',
    nameKannada: 'ಶ್ರೀ ವಿದ್ಯಾನಿಧಿತೀರ್ಥರು',
    titles: ['Right Hand to Vedavedya', 'Good Orator'],
    lineagePosition: 22,
    guru: 'Sri Vedavedyatirtha',
    asramaGuru: 21,
    asramaShishya: 23,
    asramaSweekara: '1585 A.D.',
    biography: {
      education: 'He studied under Sri Vadiraja. He was a good orator and right hand to Vedavedya.',
    },
    personalityAttributes: ['Short Life Span', 'Pilgrim', 'Orator'],
    vrindavanaLocation: {
      name: 'Kumbhasimatha',
      address: 'Kumbhasi - by the side of the Vrindavana of Sri Varadarajatirtha-I',
    },
    importantDates: {
      vrindavanaPrevesha: '1598 A.D.',
      pontificalDuration: '13 years (Ashrama)',
      event: 'Entombed at Kumbhasimatha.',
      notes: 'Only peetadhipathi who had not performed Paryaya at Udupi.',
    },
    description: 'Twenty-second peetadhipathi. The only one in the lineage who had not performed the Paryaya at Udupi. He was asked by Vadiraja to go on pilgrimage due to short life span.',
  },
  {
    id: 23,
    name: 'Sri Vedanidhitirtha',
    nameKannada: 'ಶ್ರೀ ವೇದನಿಧಿತೀರ್ಥರು',
    lineagePosition: 23,
    asramaGuru: 22,
    asramaShishya: 24,
    description: 'Twenty-third peetadhipathi. In front of him, the Svapnavrindavanakhyana was revealed through a devoted brahmin who received teachings from Sri Vadiraja in his dreams over many years.',
  },
  {
    id: 24,
    name: 'Sri Varadarajatirtha II',
    nameKannada: 'ಶ್ರೀ ವರದರಾಜತೀರ್ಥರು - ೨',
    titles: ['Devoted Servant of Vadiraja'],
    lineagePosition: 24,
    guru: 'Sri Vedanidhitirtha',
    asramaGuru: 23,
    asramaShishya: 25,
    biography: {
      residence: 'He lived in Tirthahalli Matha for more time.',
      ministry: 'He regularly engaged in Patha-Pravachana (teaching and discourse) in his Matha at Tirthahalli.',
    },
    personalityAttributes: ['Regular Preacher', 'Resident of Tirthahalli'],
    importantDates: {
      vrindavanaPrevesha: '1673 A.D.',
      pontificalDuration: '25 years',
      paryayaPeriod: '1660-1661',
      event: 'Entered the holy Vrindavana.',
    },
    description: 'Second peetadhipathi bearing the name Varadaraja. Graced with blessing favour of Vadiraja through devoted service.',
  },
  {
    id: 25,
    name: 'Sri Vishwadhirajatirtha',
    nameKannada: 'ಶ್ರೀ ವಿಶ್ವಾಧಿರಾಜತೀರ್ಥರು',
    titles: ['Dedicated Scholar', 'Servant of Vadiraja'],
    lineagePosition: 25,
    asramaGuru: 24,
    asramaShishya: 26,
    biography: {
      devotion: 'He preferred to stay at Sode and offered devoted service at the feet of Vadiraja.',
    },
    personalityAttributes: ['Debater', 'Teacher of Sarvamula'],
    vrindavanaLocation: {
      name: 'Sode',
      address: 'By the side of the Mruttikavrindavana of Sri Vrindavanacharya',
    },
    importantDates: {
      vrindavanaPrevesha: '1688 A.D.',
      pontificalDuration: '15 years',
      paryayaPeriod: '1676-1677',
      event: 'Entombed at Sode.',
    },
    description: 'Twenty-fifth peetadhipathi who preferred to stay at Sode. During Paryaya, he taught Sarvamula and defeated opponents in debate.',
  },
  {
    id: 26,
    name: 'Sri Vadivandyatirtha',
    nameKannada: 'ಶ್ರೀ ವಾದಿವಂದ್ಯತೀರ್ಥರು',
    titles: ['Distinguished Scholar', 'Defender of Siddhanta'],
    lineagePosition: 26,
    asramaGuru: 25,
    asramaShishya: 27,
    biography: {
      scholarship: 'He was well recognised as a distinguished scholar. He taught Nyaya-sudha and other major Vedantic works many times.',
    },
    personalityAttributes: ['Expert on Mithyatva Refutation', 'Prolific Teacher of Nyayasudha'],
    worksAuthored: [
      { title: 'Sri Vadirajastuti', status: 'Available' },
      { title: 'Sri Vadirajashtaka', status: 'Available' },
      { title: 'Jayastotra', status: 'Available' },
      { title: 'Vadirajadhyanaprakara', status: 'Available' },
    ],
    vrindavanaLocation: {
      name: 'Sode',
      address: 'Besides the Vrindavana of Sri Vedanidhitirtha',
    },
    importantDates: {
      vrindavanaPrevesha: '1706 A.D.',
      pontificalDuration: '18 years',
      paryayaPeriod: '1692-1693',
      event: 'Entombed.',
    },
    description: 'Twenty-sixth peetadhipathi. He defeated Shamashastry, a staunch Shaivadvaita scholar, in a debate on the "Mithyatva" concept.',
  },
  {
    id: 27,
    name: 'Sri Vishwavandyatirtha III',
    nameKannada: 'ಶ್ರೀ ವಿಶ್ವವಂದ್ಯತೀರ್ಥರು - ೩',
    titles: ['Tireless Traveller', 'Propagator of Knowledge'],
    lineagePosition: 27,
    guru: 'Sri Vadivandyatirtha',
    asramaGuru: 26,
    asramaShishya: 28,
    biography: {
      ministry: 'He toured the country extensively to bless the disciples. During his travel, he taught Shastras to the students and propagated the philosophy.',
    },
    personalityAttributes: ['Itinerant Preacher', 'Shastra Teacher'],
    vrindavanaLocation: {
      name: 'Undaru',
      address: 'Near Innanje',
    },
    importantDates: {
      vrindavanaPrevesha: '1729 A.D.',
      pontificalDuration: '23 years',
      paryayaPeriod: '1708-1709',
      event: 'Entombed at Undaru.',
    },
    description: 'Third peetadhipathi with the name Vishwavandya. A tireless traveller who taught Shastras across the country.',
  },
  {
    id: 28,
    name: 'Sri Vishwavedatirtha',
    nameKannada: 'ಶ್ರೀ ವಿಶ್ವವೇದತೀರ್ಥರು',
    titles: ['Scholarly Teacher', 'Devoted Ascetic'],
    lineagePosition: 28,
    guru: 'Sri Vishwavandyatirtha III',
    asramaGuru: 27,
    asramaShishya: 29,
    biography: {
      lifestyle: 'He led a very austere life, strictly adhering to the vows of the order.',
    },
    personalityAttributes: ['Strict Adherence to Vows', 'Patron of Annadana'],
    vrindavanaLocation: {
      name: 'Sode',
      address: 'Sode',
    },
    importantDates: {
      vrindavanaPrevesha: '1736 A.D.',
      pontificalDuration: '7 years',
      paryayaPeriod: '1724-1725',
      event: 'Entered the holy Vrindavana.',
    },
    description: 'Twenty-eighth peetadhipathi known for strict austerity. During Paryaya, he focused on Annadana (mass feeding) and Jnanadana (dissemination of knowledge).',
  },
  {
    id: 29,
    name: 'Sri Vishwanidhitirtha',
    nameKannada: 'ಶ್ರೀ ವಿಶ್ವನಿಧಿತೀರ್ಥರು',
    titles: ['Scholar of Nyaya', 'Pious Saint'],
    lineagePosition: 29,
    guru: 'Sri Vishwavedatirtha',
    asramaGuru: 28,
    asramaShishya: 30,
    biography: {
      scholarship: 'He was a profound scholar, particularly in Nyaya Shastra and Vedanta.',
      residence: 'He spent his final days at Sode, immersed in meditation and worship.',
    },
    personalityAttributes: ['Nyaya Scholar', 'Devoted Worshipper'],
    vrindavanaLocation: {
      name: 'Sode',
      address: 'Sode',
    },
    importantDates: {
      vrindavanaPrevesha: '1753 A.D.',
      pontificalDuration: '17 years',
      paryayaPeriod: '1740-1741',
      event: 'Entombed.',
    },
    description: 'Twenty-ninth peetadhipathi, profound scholar in Nyaya Shastra and Vedanta.',
  },
  {
    id: 30,
    name: 'Sri Vishwadhishatirtha',
    nameKannada: 'ಶ್ರೀ ವಿಶ್ವಾಧೀಶತೀರ್ಥರು',
    titles: ['Scholar of Veda-Vedanta', 'Pious Ascetic'],
    lineagePosition: 30,
    guru: 'Sri Vishwanidhitirtha',
    asramaGuru: 29,
    asramaShishya: 31,
    biography: {
      scholarship: 'He was well-versed in Veda and Vedanta. He guided many students in their advanced studies of Shastras.',
    },
    personalityAttributes: ['Efficient Administrator', 'Shastra Scholar'],
    vrindavanaLocation: {
      name: 'Sode',
      address: 'Sode, in the company of the other great Pontiffs',
    },
    importantDates: {
      vrindavanaPrevesha: '1761 A.D.',
      pontificalDuration: '8 years',
      paryayaPeriod: '1756-1757',
      event: 'Entombed.',
    },
    description: 'Thirtieth peetadhipathi, efficient administrator versed in Veda and Vedanta.',
  },
  {
    id: 31,
    name: 'Sri Vishweshatirtha',
    nameKannada: 'ಶ್ರೀ ವಿಶ್ವೇಶತೀರ್ಥರು',
    titles: ['Scholar of Scriptures', 'Reviver of Tradition'],
    lineagePosition: 31,
    guru: 'Sri Vishwadhishatirtha',
    asramaGuru: 30,
    asramaShishya: 32,
    biography: {
      ministry: 'He was a dedicated teacher who imparted knowledge of the Vedas and Shastras to many disciples.',
    },
    personalityAttributes: ['Performer of Two Paryayas', 'Dedicated Teacher'],
    vrindavanaLocation: {
      name: 'Sode',
      address: 'Sode',
    },
    importantDates: {
      vrindavanaPrevesha: '1799 A.D.',
      pontificalDuration: '38 years',
      event: 'Entombed.',
      notes: 'Performed two Paryayas: 1772-1773 and 1788-1789',
    },
    description: 'Thirty-first peetadhipathi who had the unique opportunity to conduct two biennial Paryayas of Lord Sri Krishna.',
  },
  {
    id: 32,
    name: 'Sri Vishwapriyatirtha',
    nameKannada: 'ಶ್ರೀ ವಿಶ್ವಪ್ರಿಯತೀರ್ಥರು',
    titles: ['Performer of Four Paryayas', 'Dirgha-kala Pontiff (Longest Reigning)'],
    lineagePosition: 32,
    guru: 'Sri Vishweshatirtha',
    asramaGuru: 31,
    asramaShishya: 33,
    peethaFrom: '1774',
    peethaTo: '1865',
    biography: {
      ministry: 'His long tenure brought stability and economic consolidation to the Matha. He traveled extensively to maintain contact with disciples.',
    },
    personalityAttributes: ['Longevity', 'Administrative Stability', 'Record Paryayas'],
    vrindavanaLocation: {
      name: 'Sode',
      address: 'Sode, marking the resting place of a historical figure',
    },
    importantDates: {
      vrindavanaPrevesha: '1865 A.D.',
      pontificalDuration: '66 years',
      event: 'Entombed.',
      notes: 'Performed four Paryayas (after Sri Vadiraja): 1804-1805, 1820-1821, 1836-1837, 1852-1853',
    },
    description: 'Thirty-second peetadhipathi with longest tenure of 66 years. He holds the unique distinction (after Sri Vadiraja) of performing four biennial Paryayas.',
  },
  {
    id: 33,
    name: 'Sri Vishwadhishatirtha',
    nameKannada: 'ಶ್ರೀ ವಿಶ್ವಾಧೀಶತೀರ್ಥರು',
    titles: ['Paryaya Vrindavana Pontiff'],
    lineagePosition: 33,
    guru: 'Sri Vishwapriyatirtha',
    asramaGuru: 32,
    asramaShishya: 34,
    vrindavanaLocation: {
      name: 'Udupi',
      address: 'Within the premises of the Sri Krishna Matha in Udupi (near the Yagashala/Goshala area)',
    },
    importantDates: {
      vrindavanaPrevesha: '1868 A.D.',
      pontificalDuration: '3 years',
      paryayaPeriod: '1868-1869',
      event: 'Entombed.',
      notes: 'Departed during Paryaya before completion - a significant spiritual event.',
    },
    description: 'Thirty-third peetadhipathi. He departed from his mortal body while conducting the Paryaya worship before completion. His Vrindavana is one of the few Sode Matha Vrindavanas located directly in Udupi.',
  },
  {
    id: 34,
    name: 'Sri Vishwendratirtha',
    nameKannada: 'ಶ್ರೀ ವಿಶ್ವೇಂದ್ರತೀರ್ಥರು',
    titles: ['Patron of Education', 'Ayurvedic Physician', 'Poet (Rajesh-Rajanath)'],
    lineagePosition: 34,
    guru: 'Sri Vishwadhishwaratirtha',
    asramaGuru: 33,
    asramaShishya: 35,
    asramaSweekara: '1897 A.D. (approx)',
    biography: {
      education: 'Due to early demise of predecessor, he continued Shastric studies under Sri Vibudhapriyatirtha of Adamaru Matha. He became highly qualified in Veda-Vedanta.',
    },
    personalityAttributes: ['Visionary Educationist', 'Expert Physician (Ayurveda)', 'Literary Talent'],
    worksAuthored: [
      'Kannada poems under pen name "Rajesh-Rajanath"',
      'Sri Vadirajashtaka (Sanskrit praise poem)',
    ],
    vrindavanaLocation: {
      name: 'Udyavara',
      address: 'Sode Vadiraja Matha branch in Udyavara',
    },
    importantDates: {
      vrindavanaPrevesha: '1943 A.D.',
      pontificalDuration: '44 years',
      event: 'Entombed at Udyavara.',
      notes: 'Performed three Paryayas: 1900-1901, 1916-1917, 1932-1933. Established Vishnumurthy Hayavadanaswamy High School at Innanje. Formulated Hayagriva Taila for rheumatic pains.',
    },
    description: 'Thirty-fourth peetadhipathi. A visionary who established modern education in the region. Being a great Ayurvedic physician, he formulated "Hayagriva Taila" for rheumatic pains still used today.',
  },
  {
    id: 35,
    name: 'Sri Vishwottamatirtha',
    nameKannada: 'ಶ್ರೀ ವಿಶ್ವೋತ್ತಮತೀರ್ಥರು',
    titles: ['Architect of Modern Sode', 'Silent Saint (Mita-bhashi)', 'Tapasvi'],
    lineagePosition: 35,
    guru: 'Sri Vishwendratirtha',
    asramaGuru: 34,
    asramaShishya: 36,
    asramaSweekara: '1943 A.D.',
    peethaFrom: '1943',
    peethaTo: '2007',
    biography: {
      earlyLife: 'Birth name was Madhava. Took Samnyasashrama at the tender age of 9 in 1943.',
      education: 'He studied under the learned Sri Vidyasamudratirtha of Kaniyoor Matha and other scholars, mastering the Shastras.',
    },
    personalityAttributes: ['Architect of Sode Development', 'Performed 4 Paryayas', 'Strict Austerity'],
    vrindavanaLocation: {
      name: 'Sode',
      address: 'Sode, the Kshetra he lovingly developed throughout his life',
    },
    importantDates: {
      vrindavanaPrevesha: 'August 18, 2007 A.D.',
      pontificalDuration: '64 years',
      event: 'Attained the holy feet of Sri Hari-Vayu-Gurugalu at Sode.',
      notes: 'Performed four Paryayas: 1948-1949, 1964-1965, 1980-1981, 1996-1997. Established Bhavisameera Gurukula at Sode in 2006.',
    },
    description: 'Thirty-fifth peetadhipathi credited with complete transformation of Sode Kshetra. Known for his tall stature (Ajanubahu) and majesty "like fire covered with ash". Extremely simple, spoke very little, focused entirely on austerity.',
  },
  {
    id: 36,
    name: 'Sri Vishwavallabhatirtha',
    nameKannada: 'ಶ್ರೀ ವಿಶ್ವವಲ್ಲಭತೀರ್ಥರು',
    titles: ['Current Pontiff (Pithadhipati)', 'Visionary Educationist', 'Patron of Green Revolution (Koti Vruksha)'],
    lineagePosition: 36,
    guru: 'Sri Vishwottamatirtha',
    asramaGuru: 35,
    asramaSweekara: 'June 14, 2006 A.D.',
    poorvashramaName: 'Srinivasa Tantri',
    biography: {
      education: 'He is a scholar in Nyaya and Vedanta. Under the guidance of his Guru, he mastered the traditional lores quickly.',
    },
    personalityAttributes: ['Educational Visionary', 'Environmentalist', 'Progressive Leader'],
    importantDates: {
      vrindavanaPrevesha: undefined,
      event: 'Current presiding Pontiff',
      notes: 'First Paryaya: January 18, 2012 - January 18, 2014. Notable project: Koti Vruksha Andolana (planting of one crore saplings).',
    },
    description: 'The present (36th) peetadhipathi of Sri Sode Vadiraja Matha. Established SMVITM engineering college at Bantakal. Notable project "Koti Vruksha Andolana" promotes environmental awareness along with spirituality. He continues the glorious tradition of propagating Dvaita Siddhanta.',
  },
];

// Sri Madhwacharya Information
export const madhwacharyaInfo: MadhwacharyaInfo = {
  name: 'Jagadguru Sri Madhwacharya',
  nameKannada: 'ಜಗದ್ಗುರು ಶ್ರೀ ಮಧ್ವಾಚಾರ್ಯರು',
  photo: undefined, // Placeholder
  birthPlace: 'Pajaka, Udupi District, Karnataka',
  birthYear: '1238 CE',
  mahasamadhi: '1317 CE',
  parents: 'Madhyagehabhat and Vedavati',
  asramaGuru: 'Sri Achyutaprekshatirtha',
  philosophy: 'Dvaita (Tatvavada)',
  keyWorks: [
    'Brahmasutra Bhashya',
    'Gita Bhashya',
    'Upanishad Bhashyas',
    'Mahabharata Tatparya Nirnaya',
    '37 Works collectively known as Sarvamula',
  ],
  description: `Among theistic schools, Sri Madhvacharya occupies key position of repute with regard. The greatness of Sri Madhvacharya is well glorified in the Sumadhvavijaya of Narayana Pandit.

Sri Madhvacharya is held as the third incarnation of god Vayu. Born of pious couple Madhyagehabhat and Vedavati at holy place Pajaka in the present Udupi district of Karnataka, Sri Madhvacharya took Samnyasashrama from Sri Achyutaprekshatirtha. He then became the successor of the pontificial lineage, started from Hamsa formed by Supreme Lord.

He did many miracles in his childhood and youth days. He was the first to go to Urdhvabadari and fortunate to have the holy Darshana of Lord Vedavyasa and Narayana. Receiving choicest blessings from them, Sri Madhvacharya wrote 37 works and dictated others which have been well known as 'Sarvamula'.

Sri Madhvacharya propounded the doctrine of difference. The difference lies between Supreme Lord, material and souls. All these three are different and distinct from each other. Lord Brahman is absolutely Complete (Poorna) in all respects, eternally liberated and hence has no bondage of Samsara. Moksha or complete liberation can be attained through the Lord's grace only. Pure devotion (Bhakti) is the only and chief means to secure Lord's grace.

Sri Madhvacharya set up a separate Matha in Udupi and installed a Saligrama statue of Lord Krishna. He worshiped Lord Krishna for many years. He nominated eight celebrated monks and entrusted to them the worship of Lord Krishna and propagation of Siddhanta. Thus, the Ashta Mathas were established.`,
};

// Sri Bhootaraja Information
export const bhootarajaInfo: BhootarajaInfo = {
  name: 'Sri Bhootaraja',
  nameKannada: 'ಶ್ರೀ ಭೂತರಾಜರು',
  photo: undefined, // Placeholder
  description: `Sri Bhootaraja is the divine attendant (Mukhyakinkara) of Sri Vadirajatirtha, serving the great saint with utmost devotion. 

According to the sacred tradition, Sri Vadiraja expiated the adverse effect of a curse on Sri Bhootaraja and blessed him endowed with super occult powers. Since then, Bhootaraja has been the prime attendant of the Guru, serving him devotedly.

When Sri Vadiraja received the Trivikrama idol from Lord Vedavyasa at Urdhvabadari, it was Sri Bhootaraja who carried the sacred idol to Sonda for installation.

A temple dedicated to Sri Bhootaraja stands in the corridor near the Pancha Vrindavana at Sode. Devotees pay their respects to Sri Bhootaraja before proceeding to the main Vrindavana, acknowledging his eternal service to Sri Vadirajatirtha.

Sri Bhootaraja is worshipped for his protective powers and his ability to fulfill the desires of sincere devotees who approach Sri Vadirajatirtha with pure hearts.`,
  significance: 'Sri Bhootaraja serves as the divine protector and gatekeeer of the Sode Matha. Devotees believe that seeking his blessings before approaching Sri Vadirajatirtha\'s Vrindavana brings special grace and fulfillment of wishes.',
  miracles: [
    'Protects devotees from evil spirits and negative energies',
    'Guides lost travelers to the Matha premises',
    'Fulfills the wishes of sincere devotees',
    'Guards the Matha premises day and night',
  ],
  templeLocation: {
    name: 'Sri Bhootaraja Sannidhi',
    address: 'Near Pancha Vrindavana, Sri Sode Vadiraja Matha, Sode, Karnataka',
    latitude: 14.4433,
    longitude: 74.8733,
  },
};

// Matha History
export const mathaHistory: MathaHistoryInfo = {
  title: 'History of Sri Sode Vadiraja Matha',
  titleKannada: 'ಶ್ರೀ ಸೋದೆ ವಾದಿರಾಜ ಮಠದ ಇತಿಹಾಸ',
  subTitle: 'One of the Ashta Mathas established by Sri Madhwacharya',
  established: '13th Century CE',
  founder: 'Sri Madhwacharya',
  location: {
    name: 'Sode (Sonda)',
    description: '281 km north of Mangalore',
    address: 'Sode, near Sirsi, Uttara Kannada District, Karnataka',
    latitude: 14.4433,
    longitude: 74.8733,
  },
  description: `The Sode Matha is part of the Ashta Mathas set up by Sri Madhvacharya. 281 km north of Mangalore is a small village by the name of Sode. It is also known as Sodha, Sonda and Swadi. This village is special because it is the headquarters of the Sode Matha.

A lake known as the Hayagriva Samudra is located just outside the matha. To the west of the lake, visitors can see the Dhwaja Stamba with depictions of the Hamsa and Garuda in front of the Rama Thrivikrama temple.`,
  significance: `The Sode Matha holds a unique position among the Ashta Mathas as it is the resting place of Sri Vadirajatirtha, one of the most revered saints in the Madhwa tradition. The Pancha Vrindavana, where Sri Vadirajatirtha's mortal remains rest, is the main attraction for thousands of devotees.

The Matha serves as a center for preserving and propagating Dvaita philosophy and continues the unbroken tradition of Vedic learning and devotional practices established by Sri Madhwacharya.`,
  keyMilestones: [
    { year: '13th Century', event: 'Establishment of Sode Matha as one of the Ashta Mathas by Sri Madhwacharya' },
    { year: '1480 CE', event: 'Birth of Sri Vadirajatirtha' },
    { year: '1575 CE', event: 'Sri Vadirajatirtha enters Brindavana (Maha Samadhi)' },
    { year: '16th Century', event: 'Construction of Pancha Vrindavana complex' },
    { year: 'Present', event: 'Sri Vishwavallabhatirtha serves as the 36th Peethadhipathi' },
  ],
  branches: [
    'Udupi Branch',
    'Bangalore Branch',
    'Mumbai Branch',
    'Hubli Branch',
  ],
  content: `The Sode Matha is part of the Ashta Mathas set up by Sri Madhvacharya. 281 km north of Mangalore is a small village by the name of Sode. It is also known as Sodha, Sonda and Swadi. This village is special because it is the headquarters of the Sode Matha.

A lake known as the Hayagriva Samudra is located just outside the matha. To the west of the lake, visitors can see the Dhwaja Stamba with depictions of the Hamsa and Garuda in front of the Rama Thrivikrama temple. This forms the first stage of the matha.

Ahead of this, on the second stage, are the Rajangana and the matha offices. This is the main entrance to the matha. Two wells known as the Antaraganga and Sheetalaganga are on this level.

The Dhavala Ganga tank and Sheethala Ganga tank are set on the lowest stage. The Pancha Vrindavans is located to the east of these tanks. Four Vrindavanas representing the presence of Lord Brahma, Lord Vishnu, Lord Shiva and Vayu form a perfect square with Sri Vadiraja Teertha's Vrindavana in the center.

A stone inscription of the Anuvrindavanakhyana can be seen beside Sri Vadiraja Teertha's Vrindavan. The Sri Vedavyasa temple is located opposite this. In the north is Naga Vana and on the right is the Bhootharaja Temple. Further, towards the east, are tombs of ten holy seers.

The lives of human beings are generally routine in nature, during most part of their life span. People get attracted by and inclined towards objects of enjoyment. But there also exist sorrow, pain, fear, uncertainties, difficulties etc, which affect everybody at one time or other. These negative aspects cause mental disturbance and affect the peace of mind.

Then the belief in God, Who is considered to be omnipresent, omniscient and omnipotent assumes greater importance. Craving for solace, solutions and peace, the people seek the blessing advice of learned scholars and sages. The saint scholars used to live in secluded places like Ashrama, temple, Matha and others. With the power of austerity, they tried their best to help and rescue mankind from mundane worries and sufferings.

Thus, Mathas became the religious centres headed by a Sanyasin with learned scholars and learning pupils. Belonging to one or other cult, Mathas have been playing an important role in continuing the teaching-learning process of sacred lores and preserving the culture and heritage.`,
};
