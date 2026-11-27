export interface Pillar {
  number: number;
  title: string;
  description: string;
  scriptureRef?: string;
}

export interface HBISchool {
  id: string;
  name: string;
  focus: string;
  duration: string;
  summary: string;
}

export interface MinistryExpression {
  number: number;
  id: string;
  title: string;
  category: 'training' | 'fellowships' | 'events' | 'outreach';
  tagline: string;
  paragraphs: string[];
  actionTab?: string;
  actionLabel?: string;
}

export interface ProgramItem {
  id: string;
  title: string;
  schedule: string;
  location: string;
  audience: string;
  description: string;
}

export interface AlbumTrack {
  trackNumber: number;
  title: string;
  duration: string;
  audioUrl: string;
  fileName: string;
}

export const MINISTRY_INFO = {
  name: 'Majalisan Ruhu Maitsarki Outreach Ministries Inc.',
  shortName: 'Majalisan Ruhu Maitsarki',
  alias: 'Holy Ghost Parliament Nigeria',
  shortCode: 'MRM',
  domain: 'mrm.com.ng',
  established: '31 December 2000',
  headquarters: 'Bauchi State, North-East Nigeria.',
  motto: 'Reconciliation and Transformation',
  mottoScripture: '2 Corinthians 5:18-19, Romans 12:1-2',
  tagline:
    'Raising a generation that knows the Person, carries the Presence and manifests the Power of the Holy Spirit.',
  description:
    'A Christian, interdenominational youth outreach and transformation movement established to raise a generation of believers who know the Person, carry the Presence and manifest the Power of the Holy Spirit.',
  welcomeNote: [
    'Welcome to the official website of MAJALISAN RUHU MAITSARKI OUTREACH MINISTRIES INC. (HOLY GHOST PARLIAMENT NIGERIA).',
    'We are delighted to have you here. Whether you are visiting to learn about our ministry, explore our teachings, participate in our programmes, partner with our mission or simply discover what God is doing among us, you are warmly welcome.',
    "For over two decades, our commitment has remained centred on Jesus Christ and the transforming work of the Holy Spirit. We believe that the Gospel is God's power to transform lives, restore people to His purpose and raise a generation that reflects the character of Christ.",
    'Our desire is to be a family of love, building believers through the Word of God, the fellowship of the Holy Spirit, prayer, discipleship, evangelism and practical service.',
    'As you explore this website, we invite you to learn about our mandate, vision, mission, ministry expressions and outreach activities. We also invite you to become part of this work through prayer, participation, service and partnership.',
    'May the grace of our Lord Jesus Christ, the love of God and the communion of the Holy Spirit be with you.',
    'Welcome, and God bless you.',
  ],
  whoWeAre: [
    'MAJALISAN RUHU MAITSARKI OUTREACH MINISTRIES INC. (HOLY GHOST PARLIAMENT NIGERIA) is a Christian, interdenominational youth outreach and transformation movement established to raise a generation of believers who know the Person, carry the Presence and manifest the Power of the Holy Spirit.',
    'Founded on 31 December 2000, the ministry is centred on Jesus Christ, grounded in the authority of the written Word of God, and committed to the fellowship, leadership and empowerment of the Holy Spirit.',
    "We believe that genuine Christian transformation begins with a personal relationship with Jesus Christ, continues through the renewing work of the Holy Spirit and is expressed through a life of obedience to God's Word.",
    'Our commitment is to raise believers who are not merely informed about the Christian faith but are continually transformed into the image of Jesus Christ and equipped to demonstrate His life through godly character, spiritual maturity, service and witness.',
  ],
  mandate:
    'To be a family of love, giving birth to a transformed generation of Christian youths who are being changed into the image of Jesus Christ, submitting to His Person, carrying His Presence and demonstrating the Power of the Holy Spirit.',
  mandateNote:
    'Our mandate expresses our identity as a spiritual family and our responsibility to nurture a generation whose lives reflect the character, nature and purposes of Jesus Christ.',
  vision: {
    title: 'Vision 20/2107',
    target: '100 Million Young People',
    timeline: 'Beginning in Northern Nigeria',
    text: 'To see the Holy Spirit transforming the lives of 100 million young people into the image of Jesus Christ, beginning in Northern Nigeria.',
    paragraphs: [
      'This vision expresses our commitment to generational transformation through the Gospel, biblical discipleship, spiritual formation and purposeful engagement with young people.',
      'We envision a generation that is established in Christ, rooted in the Word of God, empowered by the Holy Spirit and equipped to influence families, communities, institutions and nations for the glory of God.',
    ],
  },
  mission: {
    statement:
      'To be labourers together with the Holy Spirit in reaching out to the Hausa people, especially the youths, with the Gospel of Jesus Christ.',
    mottoWord: 'Labourers together with the Holy Spirit.',
    paragraphs: [
      "Our mission is rooted in the conviction that the Gospel of Jesus Christ is God's power for salvation and transformation. We therefore commit ourselves to evangelism, discipleship, prayer, missions, teaching and other Spirit-led expressions of Christian service, with particular attention to Hausa-speaking communities and young people.",
      'We recognise that the work of ministry is not accomplished through human strength alone. We depend on the grace of God, the authority of His Word and the empowerment of the Holy Spirit as we fulfil this assignment.',
    ],
  },
  reachAndImpact: [
    'From its base in Bauchi State, North-East Nigeria, the ministry has conducted mission outreaches in the Republic of Chad, the Republic of Niger, Cameroon and rural communities across North-East Nigeria, particularly among Hausa-speaking communities.',
    'Our commitment to reaching the Hausa people, especially young people, has also extended into teaching, discipleship and digital evangelism.',
    'Through its teaching and digital outreach, the ministry has made more than 100 Hausa audio teachings freely accessible to listeners.',
    'These teachings cover various aspects of Christian faith, biblical understanding, prayer, spiritual growth and practical Christian living.',
    'Through these activities, we continue to pursue our mission of making the Gospel of Jesus Christ accessible, understandable and transformational to individuals and communities.',
  ],
  commitment: [
    'We are labourers together with the Holy Spirit, committed to the Gospel of Jesus Christ and the transformation of lives and communities.',
    'Our commitment is to remain faithful to the Scriptures, centred on Jesus Christ, dependent on the Holy Spirit and devoted to raising a generation whose lives reflect the image of Christ.',
    'We seek to build a family of love where people are welcomed, nurtured, discipled, equipped and released to serve God and humanity.',
    'We recognise that transformation is not merely a change in outward behaviour or circumstances; it is the ongoing work of God in the life of a believer, conforming that person to the image of Jesus Christ.',
    'Therefore, we remain committed to the work of reconciliation and transformation through the Gospel, biblical discipleship, prayer, missions, leadership development and practical service.',
  ],
  banking: {
    zenith: {
      bankName: 'Zenith Bank',
      nairaAccount: '229825461',
      dollarAccount: '5075646678',
      swiftCode: 'ZEIBNGLA',
      accountName: 'MAJALISAN RUHU MAI TSARKI OUTREACH',
    },
    opay: {
      bankName: 'OPay',
      accountNumber: '8072448718',
      accountName: 'MAJALISAN RUHU MAITSARKI OUTREACH MINISTRIES',
    },
  },
  contacts: {
    phone: '+2348061557035',
    phones: ['+2348061557035'],
    email: 'majalisa2050@gmail.com',
    address: 'Bauchi State, North-East Nigeria.',
  },
};

export const MINISTRY_PILLARS: Pillar[] = [
  {
    number: 1,
    title: 'The Grace of Our Lord Jesus Christ',
    description:
      'Recognising that salvation, Christian life and effective service are made possible through the grace of God in Jesus Christ.',
  },
  {
    number: 2,
    title: 'The Love of God',
    description:
      'Embracing the love of God as the foundation of our relationship with Him and our responsibility to love others.',
  },
  {
    number: 3,
    title: 'The Communion of the Holy Spirit',
    description:
      'Valuing fellowship with the Holy Spirit and depending on His presence, guidance, empowerment and transforming work.',
  },
  {
    number: 4,
    title: 'The Authority of the Written Word of God',
    description:
      'Upholding the Scriptures as the authoritative foundation for our faith, doctrine, conduct and ministry.',
  },
  {
    number: 5,
    title: 'Unity',
    description:
      'Promoting biblical unity, mutual respect and fellowship among believers across denominational and cultural backgrounds.',
  },
  {
    number: 6,
    title: 'Gospel Outreach',
    description:
      'Remaining committed to proclaiming the Gospel of Jesus Christ to individuals and communities.',
  },
  {
    number: 7,
    title: 'Biblical Discipleship',
    description:
      'Nurturing believers towards spiritual maturity, Christlikeness and faithful Christian living.',
  },
  {
    number: 8,
    title: 'Intercessory Prayer',
    description:
      'Recognising prayer as an essential expression of dependence upon God and participation in His purposes.',
  },
  {
    number: 9,
    title: 'Entrepreneurship and Leadership Empowerment',
    description:
      'Encouraging responsible enterprise, leadership development and the practical empowerment of young people.',
  },
  {
    number: 10,
    title: 'Community Development',
    description:
      'Promoting practical service, human dignity and sustainable transformation within communities.',
  },
];

export const MINISTRY_EXPRESSIONS: MinistryExpression[] = [
  {
    number: 1,
    id: 'hbi',
    title: 'Holy Ghost Bible Institute (HBI)',
    category: 'training',
    tagline: 'Biblical, Theological & Ministerial Training',
    paragraphs: [
      'Holy Ghost Bible Institute is our biblical, theological and ministerial training expression, committed to equipping believers and emerging ministers with sound biblical knowledge, theological understanding, spiritual formation and practical ministry skills for effective Christian service.',
      'HBI places emphasis on the foundations of Christian faith, biblical doctrine, godly character, prayer, leadership, evangelism, discipleship and the responsibilities of Christian ministry.',
      'Its purpose is to help raise believers and ministers who are adequately grounded in Scripture, developed in character and prepared to serve Christ faithfully.',
    ],
    actionTab: 'hbi',
    actionLabel: 'Explore HBI (13 Schools)',
  },
  {
    number: 2,
    id: 'maidens-men',
    title: 'Maidens of the Holy Ghost and Spirit Controlled Men',
    category: 'fellowships',
    tagline: 'Exclusive Discipleship & Spiritual Development Fellowships',
    paragraphs: [
      'These are exclusive discipleship and spiritual development fellowships established to nurture, equip and strengthen young women and men in their Christian faith.',
      'Through biblical instruction, prayer, fellowship, mentoring and spiritual formation, these fellowships seek to raise believers who demonstrate godly character, purity, responsibility, spiritual maturity and commitment to the purposes of God.',
    ],
  },
  {
    number: 3,
    id: 'hour-of-transformation',
    title: 'Hour of Transformation',
    category: 'fellowships',
    tagline: 'Weekly Youth Discipleship Fellowship',
    paragraphs: [
      'Hour of Transformation is our general weekly youth discipleship fellowship, designed to establish young people in Christ, strengthen their understanding of the Word of God and encourage consistent spiritual growth.',
      'It provides an environment for biblical teaching, prayer, fellowship, spiritual development and practical application of Christian values in everyday life.',
      'The fellowship is committed to helping young people develop a strong Christian foundation and grow towards maturity in Christ.',
    ],
  },
  {
    number: 4,
    id: 'kyc',
    title: 'Kingdom Youth Conference (KYC)',
    category: 'events',
    tagline: 'Annual Gathering for Kingdom-Minded Youth',
    paragraphs: [
      'Kingdom Youth Conference is a gathering dedicated to raising Kingdom-minded and Christ-centred young people.',
      'Through biblical teaching, worship, prayer, fellowship and transformational encounters, the conference seeks to equip young people to understand their identity in Christ, discover their God-given purpose and become responsible agents of transformation in their generation.',
    ],
  },
  {
    number: 5,
    id: 'music-ministry',
    title: 'Music Ministry',
    category: 'events',
    tagline: 'Gospel Songwriting, Worship & the JUYA NI Album',
    paragraphs: [
      'Our Music Ministry uses Gospel music as an expression of worship, evangelism, encouragement and the proclamation of the message of Jesus Christ.',
      'Through Gospel songwriting, recording, production and distribution, we seek to communicate biblical truths and make the message of the Gospel accessible to diverse audiences.',
      'This expression includes recorded Gospel albums such as the widely known JUYA NI album and other musical projects. We believe that music can serve as a meaningful instrument for communicating the Gospel, encouraging faith and directing hearts towards God.',
    ],
    actionTab: 'juya-ni',
    actionLabel: 'Listen to JUYA NI Album',
  },
  {
    number: 6,
    id: 'mist',
    title: 'MATASA Initiative for Sustainable Transformation (MIST)',
    category: 'outreach',
    tagline: 'Youth-Led Non-Profit NGO & Community Development',
    paragraphs: [
      'MATASA Initiative for Sustainable Transformation (MIST) is a youth-led, non-profit NGO focused on sustainable transformation through youth empowerment, skills acquisition, rural outreach and community development.',
      'Its activities seek to equip young people with practical skills, encourage responsible citizenship, promote self-reliance and contribute to the development of communities.',
      'MIST provides an avenue for translating the values of transformation, service and human development into practical community initiatives.',
    ],
  },
  {
    number: 7,
    id: 'fire-nights',
    title: 'Holy Ghost and Fire Nights',
    category: 'events',
    tagline: 'Monthly Prayer Vigils & Intercession',
    paragraphs: [
      'Holy Ghost and Fire Nights are our monthly prayer vigils dedicated to prayer, intercession, worship and spiritual renewal.',
      "These gatherings provide opportunities for believers to seek God, strengthen their prayer lives, deepen their fellowship with Him and intercede for the Church, communities, nations and the fulfilment of God's purposes.",
    ],
  },
  {
    number: 8,
    id: 'secondary-school-outing',
    title: 'Secondary School Christian Students Prayer Outing',
    category: 'outreach',
    tagline: 'Termly Prayer & Spiritual Outreach for Students',
    paragraphs: [
      'The Secondary School Christian Students Prayer Outing is a termly prayer and spiritual outreach initiative for Christian students in secondary schools.',
      'Held every academic term as the Lord provides, the programme seeks to encourage Christian students, strengthen their faith, promote prayer and biblical values, and inspire them to live as faithful witnesses of Jesus Christ within their schools and communities.',
    ],
  },
  {
    number: 9,
    id: 'banquet-retreat',
    title: "Holy Ghost and Fire Banquet and Ministers' Retreat",
    category: 'events',
    tagline: 'Annual End-of-Year Thanksgiving & Ministerial Renewal',
    paragraphs: [
      "The Holy Ghost and Fire Banquet and Ministers' Retreat are annual end-of-year gatherings dedicated to thanksgiving, spiritual renewal, reflection and ministerial development.",
      "These gatherings provide opportunities to appreciate God's faithfulness, reflect on the ministry's journey, revisit its mandate, strengthen spiritual commitment and prepare for the responsibilities and opportunities of the coming season.",
      'They also provide an environment for ministerial fellowship, refreshing, leadership development and renewed dedication to the work of God.',
    ],
  },
  {
    number: 10,
    id: 'night-to-shine',
    title: 'Night to Shine',
    category: 'outreach',
    tagline: 'Dignity, Worth & Inclusion of Persons with Disabilities',
    paragraphs: [
      'Night to Shine is an expression committed to promoting the dignity, worth and inclusion of persons living with disabilities.',
      'Through this initiative, we seek to celebrate individuals, encourage acceptance and strengthen awareness of the importance of treating every person with dignity, love and respect.',
      'We believe that every human life has value and deserves recognition, care and meaningful inclusion in the community.',
    ],
  },
  {
    number: 11,
    id: 'kingdom-political-movement',
    title: 'Kingdom Political Movement',
    category: 'training',
    tagline: 'Responsible Civic Participation & Values-Driven Leadership',
    paragraphs: [
      'The Kingdom Political Movement is an expression that encourages responsible civic participation, ethical engagement and values-driven leadership.',
      'It seeks to promote awareness of civic responsibilities, encourage principled participation in public affairs and inspire leadership that reflects integrity, accountability, justice and service.',
      'Our commitment is to encourage responsible engagement with society while upholding the values of the Christian faith.',
    ],
  },
  {
    number: 12,
    id: 'missions-digital-outreach',
    title: 'Missions, Evangelism, Digital Outreach and Community Development',
    category: 'outreach',
    tagline: 'Taking the Gospel Beyond Church Walls',
    paragraphs: [
      'We believe that the Gospel must be taken beyond church walls and communicated to people wherever they are.',
      'Through missions, evangelism, digital platforms and community development initiatives, we seek to reach individuals and communities with the message of Jesus Christ while demonstrating the love of God through practical service.',
      'These expressions include physical outreach, rural missions, digital teaching, intercessory prayer, community engagement and other initiatives that contribute to spiritual and social transformation.',
    ],
  },
];

export const HBI_SCHOOLS: HBISchool[] = [
  {
    id: 'spirit',
    name: 'School of the Spirit',
    focus: 'Communion, spiritual discernment, and walking in the fellowship and power of the Holy Spirit.',
    duration: '6 Weeks',
    summary: 'Deepening personal intimacy with the Person, Presence, and Power of the Holy Spirit.',
  },
  {
    id: 'purpose',
    name: 'School of Purpose',
    focus: 'Discovery of divine blueprint, personal identity in Christ, and life assignment.',
    duration: '4 Weeks',
    summary: 'Aligning your gifts and calling with God’s redemptive purpose for your generation.',
  },
  {
    id: 'ministry',
    name: 'School of Ministry',
    focus: 'Foundations of Christian ministry, biblical doctrine, godly character, and pastoral responsibility.',
    duration: '8 Weeks',
    summary: 'Equipping emerging ministers with biblical knowledge and practical ministry skills.',
  },
  {
    id: 'missions',
    name: 'School of Missions',
    focus: 'Cross-cultural evangelism, reaching Hausa-speaking communities, Chad, Niger, Cameroon & NE Nigeria.',
    duration: '6 Weeks',
    summary: 'Field-ready training for physical outreach, rural missions, and discipleship.',
  },
  {
    id: 'warfare',
    name: 'School of Spiritual Warfare',
    focus: 'Biblical authority, intercession, spiritual vigilance, and standing firm in Christ.',
    duration: '4 Weeks',
    summary: 'Scripturally grounded spiritual warfare and intercessory stewardship.',
  },
  {
    id: 'leadership',
    name: 'School of Leadership',
    focus: 'Servant leadership, integrity, accountability, and values-driven influence.',
    duration: '6 Weeks',
    summary: 'Developing Christ-centred leaders equipped to serve families, institutions, and society.',
  },
  {
    id: 'prayer',
    name: 'School of Prayer',
    focus: 'The altar of prayer, personal devotion, sustained fellowship, and national intercession.',
    duration: '4 Weeks',
    summary: 'Building consistent prayer lives that birth spiritual renewal and community awakening.',
  },
  {
    id: 'marriage',
    name: 'School of Marriage',
    focus: 'Godly relationships, Christian homes, covenant fidelity, and family discipleship.',
    duration: '4 Weeks',
    summary: 'Strengthening Christian families rooted in love, purity, and the Word of God.',
  },
  {
    id: 'grace',
    name: 'School of Grace',
    focus: 'Salvation by grace, obedience to the Word, and living a transformed life in Christ.',
    duration: '4 Weeks',
    summary: 'Grounding believers in the grace of our Lord Jesus Christ for godly living and service.',
  },
  {
    id: 'wisdom',
    name: 'School of Wisdom',
    focus: 'Biblical wisdom, discernment, sound judgement, and practical Christian living.',
    duration: '4 Weeks',
    summary: 'Applying Scriptural wisdom to everyday decisions, relationships, and community life.',
  },
  {
    id: 'prophecy',
    name: 'School of Prophecy',
    focus: 'Hearing God’s voice, scriptural accountability, spiritual gifts, and edifying the Church.',
    duration: '6 Weeks',
    summary: 'Cultivating prophetic sensitivity anchored in the authority of the written Word of God.',
  },
  {
    id: 'wealth',
    name: 'School of Wealth Creation',
    focus: 'Entrepreneurship, practical skills, responsible stewardship, and self-reliance.',
    duration: '6 Weeks',
    summary: 'Promoting responsible enterprise and economic empowerment for sustainable kingdom service.',
  },
  {
    id: 'politics',
    name: 'School of Kingdom Politics',
    focus: 'Responsible civic participation, ethical public affairs, justice, and accountability.',
    duration: '6 Weeks',
    summary: 'Inspiring leadership that reflects integrity, justice, and service while upholding Christian values.',
  },
];

export const MINISTRY_PROGRAMS: ProgramItem[] = [
  {
    id: 'hour-of-transformation',
    title: 'Hour of Transformation',
    schedule: 'Weekly Youth Discipleship Fellowship',
    location: 'Bauchi State Headquarters & Fellowship Centres',
    audience: 'Christian Youths & Emerging Believers',
    description:
      'Our general weekly youth discipleship fellowship designed to establish young people in Christ, strengthen their understanding of the Word of God and encourage consistent spiritual growth.',
  },
  {
    id: 'fire-nights',
    title: 'Holy Ghost and Fire Nights',
    schedule: 'Monthly Prayer Vigils',
    location: 'Bauchi State Sanctuary & Partner Centres',
    audience: 'All Believers, Youth & Intercessors',
    description:
      "Monthly prayer vigils dedicated to prayer, intercession, worship and spiritual renewal—seeking God and interceding for the Church, communities, nations and the fulfilment of God's purposes.",
  },
  {
    id: 'maidens-and-men',
    title: 'Maidens of the Holy Ghost & Spirit Controlled Men',
    schedule: 'Regular Discipleship Fellowships',
    location: 'Fellowship Halls & Mentoring Circles',
    audience: 'Young Women & Young Men',
    description:
      'Exclusive discipleship and spiritual development fellowships raising believers who demonstrate godly character, purity, responsibility, spiritual maturity and commitment to the purposes of God.',
  },
  {
    id: 'kyc',
    title: 'Kingdom Youth Conference (KYC)',
    schedule: 'Annual Youth Gathering',
    location: 'Bauchi State, North-East Nigeria',
    audience: 'Young People Across Northern Nigeria & Beyond',
    description:
      'Dedicated to raising Kingdom-minded and Christ-centred young people through biblical teaching, worship, prayer, fellowship and transformational encounters.',
  },
  {
    id: 'secondary-school-outing',
    title: 'Secondary School Christian Students Prayer Outing',
    schedule: 'Every Academic Term',
    location: 'Secondary Schools across Bauchi & North-East Nigeria',
    audience: 'Christian Secondary School Students',
    description:
      'A termly prayer and spiritual outreach initiative encouraging Christian students, promoting prayer and biblical values, and inspiring faithful witness within schools and communities.',
  },
  {
    id: 'banquet-retreat',
    title: "Holy Ghost and Fire Banquet and Ministers' Retreat",
    schedule: 'Annual End-of-Year Gatherings',
    location: 'Bauchi State Headquarters',
    audience: 'Ministers, Workers & Ministry Family',
    description:
      "End-of-year gatherings dedicated to thanksgiving, appreciating God's faithfulness, revisiting our mandate, leadership development and renewed dedication to the work of God.",
  },
  {
    id: 'night-to-shine',
    title: 'Night to Shine',
    schedule: 'Special Inclusion Gathering',
    location: 'Bauchi State Community Centre',
    audience: 'Persons Living with Disabilities & Families',
    description:
      'Promoting the dignity, worth and inclusion of persons living with disabilities—celebrating every individual and strengthening awareness of care, love and respect.',
  },
];

export const JUYA_NI_ALBUM = {
  title: 'JUYA NI',
  artist: 'Apostle Daniel Yusuf Adamu',
  tracks: [
    {
      trackNumber: 1,
      title: 'Sunan Wani Yaro',
      duration: '5:21',
      audioUrl: '/assets/aistudio/Sunan_Wani_Yaro_f592d554.mp3',
      fileName: 'Sunan Wani Yaro.mp3',
    },
    {
      trackNumber: 2,
      title: 'I Will Testify',
      duration: '5:24',
      audioUrl: '/assets/aistudio/I_Will_Testify_89b4f327.mp3',
      fileName: 'I Will Testify.mp3',
    },
    {
      trackNumber: 3,
      title: 'Smile Again',
      duration: '4:35',
      audioUrl: '/assets/aistudio/Smile_Again_929cab5e.mp3',
      fileName: 'Smile Again.mp3',
    },
    {
      trackNumber: 4,
      title: 'Windows of Heaven',
      duration: '4:39',
      audioUrl: '/assets/aistudio/Windows_of_Heaven_b783711b.mp3',
      fileName: 'Windows of Heaven.mp3',
    },
    {
      trackNumber: 5,
      title: 'Open Gospel Highlife',
      duration: '5:02',
      audioUrl: '/assets/aistudio/Open_Gospel_Highlife_93af6014.mp3',
      fileName: 'Open Gospel Highlife.mp3',
    },
    {
      trackNumber: 6,
      title: 'Bazan Ji Tsoro Ba',
      duration: '4:54',
      audioUrl: '/assets/aistudio/Bazan_Ji_Tsoro_Ba_3b240bdc.mp3',
      fileName: 'Bazan Ji Tsoro Ba.mp3',
    },
    {
      trackNumber: 7,
      title: 'Yesu Gurasan Rai',
      duration: '4:39',
      audioUrl: '/assets/aistudio/Yesu_Gurasan_Rai_3aac5fc6.mp3',
      fileName: 'Yesu Gurasan Rai.mp3',
    },
    {
      trackNumber: 8,
      title: 'Rufin Asiri Na',
      duration: '5:51',
      audioUrl: '/assets/aistudio/Rufin_Asiri_Na_f5952040.mp3',
      fileName: 'Rufin Asiri Na.mp3',
    },
    {
      trackNumber: 9,
      title: 'Juya Ni',
      duration: '6:05',
      audioUrl: '/assets/aistudio/Juya_Ni_76a4d4cd.mp3',
      fileName: 'Juya Ni.mp3',
    },
    {
      trackNumber: 10,
      title: 'Yesu Ya Karbe Ni',
      duration: '6:25',
      audioUrl: '/assets/aistudio/Yesu_Ya_Karbe_Ni_63c42c8b.mp3',
      fileName: 'Yesu Ya Karbe Ni.mp3',
    },
    {
      trackNumber: 11,
      title: 'Na Ba Ka Raina',
      duration: '4:31',
      audioUrl: '/assets/aistudio/Na_Ba_Ka_Raina_14bed780.mp3',
      fileName: 'Na Ba Ka Raina.mp3',
    },
    {
      trackNumber: 12,
      title: 'Naji Kiran Ka',
      duration: '5:18',
      audioUrl: '/assets/aistudio/Naji_Kiran_Ka_efd58d15.mp3',
      fileName: 'Naji Kiran Ka.mp3',
    },
    {
      trackNumber: 13,
      title: 'Raina Na Bada Shi',
      duration: '4:20',
      audioUrl: '/assets/aistudio/Raina_Na_Bada_Shi_c8da6c1b.mp3',
      fileName: 'Raina Na Bada Shi.mp3',
    },
  ] as AlbumTrack[],
};
