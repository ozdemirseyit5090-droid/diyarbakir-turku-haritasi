export type EnglishPlaceStory = {
  heading: string;
  body: string;
};

export type EnglishPlaceFolkStory = EnglishPlaceStory & {
  kind?: string;
};

export type EnglishPhotoOverride = {
  alt: string;
  note?: string;
  license?: string;
  sourceLabel?: string;
};

export type EnglishPlaceContent = {
  name: string;
  shortName: string;
  district: string;
  tags: string[];
  summary: string;
  coordinateNote: string;
  story: EnglishPlaceStory;
  folkStory?: EnglishPlaceFolkStory;
  visualReference?: { label: string };
  photos?: Record<string, EnglishPhotoOverride>;
};

export type EnglishSongStoryVariant = {
  heading: string;
  body: string;
  certainty: string;
};

export type EnglishSongContent = {
  title: string;
  alternateTitle?: string;
  repertory: string;
  performer?: string;
  recording?: string;
  compositionCredit?: string;
  storyHeading: string;
  story: string;
  storyVariants: EnglishSongStoryVariant[];
  placeLinkEvidence?: Record<string, string>;
};

export const placeContentEn: Record<string, EnglishPlaceContent> = {
  'mardin-kapi': {
    name: 'Mardin Kapı (Mardin Gate)',
    shortName: 'Mardin Gate',
    district: 'Sur · Suriçi',
    tags: ['city gate', 'folk-song memory', 'Suriçi'],
    summary: 'A southern gate of Diyarbakır’s walls, remembered in a folk song known in both Turkish and Syriac variants.',
    coordinateNote: 'The map marker shows the location of Mardin Gate.',
    story: {
      heading: 'One gate, many voices',
      body: 'Mardin Gate is one of the wall gates linking historic Suriçi to roads to the south. Beyond their role in entry and exit, the gates provided access to markets, gardens and routes outside the city. Abdullah Uğur’s music-geography study points to the mill near Mardin Gate, the vineyards around Urfa Gate and gardens around Yeni Gate when discussing Mardin Kapı Şen Olur and historical land use in the old city. The gate and adjacent bastion and wall sections form part of the fortified system of Diyarbakır Fortress, a UNESCO World Heritage area.',
    },
    folkStory: {
      heading: 'The oral love story of Recep and Güle',
      body: 'According to a story presented in Repertükül from Vedat Güldoğan’s Diyarbakır Kültürü, Recep Serttaş is a young shoemaker and folk singer in Hançepek. He falls for Güle, the daughter of a customer, when she comes to the shop for her father’s shoes. Later, he takes the shoes he has made for Güle’s father to their house, and the account says their shared glance begins the love affair.\n\nRecep confides in his close friend Ferhan and is said to have composed “Mardin Kapı Şen Olur” in memory of this unrequited love. He is said to have introduced the song to Celal Güzelses through Hüsnü İpekçi and to have built the melody into his memory through repetitions at the music society. Unable to gain Güle’s affection, Recep goes to Istanbul; when he becomes ill, he returns to Diyarbakır and dies there. Vedat Güldoğan is said to have collected the story from Ferman and Hüsnü İpekçi in 2001.',
    },
    visualReference: {
      label: 'GoTürkiye · Diyarbakır places and image guide',
    },
    photos: {
      '/assets/mardin-kapi-2024-entry.jpg': { alt: 'Stone-vaulted entrance and wooden door of Mardin Gate, 2024', note: 'The photograph is identified in the Commons record as Mardin Gate. The Commons 1280-pixel web version is used.' },
      '/assets/mardin-kapi-2005.jpg': { alt: 'Arched passage and wall outside Mardin Gate, 2005', note: 'The photographer identifies the scene as the outside wall at Mardin Gate.' },
      '/assets/mardin-kapi-2024-door.jpg': { alt: 'Surface of the historic wooden gate at the Mardin Gate passage, 2024', note: 'This is a detail of the gate at Mardin Gate, not a general facade photograph.' },
      'https://commons.wikimedia.org/wiki/Special:FilePath/Diyarbak%C4%B1r_At_Mardin_Kap%C4%B1_in_2024_7118.jpg?width=1280': { alt: 'View outward through Mardin Gate, 2024', note: 'The Commons description identifies it as one of the photographs taken from inside or when entering the gate passage.' },
      'https://commons.wikimedia.org/wiki/Special:FilePath/Diyarbak%C4%B1r_Outside_walls_South_side_at_Mardin_Kap%C4%B1_in_2025_8669.jpg?width=1280': { alt: 'Gateway and eastern bastion on the southern wall line at Mardin Gate, 2025', note: 'The Commons record locates the image in the southern outer walls of Mardin Gate.' },
    },
  },
  'ben-u-sen': {
    name: 'Ben û Sen (Me and You) · Ulu Beden Bastion',
    shortName: 'Ben û Sen',
    district: 'Sur · southwest walls',
    tags: ['Artuqid', 'Ulu Beden', 'Evli Beden', 'city walls'],
    summary: 'An important Artuqid bastion in Diyarbakır’s southwestern walls, associated with a 1208–1209 inscription and its stone ornament.',
    coordinateNote: 'The marker locates Ulu Beden/Evli Beden Bastion. The excursion area mentioned in the Benüsen folk song is larger; the bastion is not the exact point of the event or route.',
    story: {
      heading: 'An Artuqid bastion dated by inscription',
      body: 'Ulu Beden Bastion rises on the southwestern line of the walls. Research based on the inscription says construction began under Nureddin Muhammad, continued under II. Sökmen, and was completed under Malik Salih Mahmud, with the inscription dated 1208–1209. Diyarbakır City Portal states that the inscription contains the names Malik Salih and architect Caferoğlu İbrahim.\n\nThe bastion’s facade belt includes a double-headed eagle and winged lion, as well as an inscription band and stone ornament. Ulu Beden is also known as Evli Beden and, in some sources, Ben û Sen. The folk song “Ben û Sen’e Gideyim” brings the excursion area and the wish to go there into words; the bastion itself is not the same point as the wider Benüsen excursion area.',
    },
    folkStory: {
      heading: 'The Ben û Sen legend of master and apprentice',
      body: 'In the variant recorded by Diyarbakır City Portal, a master and apprentice build the Yedi Kardeş and Ulu Beden bastions and compete over which is finer. Before the people, the master praises the apprentice’s work and then leaps from the walls; the apprentice follows and dies. The scene in which they ask “Me or you?” and praise one another is linked to explaining the place name Ben û Sen, meaning “Me and You.” Details vary in different accounts.',
    },
    visualReference: { label: 'GoTürkiye · Diyarbakır places and image guide' },
    photos: {
      '/assets/ben-u-sen.jpg': { alt: 'Ulu Beden (Evli Beden/Ben û Sen) Bastion on Diyarbakır’s walls', note: 'The photograph directly shows the bastion.' },
      '/assets/ben-u-sen-02.jpg': { alt: 'Panoramic view of Ben û Sen (Ulu Beden) Bastion with the walls', note: 'A wide view combining the bastion and the wall line.' },
      '/assets/ben-u-sen-03.jpg': { alt: 'Close view of the stone masonry of Ulu Beden Bastion', note: 'A close architectural view of the bastion.' },
      'https://commons.wikimedia.org/wiki/Special:FilePath/Diyarbak%C4%B1r_Evli_Beden_Burcu_in_2024_7235.jpg?width=1280': { alt: 'Restored bastion and outer wall landscape around Ulu Beden Bastion, 2024', note: 'The Commons description concerns the landscape arrangement outside the walls; this is not a close monument photograph.' },
    },
  },
  'yeni-kapi': {
    name: 'Yeni Kapı (Water Gate) and the Eastern Walls',
    shortName: 'Yeni Gate · Yeni Kapı',
    district: 'Sur · eastern walls',
    tags: ['city gate', 'eastern walls', 'urban passage'],
    summary: 'The historic gate toward the Tigris and the eastern walls; its name appears in “Yeni Kapıda Atlılar.”',
    coordinateNote: 'The map marker shows the location of Yeni Gate.',
    story: {
      heading: 'A passage opening toward the Tigris',
      body: 'Yeni Gate is the eastern gate of Diyarbakır’s walls, facing the Tigris. It is also known as Dicle Gate and Water Gate. Diyarbakır City and Promotion Portal describes it as a single entrance with a shallow arch and dates the building to 1240–1241, noting that an inscription at the Ulu Mosque calls it “Water Gate.” Together with the eastern walls, it is the historic threshold linking the city to the river and Hevsel.\n\nThe repertory title “Yeni Kapıda Atlılar” explicitly includes the name Yeni Gate, so the gate appears in the song list. The 2005 gallery photographs show the eastern wall line; they do not identify a specific gate opening and are therefore not presented as direct photographs of the gate itself.',
    },
    folkStory: {
      heading: 'The tale of Necla and Harun',
      kind: 'FOLK NARRATIVE · ORAL MEMORY',
      body: 'In a folk account published by Repertükül from Vedat Güldoğan’s Diyarbakır Kültürü collection, Nevaf Bey’s daughter Necla falls in love with Harun, a worker in her father’s garden along the Tigris. When Nevaf Bey learns of the relationship, he dismisses Harun. Necla is later told that her father intends to marry her to someone else.\n\nAccording to the account, Necla sends Harun a cooked chicken filled with gold coins, hoping it will help him arrange an escape. The messenger discovers the gold rather than Harun and takes the chicken away; Harun does not understand the attempt as a signal to take Necla. The story ends with Necla’s engagement and sorrow. It is presented as an oral collection, not as a biographical or historical event independently verified by archival records.',
    },
    visualReference: { label: 'Wikimedia Commons · Yeni Gate eastern wall photo series (gate opening not confirmed)' },
    photos: {
      'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Diyarbak%C4%B1r_Outside_walls_East_side_2637_in_2005.jpg/1280px-Diyarbak%C4%B1r_Outside_walls_East_side_2637_in_2005.jpg': { alt: 'Eastern wall line near Yeni Gate; the source does not distinguish the gate opening', note: 'The source places this image in a series of eastern walls photographs, but does not verify it as the gate opening.' },
      'https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Diyarbak%C4%B1r_Outside_walls_East_side_2638_in_2005.jpg/1280px-Diyarbak%C4%B1r_Outside_walls_East_side_2638_in_2005.jpg': { alt: 'Second view of the eastern outer walls near Yeni Gate, 2005', note: 'This belongs to a wall-line series and is not identified as the gate opening.' },
    },
  },
  'surici-sokaklari': {
    name: 'Suriçi Streets · Hançepek',
    shortName: 'Suriçi Streets',
    district: 'Sur · historic center',
    tags: ['historic urban fabric', 'Suriçi', 'Hançepek'],
    summary: 'The historic neighborhoods and street fabric within the walls, evoked in “Diyarbekir Küçeleri.”',
    coordinateNote: 'Suriçi is not a single point; the marker gives a representative central focus. The photographs show examples of different streets.',
    story: {
      heading: 'The urban fabric within the walls',
      body: 'Suriçi is the old urban area enclosed by Diyarbakır’s walls. Streets, neighborhoods, courtyard houses, religious buildings and markets open into one dense fabric; Hançepek is among the neighborhoods associated with this historic center. UNESCO’s Diyarbakır Fortress and Hevsel Gardens cultural landscape recognizes the relationship between the settlement within the walls and the Tigris valley. “Diyarbekir Küçeleri” carries the city streets into folk-song memory. The marker represents a central point for Suriçi, while the photographs show different street views.',
    },
    folkStory: {
      heading: 'The Haramsu leap tradition',
      body: 'Diyarbakır Tarım Dergisi, published by the Ministry of Agriculture and Forestry, records a tradition around Haramsu in the area between Mardin Gate and Urfa Gate: women and girls are said to leap across the canal and make wishes, especially on Wednesdays. The journal also records a local melody associated with this tradition.',
    },
    photos: {
      '/assets/surici-sokak-01.jpg': { alt: 'Stone-paved narrow street in Suriçi, 2007', note: 'The scene is not identified as a specific Hançepek street.' },
      '/assets/surici-sokak-02.jpg': { alt: 'Stone-paved narrow street and old urban fabric in Suriçi, 2005', note: 'A 2005 street view in Suriçi.' },
      '/assets/surici-sokak-03.jpg': { alt: 'Stone-paved street in Suriçi at evening, 2025', note: 'A general view, not a specific historical event location.' },
      'https://commons.wikimedia.org/wiki/Special:FilePath/Diyarbak%C4%B1r_Street_scene_in_Sur_in_2025_1535.jpg?width=1280': { alt: 'Stone-paved street and warm evening lights in Suriçi, 2025', note: 'The Commons record gives 17 October 2025 and a Suriçi location.' },
      'https://commons.wikimedia.org/wiki/Special:FilePath/Diyarbak%C4%B1r_Street_scene_in_Sur_in_2025_1503.jpg?width=1280': { alt: 'Stone-paved street and cats in Suriçi at evening, 2025', note: 'A general Suriçi view; it is not claimed to be specific to Hançepek.' },
    },
  },
  'hevsel': {
    name: 'Hevsel Gardens · Hevsel Bahçeleri',
    shortName: 'Hevsel Gardens',
    district: 'Sur · Tigris Valley',
    tags: ['cultural landscape', 'agriculture', 'Tigris'],
    summary: 'Historic gardens between the walls and the Tigris, shaped together with city life and river ecology.',
    coordinateNote: 'An approximate central marker for a broad cultural landscape; it is not a garden boundary or specific event location.',
    story: {
      heading: 'The green link between city and river',
      body: 'Hevsel Gardens form a broad production and irrigation landscape stretching from below the walls to the Tigris. UNESCO interprets the location and long history of the city together with its proximity to the river and considers Hevsel a key component of the area between the walls and the river. The gardens have long connected city life to food, water access and agricultural work, while shaping natural habitats along the riverbank.\n\nHevsel is not a structure founded in a single moment, but a changing cultural landscape of gardens, water channels and farming. UNESCO’s World Heritage record reads the walls and gardens together with the Tigris valley. “Oğul Bugün Duman Almış Hevseli” directly carries the name of the gardens into its words.',
    },
    folkStory: {
      heading: 'The Nergizleme story of Hevsel',
      body: 'In an account published in Diyarbakır Tarım Dergisi, gardener Nergis and her life become associated over time with the daffodil flower. The account also recalls agricultural work and seasonal food culture in the gardens and links the origin of the dish called Nergizleme to Nergis’s story.\n\nThe folk-song story is distinct: in “Oğul Bugün Duman Almış Hevseli,” the name Hevsel combines a misty garden view with separation.',
    },
    visualReference: { label: 'GoTürkiye · Diyarbakır places and image guide' },
    photos: {
      '/assets/hevsel-02.jpg': { alt: 'Wide view of Hevsel Gardens irrigated by the Tigris' },
      'https://commons.wikimedia.org/wiki/Special:FilePath/Bax%C3%A7ey%C3%AAn_Hewsel%C3%AA_Amed_2010.JPG?width=1280': { alt: 'Wide 2010 landscape view of Hevsel Gardens', note: 'The Commons description gives “Baxçeyên Hewselê, Amed, 2010.”' },
      '/assets/on-gozlu-dehderi.jpg': { alt: 'Telephoto view of Hevsel Gardens and Ten-Arched Bridge in the Tigris Valley, 2011', note: 'The Commons description is in Kurdish and identifies both the gardens and bridge.' },
      '/assets/hevsel-bahceleri.jpg': { alt: 'Hevsel Gardens and the cultural landscape of the Tigris valley' },
      'https://commons.wikimedia.org/wiki/Special:FilePath/Hevsel_Gardens,_Diyarbak%C4%B1r_(2).jpg?width=1280': { alt: 'Another elevated view of Hevsel Gardens toward the Tigris valley, 2022', note: 'The Commons page gives 22 July 2022 and a CC BY 3.0 PL license.' },
      'https://whc.unesco.org/document/136336': { alt: 'UNESCO image combining Hevsel Gardens and Kırklar Hill, 2013', note: 'The same photograph also appears in the Kırklar Dağı entry.' },
      'https://whc.unesco.org/document/136319': { alt: 'Panoramic view of Diyarbakır Fortress and Hevsel Gardens, 2013', note: 'UNESCO lists the panoramic file as 6144 × 1768 and dated 16 May 2013.' },
    },
  },
  'on-gozlu': {
    name: 'On Gözlü Köprü (Ten-Arched Bridge)',
    shortName: 'Ten-Arched Bridge',
    district: 'Sur · Tigris River',
    tags: ['bridge', 'Tigris', 'stone architecture'],
    summary: 'A historic stone crossing over the Tigris, linking the river, walls and Hevsel landscape.',
    coordinateNote: 'The marker shows the approximate midpoint of the bridge. OpenStreetMap bridge geometry and TürkAta record give the same approximate coordinate.',
    story: {
      heading: 'Ten arches over the Tigris',
      body: 'Ten-Arched Bridge crosses the Tigris and links Suriçi with roads and settlements on the southern bank. UNESCO’s nomination file dates the bridge to 1064–1065 from its inscription and associates construction with Marwanid ruler Nizâmüddevle Nasr and architect Ubeyd. Diyarbakır City Portal likewise dates it to the mid-11th century. The low silhouette of the ten-arched stone structure adapts to river level and riverbed form.\n\nThe bridge cannot be considered separately from the walls and Hevsel: UNESCO defines these elements together with the Tigris valley as the same cultural heritage landscape. The present surroundings have also changed over time. The Suzan Suzi narrative connects the bridge with a tragic ending at the river.',
    },
    folkStory: {
      heading: 'The Tigris shore in the Suzan Suzi story',
      body: 'In a widespread branch of the Suzan Suzi legend, a wealthy Syriac family unable to have children makes a vow at Kırklar Ziyareti; they name their daughter Suzi and take her to the shrine each birthday. When Suzi grows up, she falls in love with Adil, a son of Muslim neighbors. According to the story, they flee together and meet a tragic end on the Tigris. In some retellings, Suzi drowns near Ten-Arched Bridge. A 1947 account in a university thesis also describes a group traveling from Gazi Pavilion toward Kırklar Mountain; on their return, they are said to have fallen into the swollen Tigris as the vehicle went from the bridge.',
    },
    visualReference: { label: 'GoTürkiye · Diyarbakır places and image guide' },
    photos: {
      '/assets/on-gozlu-dehderi.jpg': { alt: 'Wide view showing all arches of Ten-Arched Bridge over the Tigris', note: 'The Commons file identifies both the bridge and Hevsel Gardens.' },
      '/assets/on-gozlu-hha-2021.jpg': { alt: 'Wide 2021 view of the ten arches and green Tigris landscape', note: 'The Commons record verifies the bridge and photographer.' },
      '/assets/on-gozlu-2025-se.jpg': { alt: 'Southeast view of Ten-Arched Bridge over the Tigris, 2025', note: 'Commons gives 24 October 2025.' },
      'https://upload.wikimedia.org/wikipedia/commons/b/bd/OnGozluKopruAksam.jpg': { alt: 'Ten-Arched Bridge over the Tigris at evening', note: 'Commons lists Vincent Vega and 25 June 2021.' },
      'https://commons.wikimedia.org/wiki/Special:FilePath/Diyarbak%C4%B1r_Ten-Arched_Bridge_View_from_east_in_2025_9136.jpg?width=1280': { alt: 'Daytime view from the eastern bank in 2025, with visitors on the bridge', note: 'A separate east-bank view, dated 24 October 2025.' },
      'https://commons.wikimedia.org/wiki/Special:FilePath/Dicle_Bridge%2C_2016.jpg?width=1280': { alt: 'Ten-Arched Bridge over the Tigris in daytime, 2016', note: 'The Commons description identifies the Diyarbakır bridge.' },
      'https://commons.wikimedia.org/wiki/Special:FilePath/Dicle_Bridge.jpg?width=1280': { alt: 'Side view of Ten-Arched Bridge across the Tigris, 2016', note: 'A separate photograph dated 19 July 2016.' },
    },
  },
  'dicle': {
    name: 'Dicle Nehri (Tigris River)',
    shortName: 'Tigris River',
    district: 'Sur · Hevsel Valley',
    tags: ['river', 'Tigris Valley', 'Hevsel', 'folk-song memory'],
    summary: 'The river flowing beside Diyarbakır, shaping the city and Hevsel landscape.',
    coordinateNote: 'Approximate atlas focus on an access area near Ten-Arched Bridge. The river is a linear/area feature, so the pin is not a precise riverbank entrance.',
    story: {
      heading: 'The relationship among city, valley and river',
      body: 'The Tigris flows along the deep valley on Diyarbakır’s eastern side. The walls, Hevsel Gardens and Ten-Arched Bridge are read together with this river landscape. UNESCO likewise describes these areas not as isolated monuments but as a single cultural landscape. “Diyarbekir Şad Akar” links to a Tigris image in its repertory explanation; this indicates the river, not a precise meeting shore or bridge.',
    },
    folkStory: {
      heading: 'The Tigris in the Suzan Suzi story',
      body: 'Some branches of the Suzan Suzi story place Suzi’s drowning in the Tigris near Ten-Arched Bridge. The 1947 accident account also describes a group returning from Kırklar whose vehicle falls into the swollen river as it crosses the bridge. The Tigris is the shared geographic axis of both narrative branches.',
    },
    photos: {
      '/assets/dicle-02-commons.jpg': { alt: 'Wide view of the Tigris valley near Diyarbakır' },
      '/assets/dicle-01-commons.jpg': { alt: 'Tigris River, valley and historic bridge' },
      '/assets/dicle-03-commons.jpg': { alt: 'Tigris River near Diyarbakır at sunset' },
      'https://commons.wikimedia.org/wiki/Special:FilePath/Dicle_K%C3%B6pr%C3%BCs%C3%BC%27nden_Dicle_Nehri%27ne_bak%C4%B1%C5%9F.png?width=1280': { alt: 'Panorama of the Tigris viewed from Dicle Bridge, 2024', note: 'Commons describes the image as a view toward the Tigris from Dicle Bridge and gives 10 August 2024.' },
    },
  },
  'gazi-kosku': {
    name: 'Gazi Köşkü (Gazi Pavilion) · Samanoğlu',
    shortName: 'Gazi Pavilion · Gazi Köşkü',
    district: 'Yenişehir · Tigris slope',
    tags: ['Samanoğlu Pavilion', '15th century', 'city memory'],
    summary: 'Historic pavilion, also called Samanoğlu, remembered along the Tigris slope.',
    coordinateNote: 'Approximate marker for the pavilion. There is no firm evidence that the people in the song’s story were present here.',
    story: {
      heading: 'From Samanoğlu to Gazi Pavilion',
      body: 'Gazi Pavilion, formally Samanoğlu Pavilion, is a 15th-century Aq Qoyunlu structure on the Tigris slope. Diyarbakır Metropolitan Municipality says the pavilion served as headquarters during the First World War, was purchased by the municipality and presented to Atatürk in 1935. Its alternating dark basalt and pale stone bands form a distinctive facade. The pavilion and courtyard are embedded in the historic Tigris–Hevsel landscape. In one Suzan Suzi story variant, the area around Gazi Pavilion is the departure point for a trip toward Kırklar.',
    },
    folkStory: {
      heading: '1947 accident · Abdülsettar Hayati Avşar’s account',
      body: 'A university thesis records Şeyhmus Diken’s account from eyewitness Abdülsettar Hayati Avşar. Avşar says Nakif, other friends and the wife and sister-in-law of a captain—seven people in all—travel toward Samanoğlu Pavilion. After meeting Pamuk Pavilion owner Nihat Bey, the group drives toward Kırklar Mountain. The Tigris has risen; the vehicle falls from Ten-Arched Bridge and all seven die. Avşar is presented as an eyewitness in Diken’s work.',
    },
    photos: {
      '/assets/gazi-kosku-dis.jpg': { alt: 'Main facade of Gazi Pavilion with dark and light stone courses' },
      '/assets/gazi-kosku.jpg': { alt: 'Garden and stone wall around Gazi Pavilion' },
      '/assets/gazi-kosku-ic.jpg': { alt: 'Interior of Gazi Pavilion displaying a traditional seating arrangement' },
      'https://commons.wikimedia.org/wiki/Special:FilePath/GaziKoskuAtaturkHeykeli.jpg?width=960': { alt: 'Atatürk monument in the garden of Gazi Pavilion, 2021', note: 'This photograph shows a separate garden feature rather than the main building.' },
    },
  },
  'kirklar': {
    name: 'Kırklar Dağı (Kırklar Mountain)',
    shortName: 'Kırklar Mountain',
    district: 'Sur · Tigris Valley',
    tags: ['Tigris Valley', 'pilgrimage site', 'song name'],
    summary: 'Natural and pilgrimage memory in the Tigris valley; its name appears directly in the Suzan Suzi song.',
    coordinateNote: 'The marker is for the Kırklar Mountain Picnic Area named by the portal. It does not indicate the mountain summit or the event location in the legend.',
    story: {
      heading: 'A natural and cultural landscape beside the Tigris',
      body: 'Kırklar Mountain is a rise south of Diyarbakır overlooking the Tigris and Hevsel landscape. Its importance comes from the Kırklar Ziyareti belief tradition, its position in the Tigris valley, and the folk song that directly carries its name. The map marker represents a central point for the mountain and surrounding pilgrimage area.',
    },
    folkStory: {
      heading: 'Folk legends · The Forty Saints and Suzan Suzi',
      kind: 'FOLK LEGEND · NOT A VERIFIED HISTORICAL EVENT',
      body: 'Recep Aksu’s 2017 doctoral thesis records a widespread belief about Kırklar Mountain: forty saints are said to have entered a cave in the mountain and not returned; on Thursday evenings, they supposedly approach the cave as white doves and worship through the night. The thesis also reports that visitors drank from water in the cave, made wishes and vows. This is a recorded folk belief, not evidence that the saints or events are historical.\n\nIn the Suzan Suzi legend, a wealthy childless Syriac family makes a vow; they name a daughter Suzi and take her to the shrine on each birthday. As Suzi grows, she falls in love with Adil, the son of Muslim neighbors. During a visit, they flee while the servants attend to sacrifices. In the tragic ending, Suzi drowns in the Tigris near Ten-Arched Bridge and Adil loses his mind. This is a folk legend, not a verified historical event.',
    },
    photos: {
      'https://whc.unesco.org/document/136336': { alt: 'Kırklar Hill above Hevsel Gardens, UNESCO image dated 16 September 2013', note: 'UNESCO gives the copyright holder as Diyarbakır Metropolitan Municipality · Area Management Unit.' },
    },
  },
  'karacadag': {
    name: 'Karacadağ',
    shortName: 'Karacadağ',
    district: 'southwestern Diyarbakır · volcanic area',
    tags: ['extinct volcano', 'basalt plateau', 'music geography'],
    summary: 'A broad volcanic landscape between Diyarbakır basin and the Şanlıurfa plateau.',
    coordinateNote: 'The marker represents the approximate center of the Karacadağ volcanic area.',
    story: {
      heading: 'A basalt plateau shaping the landscape',
      body: 'Karacadağ is an ancient volcanic mass extending from southwestern Diyarbakır toward Şanlıurfa. Siverek Municipality describes extensive lava flows across an area of roughly 120–130 kilometres, forming a natural threshold between Diyarbakır Basin and the Şanlıurfa Plateau. Basalt rock defines the landscape; the thinner soils toward Diyarbakır are more suitable for agriculture, and springs from the mountain feed nearby streams. Karacadağ is therefore considered a broad natural and cultural region rather than a single historic structure. The pin is an approximate center, not a precise summit or route start.',
    },
    folkStory: {
      heading: 'The dragon and mourning legend explaining the mountain name',
      body: 'The Şanlıurfa Metropolitan Municipality book Urfa Efsaneleri recounts a poor carpenter who asks to marry the Diyarbakır bey’s daughter. The bey sets him the task of killing the dragon on the mountain and bringing back his father’s sword. The young man goes to the mountain and, according to legend, dies in the dragon’s fire. When his mother hears the news, the mountain is said to darken with grief and take the name Karacadağ. The book says it transmits the story from an earlier printed collection.',
    },
    photos: {
      '/assets/karacadag-zanga.jpg': { alt: 'Natural view of the Zanga rock formation on Karacadağ', note: 'Listed in the Karacadağ category on Wikimedia Commons.' },
      '/assets/karacadag-nature-wall.jpg': { alt: 'Volcanic stony landscape on Karacadağ', note: 'Commons description identifies it as Karaca Dağ, Diyarbakır.' },
    },
  },
};

export const songContentEn: Record<string, EnglishSongContent> = {
  'mardin-kapi': {
    title: 'Mardin Kapı Şen Olur (May Mardin Gate Be Joyful)',
    repertory: 'TRT repertory · no. 2200 · Diyarbakır · source person: Celal Güzelses',
    performer: 'Arzu Kuş',
    recording: 'TRT Radio · Ankara Radio Artists Turkish Folk Music Concert · 2015',
    compositionCredit: 'The sources provide differing information about music and lyrics; a definitive composer or lyricist could not be verified.',
    storyHeading: 'Variants, languages and oral narrative',
    story: 'A musicological study published at Istanbul Technical University examines a Turkish variant together with a Syriac performance, “Tarço d-Marde Şaynoyo.” The study translates that variant name as “stones of the mountain gate” and compares it with gate names in the Turkish lyrics.\n\nRepertükül records an oral story about Recep Serttaş and Güle; it has not been independently established by historical records. Since source catalogues do not fully agree on authorship of the music or words, this page makes no specific composer claim.',
    storyVariants: [],
    placeLinkEvidence: {
      'mardin-kapi': 'The TRT repertory title explicitly names Mardin Kapı.',
    },
  },
  'uc-kardestik-geyik-avina': {
    title: 'Üç Kardeştik Gettik Geyik Avına (Three Brothers, We Went Hunting Deer)',
    alternateTitle: 'Geyik Avı (Deer Hunt)',
    repertory: 'TRT Turkish folk music repertory · no. 2194 · Diyarbakır · source person: Celal Güzelses',
    performer: 'Celal Güzelses · Zülküf Altan',
    recording: 'Diyarbakır Governorship · TRT Archive recording',
    storyHeading: 'A hunt and brotherly grief reaching Karacadağ',
    story: 'According to an oral account attributed to Vedat Güldoğan in Repertükül, a hunting party from Diyarbakır goes to Karacadağ for the weekend. As they pursue a herd of deer, a shot from Halil’s rifle fatally wounds his older brother Ramazan. Ramazan’s body is brought to Diyarbakır; months later, the family asks Halil to marry Ramazan’s widowed wife. Halil refuses, maintains the bond of brotherhood with his sister-in-law, and eventually leaves the city. The collection links brotherly grief and mourning by those left behind to the song’s narrative. The source is identified as an oral version collected from Seniha Güran.',
    storyVariants: [
      { heading: 'Academic content analysis', body: 'The content-analysis study interprets the hunt and injury images as figurative expressions of love and emotional impact. This reading differs from the brotherly-grief narrative in Repertükül.', certainty: 'Çimen Kaçmaz’s content analysis of the song.' },
    ],
    placeLinkEvidence: {
      karacadag: 'The Karacadağ connection appears only in the oral story published by Repertükül; neither the title nor lyrics identify a specific mountain.',
    },
  },
  'yeni-kapi': {
    title: 'Yeni Kapıda Atlılar (Horsemen at the New Gate)',
    repertory: 'TRT repertory · no. 3022 · Diyarbakır',
    performer: 'Oğuz Aksaç (Ahenk Müzik recording); Şeyhmus Esenkuş in the embedded TRT Radio alternative',
    recording: 'TRT Radio · Şeyhmus Esenkuş (official alternative performance)',
    storyHeading: 'The name Yeni Gate and the song narrative',
    story: 'The TRT repertory records this work from Diyarbakır and its title explicitly names Yeni Gate. Repertükül also publishes a folk-song story from Vedat Güldoğan’s Diyarbakır Kültürü collection, recounting Necla and Harun, their love, separation and attempted escape. This is a sourced oral collection rather than a historical event independently verified by archival records.',
    storyVariants: [
      { heading: 'Words and place name in the song', body: 'The repertory source identifies the song as a Diyarbakır version. Yeni Gate appears in the words and title; the identity of the horsemen and a real route are not specified.', certainty: 'Repertory catalogue and oral narrative are different kinds of evidence.' },
    ],
    placeLinkEvidence: {
      'yeni-kapi': 'Yeni Kapı appears in the title and lyrics; this does not verify named horsemen or a documented route.',
    },
  },
  'benusene-gideyim': {
    title: 'Benüsen’e Gideyim (I Want to Go to Benüsen)',
    alternateTitle: 'Benüsen’e Gideyim Yârimi Ben Göreyim (I Want to Go to Benüsen to See My Beloved)',
    repertory: 'TRT repertory · no. 327 · Diyarbakır · source person: Cemil Değer',
    performer: 'TRT Archive · choir',
    recording: 'Diyarbakır Governorship · TRT Archive recording',
    storyHeading: 'Longing for gardens beside the Tigris',
    story: 'A thesis describes Benüsen as a green excursion area toward the Tigris, outside Yedikardeşler and Evli Beden bastions. The narrator wants to go to Benüsen to see his beloved, turning the garden and excursion place into the stage of longing. Repertory and thesis materials preserve this narrative around the name Benüsen. The map place is Ulu Beden Bastion, also called Benû Sen; the whole former excursion area cannot be represented by a single marker.',
    storyVariants: [
      { heading: 'Reading of the song in the thesis', body: 'The name Benüsen is mentioned together with the wish to see the beloved. Çimen Kaçmaz situates the place outside the wall bastions, in the excursion area along the Tigris.', certainty: 'Content analysis; not a claim about real people’s life stories.' },
      { heading: 'Repertory and performance', body: 'Repertükül lists the work as no. 327 with Cemil Değer as source person. Bedri Ayseli’s artist catalogue includes a performance under the same title.', certainty: 'Repertory catalogue and publication record.' },
    ],
    placeLinkEvidence: {
      'ben-u-sen': 'Benüsen appears directly in the title and lyrics. The map pin marks Ulu Beden Bastion by the same name, not the broader historic excursion area.',
    },
  },
  'suzan-suzi': {
    title: 'Kırklar Dağı’nın Düzü (The Plain of Kırklar Mountain)',
    alternateTitle: 'Suzan Suzi',
    repertory: 'TRT repertory · Diyarbakır region · Repertükül no. 2374',
    performer: 'Nurettin Rençber',
    recording: 'Official artist channel · 2021',
    storyHeading: 'Two separate narratives around the same song',
    story: '“Kırklar Dağı’nın Düzü” is also known as Suzan Suzi and is remembered through more than one oral narrative tradition. The widespread legend tells of the love of Suzi and Adil and a tragic end on the Tigris. An Istanbul University thesis also records an account dated 1947, attributed by Şeyhmus Diken to eyewitness Abdülsettar Hayati Avşar. The two variants below show different stories transmitted alongside the song.',
    storyVariants: [
      { heading: 'Folk legend · Suzi and Adil', body: 'In the variant transmitted by Çimen Kaçmaz from Hayreddin Kızıl, a wealthy childless Syriac family vows at Kırklar Ziyareti; their daughter Suzi is taken to the shrine on every birthday. Suzi falls in love with Adil, the son of Muslim neighbors. On a visit, they flee together; in the tragic ending of the legend, Suzi drowns near Ten-Arched Bridge and Adil loses his mind. This is told as legend, not as an event record.', certainty: 'Oral legend transmitted by Hayreddin Kızıl to Çimen Kaçmaz, p. 109; not a historical document.' },
      { heading: '1947 accident · oral history from Avşar', body: 'The Istanbul University thesis records an account taken by Şeyhmus Diken from Abdülsettar Hayati Avşar, who witnessed the event. Nakif, his friends and the wife and sister-in-law of a captain—seven people—first go toward Gazi (Samanoğlu) Pavilion and then to Kırklar Mountain. On the return journey the Tigris has risen. In Avşar’s account, the vehicle falls from Ten-Arched Bridge and all seven people drown. This oral-history transmission is distinct from the folk legend of Suzi and Adil.', certainty: 'Oral historical account transmitted by Abdülsettar Hayati Avşar to Şeyhmus Diken.' },
    ],
    placeLinkEvidence: {
      kirklar: 'The song title explicitly names Kırklar Mountain.',
      'on-gozlu': 'A death near Ten-Arched Bridge appears only in one branch of the Suzan Suzi legend; no independent event record confirms it.',
    },
  },
  'ogul-bugun-duman-almis-hevseli': {
    title: 'Oğul Bugün Duman Almış Hevseli (Son, Today Mist Has Covered Hevsel)',
    alternateTitle: 'Ay Dıl Ay Dıl',
    repertory: 'Diyarbakır region · source performance: Ayşe Şan (thesis record) · repertory number not additionally verified here',
    performer: 'Kubilay Dökmetaş · TRT Archive variant',
    recording: 'Diyarbakır Governorship · TRT Archive publication “Ay Dıl Ay Dıl Dilim Yâr”',
    storyHeading: 'Separation described through mist over Hevsel',
    story: 'In Çimen Kaçmaz’s content analysis, the narrator sees Hevsel covered in mist and smoke after separation from the beloved. The appearance of the gardens becomes an image of personal sorrow. In this narrative, Hevsel links feelings of separation with the Tigris valley landscape. The source performance examined in the thesis is attributed to Ayşe Şan. In a TRT Archive recording published by Diyarbakır Governorship, Kubilay Dökmetaş performs the same melody under the title “Ay Dıl Ay Dıl Dilim Yâr.”',
    storyVariants: [
      { heading: 'Recording examined in the thesis', body: 'Çimen Kaçmaz examines the work under “Oğul Bugün Duman Almış Hevseli,” using Ayşe Şan’s source performance. Hevsel appears explicitly in the song.', certainty: 'Content analysis; not a historical event record.' },
      { heading: 'TRT Archive performance', body: 'In the TRT Archive recording published by Diyarbakır Governorship, Kubilay Dökmetaş performs “Ay Dıl Ay Dıl Dilim Yâr.” This performance differs from the Ayşe Şan recording examined in the thesis.', certainty: 'Source performance and archive release are separate records.' },
    ],
    placeLinkEvidence: {
      hevsel: 'Hevsel appears directly in the title and in the thesis analysis; the map pin represents a broad garden landscape.',
    },
  },
  'diyarbekir-sad-akar': {
    title: 'Diyarbekir Şad Akar (The Joyful River Flows Through Diyarbakır)',
    alternateTitle: 'Hele Yâr Zalim Yâr',
    repertory: 'TRT repertory · no. 559 · Diyarbakır · source person: Cemil Cankat',
    performer: 'Diyarbakır Choir',
    recording: 'Diyarbakır Governorship · TRT Archive choir recording',
    storyHeading: 'A flowing river and a beloved far away',
    story: 'In a Dicle University content analysis, the work is read as a Diyarbakır narrator’s scene of love and longing. The narrator first praises the beauties of Diyarbakır, then describes the wish to see the beloved far away and wonders how she sleeps at night. Repertükül explains “şad” with both “joyful” and “great river” meanings and associates the song with the Tigris. Thus the city, river and distant beloved join in one longing narrative.',
    storyVariants: [
      { heading: 'Two meanings of “şad”', body: 'The repertory note gives “joyful” and “great river” as meanings; the explanation specifically associates the song with the Tigris.', certainty: 'Language explanation in the source note; it does not prove a precise map location.' },
    ],
    placeLinkEvidence: {
      dicle: 'Dicle is not named directly in the title or lyrics; the link relies on a secondary repertory note connecting “şad akar” with the river.',
    },
  },
  'diyarbekir-kuceleri': {
    title: 'Diyarbekir Küçeleri (The Streets of Diyarbakır)',
    repertory: 'TRT repertory · no. 3732 · Diyarbakır · source person: Gıyas Coşkun',
    performer: 'TRT Diyarbakır Local Performance Ensemble',
    recording: 'TRT GAP · local ensemble recording',
    storyHeading: 'Remembering the streets with longing',
    story: 'The song places Diyarbakır’s streets within a story of longing and separation from a beloved person. Repertükül records it for the Diyarbakır region with Gıyas Coşkun as source person; TRT Diyarbakır Local Performance Ensemble performs the same repertory title. The word “streets” evokes a narrator searching the city for the beloved’s trace. The narrow streets of Suriçi form the urban stage for this longing song.',
    storyVariants: [
      { heading: 'The beloved sought through the streets', body: 'The city streets turn into an image of longing and of the narrator’s wish to find and reunite with the distant beloved.', certainty: 'Content analysis, pp. 54–56; thematic summary.' },
      { heading: 'TRT GAP performance', body: 'TRT Diyarbakır Local Performance Ensemble performs the work under “Diyarbekir Küçeleri.”', certainty: 'TRT Diyarbakır Local Performance Ensemble publication.' },
    ],
    placeLinkEvidence: {
      'surici-sokaklari': 'The title and lyrics refer to Diyarbakır’s streets, but no particular Suriçi street is named; this is a representative city-context link.',
    },
  },
  'haram-sudan-atladim': {
    title: 'Haram Sudan Atladım (I Leapt Across Haram Water)',
    alternateTitle: 'Haramsu’dan Atladım (I Leapt Across Haramsu)',
    repertory: 'TRT repertory · no. 2225 · Diyarbakır · source person: Cemil Değer · compiler: Recep Kaymak · notation: Mehmet Özbek',
    performer: 'Recep Kaymak',
    recording: 'Diyarbakır Governorship · TRT Archive recording',
    storyHeading: 'The Haramsu leap tradition and a song of separation',
    story: 'The narrator says he leapt across Haramsu to achieve his wish, then describes his beloved being taken from him and his anger at separation. The names Urfa Gate and Haramsu place the love story within Diyarbakır’s historic urban geography. Çimen Kaçmaz’s content analysis interprets the leap into water and wish theme together with social obstacles, unattained reunion and rebellion. TRT records the work as no. 2225, and Diyarbakır Governorship publishes Recep Kaymak’s TRT Archive performance.',
    storyVariants: [
      { heading: 'Haramsu tradition', body: 'A local-culture account in a Diyarbakır Tarım dergisi says that women and girls wishing for something leap across the Haramsu channels on Wednesdays. The same source records the channel flowing between Mardin Gate and Urfa Gate, leaving the walls near Yedikardeş Bastion and supplying part of Hevsel gardens.', certainty: 'Folklore and local-history account in the journal of the Diyarbakır Provincial Directorate of Agriculture and Forestry.' },
    ],
    placeLinkEvidence: {
      'mardin-kapi': 'The song names Urfa Gate and Haramsu. The Mardin Gate connection is an indirect inference from the canal network; the gate is not named in the lyrics.',
    },
  },
  'makaram-sari-baglar': {
    title: 'Makaram Sarı Bağlar (Makaram, Yellow Vineyards)',
    repertory: 'Diyarbakır region · source person: Selahattin Mazlumoğlu · repertory work examined in a thesis',
    performer: 'Hasan Yıldırım (Avrupa Müzik recording)',
    recording: 'Suitable for embedded official recording could not be confirmed; to be added if a licensed recording is found.',
    storyHeading: 'Love and complaint within the image of vineyards',
    story: 'An oral account in Repertükül, collected in 1999 by Hüsnü İpekçi and Suphi Martağan and transmitted by Vedat Güldoğan, connects the song’s theme of love and separation to the story of Aydın and Asya. Tailor Aydın falls for Asya, daughter of tax collector Hulusi Bey. Hoping to marry and improve his work, he goes to Istanbul to buy cloth. On returning, he learns Asya has been promised to another family. Asya says he is the person she loves but cannot oppose her father. They decide to flee, and Aydın asks his friend Salih for help and arranges the meeting around Sarıkız near Urfa Gate. Aydın and Asya set out on horseback and, according to the story, pass behind Gazi Pavilion toward Kurt Kayalıkları and take refuge in a village. When gendarmes find the village, Asya says she came willingly and asks for Aydın to surrender. He surrenders and Asya promises to wait for him.',
    storyVariants: [],
    placeLinkEvidence: {
      'gazi-kosku': 'Gazi Pavilion appears only along the route in the oral Aydın and Asya story recorded by Repertükül; the lyrics do not name this stop.',
    },
  },
};
