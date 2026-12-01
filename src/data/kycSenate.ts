/**
 * Know Your Candidates — Senate, 16 January 2027.
 * The APC, ADC, NDC and PDP candidates in all 109 districts (plus a few notable others), from INEC's final list
 * as reproduced by Politics Nigeria / Plateau Reports. Notes on who someone is are limited to public offices held.
 */
import type { Source } from "@/data/electionMatters";

export type SenCandidate = { party: string; name: string | null; note?: string; check?: boolean };
export type SenDistrict = { district: string; candidates: SenCandidate[] };
export type SenState = { slug: string; state: string; zone: string; districts: SenDistrict[] };

export const SEN_DATE = "16 January 2027";
export const SEN_SOURCES: Source[] = [
  { label: "INEC final list of 2027 senatorial candidates (Plateau Reports, from Politics Nigeria)", url: "https://plateaureports.com/inec-releases-final-list-of-2027-senatorial-candidates-in-nigeria-see-names/" },
  { label: "52 serving senators not on the ballot (The Nigeria Lawyer)", url: "https://thenigerialawyer.com/?p=472474" },
];

export const SEN_STATES: SenState[] = [
 {
  "slug": "abia",
  "state": "Abia",
  "zone": "South East",
  "districts": [
   {
    "district": "North",
    "candidates": [
     {
      "party": "APC",
      "name": "Kalu Orji Uzor",
      "note": "Serving senator; former governor of Abia"
     },
     {
      "party": "ADC",
      "name": "Okoronkwo Ikechukwu Bishop Godswill"
     },
     {
      "party": "NDC",
      "name": "Nkole Uko Ndukwe"
     },
     {
      "party": "PDP",
      "name": "Udeachara Jude"
     }
    ]
   },
   {
    "district": "Central",
    "candidates": [
     {
      "party": "APC",
      "name": "Atuma Emeka"
     },
     {
      "party": "ADC",
      "name": "Austine Okwudiri Akobundu"
     },
     {
      "party": "NDC",
      "name": "Nkechi Nwaogu"
     },
     {
      "party": "PDP",
      "name": "Ogu Bob"
     }
    ]
   },
   {
    "district": "South",
    "candidates": [
     {
      "party": "APC",
      "name": "Ikonne Prince Paul"
     },
     {
      "party": "ADC",
      "name": "Isiguzor Chukwuemeka Victor"
     },
     {
      "party": "NDC",
      "name": "Enyinna Kasarachi Michael"
     },
     {
      "party": "PDP",
      "name": "Onuoha Ishmael Chinyere"
     },
     {
      "party": "LP",
      "name": "Enyinnaya Abaribe",
      "note": "Serving senator"
     }
    ]
   }
  ]
 },
 {
  "slug": "adamawa",
  "state": "Adamawa",
  "zone": "North East",
  "districts": [
   {
    "district": "North",
    "candidates": [
     {
      "party": "APC",
      "name": "Umaru Ahmadu"
     },
     {
      "party": "ADC",
      "name": "Iya Umar"
     },
     {
      "party": "NDC",
      "name": "Abubakar Rabiu"
     },
     {
      "party": "PDP",
      "name": "Lawan Mohammed Ribado"
     }
    ]
   },
   {
    "district": "Central",
    "candidates": [
     {
      "party": "APC",
      "name": "Salihu Mustapha"
     },
     {
      "party": "ADC",
      "name": "Ibrahim Mustapha"
     },
     {
      "party": "NDC",
      "name": "Ahmed Abdullahi Musa"
     },
     {
      "party": "PDP",
      "name": "Attahamohammed Ibrahim"
     }
    ]
   },
   {
    "district": "South",
    "candidates": [
     {
      "party": "APC",
      "name": "Tangwami Felix Bilishan"
     },
     {
      "party": "ADC",
      "name": "Binos Dauda Yaroe"
     },
     {
      "party": "NDC",
      "name": "Peter Fwa Barata"
     },
     {
      "party": "PDP",
      "name": "Ahmed Hassan"
     }
    ]
   }
  ]
 },
 {
  "slug": "akwa-ibom",
  "state": "Akwa Ibom",
  "zone": "South South",
  "districts": [
   {
    "district": "North East",
    "candidates": [
     {
      "party": "APC",
      "name": "Bassey Aniekan Etim"
     },
     {
      "party": "ADC",
      "name": "Sunday Etim Umoren"
     },
     {
      "party": "NDC",
      "name": "Afia Ekere S."
     },
     {
      "party": "PDP",
      "name": "Udobang Cletus Kufre"
     }
    ]
   },
   {
    "district": "North West",
    "candidates": [
     {
      "party": "APC",
      "name": "Akpabio Godswill",
      "note": "Senate President; former governor of Akwa Ibom"
     },
     {
      "party": "ADC",
      "name": "Akpabio Patience Christopher Ibanga Obot"
     },
     {
      "party": "NDC",
      "name": "Inemeh Patty Etete"
     },
     {
      "party": "PDP",
      "name": null
     }
    ]
   },
   {
    "district": "South",
    "candidates": [
     {
      "party": "APC",
      "name": "Akpan Ekong Sampson"
     },
     {
      "party": "ADC",
      "name": "Louis Paul Udoh"
     },
     {
      "party": "NDC",
      "name": "Frank Okon Daniel"
     },
     {
      "party": "PDP",
      "name": "Isong Etim"
     }
    ]
   }
  ]
 },
 {
  "slug": "anambra",
  "state": "Anambra",
  "zone": "South East",
  "districts": [
   {
    "district": "North",
    "candidates": [
     {
      "party": "APC",
      "name": "Nnalue Chimzobam Kingsley"
     },
     {
      "party": "ADC",
      "name": "Udedibia Sunday Ikenna"
     },
     {
      "party": "NDC",
      "name": "Nwoye Tony Okechukwu"
     },
     {
      "party": "PDP",
      "name": "Oliatachinenye Edith"
     }
    ]
   },
   {
    "district": "Central",
    "candidates": [
     {
      "party": "APC",
      "name": "Ekwunife Uche Lilian"
     },
     {
      "party": "ADC",
      "name": "Nwobu Geoffery Ndubuisi"
     },
     {
      "party": "NDC",
      "name": "Umeh Victor Chukwunonyelum"
     },
     {
      "party": "PDP",
      "name": "Ughamadu Lawrence Chijioke"
     }
    ]
   },
   {
    "district": "South",
    "candidates": [
     {
      "party": "APC",
      "name": "Benson-Oraelosi Chibuogwu Maryanne"
     },
     {
      "party": "ADC",
      "name": "Anagwu Fredrick Emeka"
     },
     {
      "party": "NDC",
      "name": "Onunkwo Ebuka Josephat"
     },
     {
      "party": "PDP",
      "name": "Nwosu Ikechukwu Samben"
     }
    ]
   }
  ]
 },
 {
  "slug": "bauchi",
  "state": "Bauchi",
  "zone": "North East",
  "districts": [
   {
    "district": "South",
    "candidates": [
     {
      "party": "APC",
      "name": "Shehu Yakubu Abdullahi"
     },
     {
      "party": "ADC",
      "name": "Garba Dahiru"
     },
     {
      "party": "NDC",
      "name": null
     },
     {
      "party": "PDP",
      "name": "Dabo Danjuma Adamu"
     }
    ]
   },
   {
    "district": "Central",
    "candidates": [
     {
      "party": "APC",
      "name": "Misau Isah Hamma"
     },
     {
      "party": "ADC",
      "name": "Abdul Ahmed Ningi",
      "note": "Serving senator"
     },
     {
      "party": "NDC",
      "name": null
     },
     {
      "party": "PDP",
      "name": "Aliyu Bello"
     }
    ]
   },
   {
    "district": "North",
    "candidates": [
     {
      "party": "APC",
      "name": "Baba Ibrahim Mohammed"
     },
     {
      "party": "ADC",
      "name": "Suleiman Mohammed Nazif"
     },
     {
      "party": "NDC",
      "name": null
     },
     {
      "party": "PDP",
      "name": "Adamu Abdulkadir"
     }
    ]
   }
  ]
 },
 {
  "slug": "bayelsa",
  "state": "Bayelsa",
  "zone": "South South",
  "districts": [
   {
    "district": "East",
    "candidates": [
     {
      "party": "APC",
      "name": "Sunny-Golu Israel"
     },
     {
      "party": "ADC",
      "name": "Sylva Ngo Nathaniel"
     },
     {
      "party": "NDC",
      "name": "Tekenah Dau Kenny"
     },
     {
      "party": "PDP",
      "name": "Joseph Ateki Boabofa"
     }
    ]
   },
   {
    "district": "Central",
    "candidates": [
     {
      "party": "APC",
      "name": "Benson Friday Konbowei"
     },
     {
      "party": "ADC",
      "name": "Aistine Inei Asamaowei"
     },
     {
      "party": "NDC",
      "name": "Okoyareuben Boutuaowei"
     },
     {
      "party": "PDP",
      "name": "Akinaka Erepamo Richard"
     }
    ]
   },
   {
    "district": "West",
    "candidates": [
     {
      "party": "APC",
      "name": "Agbiki Fidelis"
     },
     {
      "party": "ADC",
      "name": "Ogola Christopher"
     },
     {
      "party": "NDC",
      "name": "Dickson Seriake Henry",
      "note": "Serving senator; former governor of Bayelsa"
     },
     {
      "party": "PDP",
      "name": "Ebebi Onduakpo Polycarp"
     }
    ]
   }
  ]
 },
 {
  "slug": "benue",
  "state": "Benue",
  "zone": "North Central",
  "districts": [
   {
    "district": "North East",
    "candidates": [
     {
      "party": "APC",
      "name": "Udende Emmanuel Memga",
      "note": "Serving senator"
     },
     {
      "party": "ADC",
      "name": "Tyough Robert Aondona"
     },
     {
      "party": "NDC",
      "name": null
     },
     {
      "party": "PDP",
      "name": "Unongo Thomas Tyolumun"
     }
    ]
   },
   {
    "district": "North West",
    "candidates": [
     {
      "party": "APC",
      "name": "Zam Titus Tartenger"
     },
     {
      "party": "ADC",
      "name": "Tsegba Terngu"
     },
     {
      "party": "NDC",
      "name": "Utaan Conrad Terhide"
     },
     {
      "party": "PDP",
      "name": "Ortom Eunice Erdoo"
     }
    ]
   },
   {
    "district": "South",
    "candidates": [
     {
      "party": "APC",
      "name": "Agbo Frances Ottah"
     },
     {
      "party": "ADC",
      "name": "Olofu David Adejo"
     },
     {
      "party": "NDC",
      "name": "Onjeh Daniel Donal"
     },
     {
      "party": "PDP",
      "name": "Moro Abba Patrick"
     }
    ]
   }
  ]
 },
 {
  "slug": "borno",
  "state": "Borno",
  "zone": "North East",
  "districts": [
   {
    "district": "North",
    "candidates": [
     {
      "party": "APC",
      "name": "Monguno Mohammed Tahir",
      "note": "Serving senator"
     },
     {
      "party": "ADC",
      "name": "Abdullahi Modu Kura"
     },
     {
      "party": "NDC",
      "name": "Abubakar Tijjani"
     },
     {
      "party": "PDP",
      "name": "Kareto Mohammed Abdullah"
     }
    ]
   },
   {
    "district": "Central",
    "candidates": [
     {
      "party": "APC",
      "name": "Lawan Kaka Shehu",
      "note": "Serving senator"
     },
     {
      "party": "ADC",
      "name": "Baba Gana Zannah"
     },
     {
      "party": "NDC",
      "name": "Abdulkadir Fema"
     },
     {
      "party": "PDP",
      "name": "Kyari Alhaji Grema"
     }
    ]
   },
   {
    "district": "South",
    "candidates": [
     {
      "party": "APC",
      "name": "Ndume Mohammed Ali",
      "note": "Serving senator"
     },
     {
      "party": "ADC",
      "name": "Idris Mamman Gatumbwa"
     },
     {
      "party": "NDC",
      "name": "Kwajafailliya Habu"
     },
     {
      "party": "PDP",
      "name": "Apaguaminu Mallum"
     }
    ]
   }
  ]
 },
 {
  "slug": "cross-river",
  "state": "Cross River",
  "zone": "South South",
  "districts": [
   {
    "district": "North",
    "candidates": [
     {
      "party": "APC",
      "name": "Jarigbe Jarigbe Agom",
      "note": "Serving senator"
     },
     {
      "party": "ADC",
      "name": "Ugbong Casmir"
     },
     {
      "party": "NDC",
      "name": "Ake Abuashe Grace"
     },
     {
      "party": "PDP",
      "name": null
     }
    ]
   },
   {
    "district": "Central",
    "candidates": [
     {
      "party": "APC",
      "name": "Ewa Oden Ibiang"
     },
     {
      "party": "ADC",
      "name": "Akin Rickett"
     },
     {
      "party": "NDC",
      "name": "Ewa Bassey Eko"
     },
     {
      "party": "PDP",
      "name": "John Ifere"
     }
    ]
   },
   {
    "district": "South",
    "candidates": [
     {
      "party": "APC",
      "name": "Ekpenyong Asuquo"
     },
     {
      "party": "ADC",
      "name": "Edet Joseph"
     },
     {
      "party": "NDC",
      "name": "Egwu Egwu Arong"
     },
     {
      "party": "PDP",
      "name": "Inyang Florence"
     }
    ]
   }
  ]
 },
 {
  "slug": "delta",
  "state": "Delta",
  "zone": "South South",
  "districts": [
   {
    "district": "Central",
    "candidates": [
     {
      "party": "APC",
      "name": "Dafinone Ede Omueya",
      "note": "Serving senator"
     },
     {
      "party": "ADC",
      "name": "Ewhrudjakpor Benjamin"
     },
     {
      "party": "NDC",
      "name": "Omo-Agege Ovie Augustine",
      "note": "Former Deputy Senate President"
     },
     {
      "party": "PDP",
      "name": "Arhagba Ighogbedjere"
     }
    ]
   },
   {
    "district": "North",
    "candidates": [
     {
      "party": "APC",
      "name": "Okowa Ifeanyi Arthur",
      "note": "Former governor of Delta; PDP vice-presidential candidate in 2023"
     },
     {
      "party": "ADC",
      "name": "Ogoliegbune Valentine Chibuzor"
     },
     {
      "party": "NDC",
      "name": "Ochei Victor Onyekachi"
     },
     {
      "party": "PDP",
      "name": "Ogannah Onyeama Austyn"
     }
    ]
   },
   {
    "district": "South",
    "candidates": [
     {
      "party": "APC",
      "name": "Joel-Onowakpo Thomas Ewomazino",
      "note": "Serving senator"
     },
     {
      "party": "ADC",
      "name": null
     },
     {
      "party": "NDC",
      "name": "Adhekpukoli Elo"
     },
     {
      "party": "PDP",
      "name": "Otuaro Kingley Burutu"
     }
    ]
   }
  ]
 },
 {
  "slug": "ebonyi",
  "state": "Ebonyi",
  "zone": "South East",
  "districts": [
   {
    "district": "North",
    "candidates": [
     {
      "party": "APC",
      "name": "Nwebonyi Onyeka Peter"
     },
     {
      "party": "ADC",
      "name": "Ikeria Chibuike Solomon"
     },
     {
      "party": "NDC",
      "name": "Nwite James N"
     },
     {
      "party": "PDP",
      "name": "Opoke Sunday Andrew"
     }
    ]
   },
   {
    "district": "Central",
    "candidates": [
     {
      "party": "APC",
      "name": "Eze Kenneth Emeka"
     },
     {
      "party": "ADC",
      "name": "Ugo Maginus Kel"
     },
     {
      "party": "NDC",
      "name": "Odoh Benard Ifeanyi"
     },
     {
      "party": "PDP",
      "name": "Ngwuta Elechi Christopher"
     }
    ]
   },
   {
    "district": "South",
    "candidates": [
     {
      "party": "APC",
      "name": "Ani Anthony Okorie"
     },
     {
      "party": "ADC",
      "name": "Silas Joseph Onu"
     },
     {
      "party": "NDC",
      "name": "Ndubuisi Emmanuel C"
     },
     {
      "party": "PDP",
      "name": "Nwachi Maria Ude"
     }
    ]
   }
  ]
 },
 {
  "slug": "edo",
  "state": "Edo",
  "zone": "South South",
  "districts": [
   {
    "district": "North",
    "candidates": [
     {
      "party": "APC",
      "name": "Oshiomhole Adams",
      "note": "Serving senator; former governor of Edo"
     },
     {
      "party": "ADC",
      "name": "Aruna Abubakari"
     },
     {
      "party": "NDC",
      "name": "Oisamoje Maria Evuarherhe"
     },
     {
      "party": "PDP",
      "name": "Momoh-Dejih Bashir Eugine"
     }
    ]
   },
   {
    "district": "Central",
    "candidates": [
     {
      "party": "APC",
      "name": "Ikpea Joseph"
     },
     {
      "party": "ADC",
      "name": "Okonofua Herberta Inemezele"
     },
     {
      "party": "NDC",
      "name": "Inemezele Ikpea Igiagbe Joseph"
     },
     {
      "party": "PDP",
      "name": null
     }
    ]
   },
   {
    "district": "South",
    "candidates": [
     {
      "party": "APC",
      "name": "Ogbeide-Ihama Omoregie"
     },
     {
      "party": "ADC",
      "name": "Iduoriyekemwen Matthew Aigbuhuenze"
     },
     {
      "party": "NDC",
      "name": "Epelle-Asemota Bridgitte"
     },
     {
      "party": "PDP",
      "name": "Ojediamen Benjamin Ehichioya"
     }
    ]
   }
  ]
 },
 {
  "slug": "ekiti",
  "state": "Ekiti",
  "zone": "South West",
  "districts": [
   {
    "district": "North",
    "candidates": [
     {
      "party": "APC",
      "name": "Oguntoye Ayobami Samuel"
     },
     {
      "party": "ADC",
      "name": "Ayeni Funso"
     },
     {
      "party": "NDC",
      "name": null,
      "check": true
     },
     {
      "party": "PDP",
      "name": null
     }
    ]
   },
   {
    "district": "Central",
    "candidates": [
     {
      "party": "APC",
      "name": "Bamidele Opeyemi",
      "note": "Serving senator; Senate Leader"
     },
     {
      "party": "ADC",
      "name": "Akinyemi Victor Babafemi"
     },
     {
      "party": "NDC",
      "name": "Omolayotaiwo Oluwagbenga"
     },
     {
      "party": "PDP",
      "name": "Fatuyi-Olajuyigbe Monica Adesola"
     }
    ]
   },
   {
    "district": "South",
    "candidates": [
     {
      "party": "APC",
      "name": "Adaramodu Adeyemi Raphael",
      "note": "Serving senator"
     },
     {
      "party": "ADC",
      "name": "Kolawole Job Nathaniel"
     },
     {
      "party": "NDC",
      "name": null
     },
     {
      "party": "PDP",
      "name": "Ayeni Oyeolabisi"
     }
    ]
   }
  ]
 },
 {
  "slug": "enugu",
  "state": "Enugu",
  "zone": "South East",
  "districts": [
   {
    "district": "East",
    "candidates": [
     {
      "party": "APC",
      "name": "Chukwu Kelvin"
     },
     {
      "party": "ADC",
      "name": "Idoko Mechika"
     },
     {
      "party": "NDC",
      "name": null,
      "check": true
     },
     {
      "party": "PDP",
      "name": "Ukwueke Kingsley"
     }
    ]
   },
   {
    "district": "West",
    "candidates": [
     {
      "party": "APC",
      "name": "Ngwu Osita"
     },
     {
      "party": "ADC",
      "name": "Ani Juliet Nkechi"
     },
     {
      "party": "NDC",
      "name": "Eneh Kingsley Uchenna"
     },
     {
      "party": "PDP",
      "name": "Amadi Dennis"
     }
    ]
   },
   {
    "district": "North",
    "candidates": [
     {
      "party": "APC",
      "name": "Asogwa Ikeje Israel"
     },
     {
      "party": "ADC",
      "name": "Chika Idoko Emmanuel"
     },
     {
      "party": "NDC",
      "name": "Asadu Patrick Oziokoja"
     },
     {
      "party": "PDP",
      "name": "Ezeme Nestor Chika"
     }
    ]
   }
  ]
 },
 {
  "slug": "fct",
  "state": "FCT",
  "zone": "North Central",
  "districts": [
   {
    "district": "FCT",
    "candidates": [
     {
      "party": "APC",
      "name": "Philip Tanimu Aduda",
      "note": "Former FCT senator"
     },
     {
      "party": "ADC",
      "name": "Ireti Kingibe",
      "note": "Serving senator"
     },
     {
      "party": "NDC",
      "name": "Austen Peters-Pam Iyabode Amanda"
     },
     {
      "party": "PDP",
      "name": "Angulu Bako"
     }
    ]
   }
  ]
 },
 {
  "slug": "gombe",
  "state": "Gombe",
  "zone": "North East",
  "districts": [
   {
    "district": "North",
    "candidates": [
     {
      "party": "APC",
      "name": "Yahaya Muhammed Inuwa",
      "note": "Serving governor of Gombe"
     },
     {
      "party": "ADC",
      "name": "Mustapha Mohammed Aliyu"
     },
     {
      "party": "NDC",
      "name": "Mohammed Dukku"
     },
     {
      "party": "PDP",
      "name": "Dankwambo Ibrahim Hassan",
      "note": "Serving senator; former governor of Gombe"
     }
    ]
   },
   {
    "district": "Central",
    "candidates": [
     {
      "party": "APC",
      "name": "Mohammed Ahmed"
     },
     {
      "party": "ADC",
      "name": "Idris Audu Umar"
     },
     {
      "party": "NDC",
      "name": "Kabiru Mohammed"
     },
     {
      "party": "PDP",
      "name": "Hammadu Aliyu"
     }
    ]
   },
   {
    "district": "South",
    "candidates": [
     {
      "party": "APC",
      "name": "Hamma Tabitha"
     },
     {
      "party": "ADC",
      "name": "Mela Audu Nunghe"
     },
     {
      "party": "NDC",
      "name": "Amos Bulus Kilawangs"
     },
     {
      "party": "PDP",
      "name": "Siyako Anthony Yaro"
     }
    ]
   }
  ]
 },
 {
  "slug": "imo",
  "state": "Imo",
  "zone": "South East",
  "districts": [
   {
    "district": "East",
    "candidates": [
     {
      "party": "APC",
      "name": "Uzodinma Ezebuihe Anayochukwu",
      "note": "Serving governor of Imo (Hope Uzodimma)"
     },
     {
      "party": "ADC",
      "name": "Ofoegbu Uchenna Daniel"
     },
     {
      "party": "NDC",
      "name": "Onyeagocha Uchechukwu"
     },
     {
      "party": "PDP",
      "name": "Madumere Prince Eze"
     }
    ]
   },
   {
    "district": "West",
    "candidates": [
     {
      "party": "APC",
      "name": "Uzodinma Goodhope Odidika"
     },
     {
      "party": "ADC",
      "name": "Iwuchukwu Vincent Ogadinma Nnabugo"
     },
     {
      "party": "NDC",
      "name": "Nwogu Nze Ndieze"
     },
     {
      "party": "PDP",
      "name": "Onyereri Chukwudi Victor Jones"
     }
    ]
   },
   {
    "district": "North",
    "candidates": [
     {
      "party": "APC",
      "name": "Ndubueze Patrick Chiwuba"
     },
     {
      "party": "ADC",
      "name": "Ibekwe Nkiru"
     },
     {
      "party": "NDC",
      "name": "Omegara Mathew"
     },
     {
      "party": "PDP",
      "name": "Ejiogu Micheal Duru"
     }
    ]
   }
  ]
 },
 {
  "slug": "jigawa",
  "state": "Jigawa",
  "zone": "North West",
  "districts": [
   {
    "district": "South-West",
    "candidates": [
     {
      "party": "APC",
      "name": "Ibraheem Sani Garba"
     },
     {
      "party": "ADC",
      "name": "Ahmed Isah Dutse"
     },
     {
      "party": "NDC",
      "name": "Aminu Mustapha"
     },
     {
      "party": "PDP",
      "name": "Suleiman Abba"
     }
    ]
   },
   {
    "district": "North-East",
    "candidates": [
     {
      "party": "APC",
      "name": "Madori Ahmed Abdulhamid Malam Ali"
     },
     {
      "party": "ADC",
      "name": "Muhammad Ubali Shitu"
     },
     {
      "party": "NDC",
      "name": null
     },
     {
      "party": "PDP",
      "name": "Salisu Mamuda"
     }
    ]
   },
   {
    "district": "North-West",
    "candidates": [
     {
      "party": "APC",
      "name": "Hussaini Babangida Uba"
     },
     {
      "party": "ADC",
      "name": "Ahmed Mahmud Gumel"
     },
     {
      "party": "NDC",
      "name": "Sabo Salisu"
     },
     {
      "party": "PDP",
      "name": "Abdullahi Aminu Taura"
     }
    ]
   }
  ]
 },
 {
  "slug": "kaduna",
  "state": "Kaduna",
  "zone": "North West",
  "districts": [
   {
    "district": "North",
    "candidates": [
     {
      "party": "APC",
      "name": "Yero Mukhtar Ramalan",
      "note": "Former governor of Kaduna"
     },
     {
      "party": "ADC",
      "name": "Khalid Ibrahim Mustapha"
     },
     {
      "party": "NDC",
      "name": "Sha'aban Mohammad Turad"
     },
     {
      "party": "PDP",
      "name": "Ahmed Abdullahi Zubairu"
     }
    ]
   },
   {
    "district": "Central",
    "candidates": [
     {
      "party": "APC",
      "name": "Sani Shehu",
      "note": "Former senator (Shehu Sani)"
     },
     {
      "party": "ADC",
      "name": "Lawal Adamu Usman"
     },
     {
      "party": "NDC",
      "name": "Adamu Haruna"
     },
     {
      "party": "PDP",
      "name": "Ibrahim Usman"
     }
    ]
   },
   {
    "district": "South",
    "candidates": [
     {
      "party": "APC",
      "name": "Marshall Sunday Katung",
      "note": "Serving senator"
     },
     {
      "party": "ADC",
      "name": "Godfrey Ali Gaiya"
     },
     {
      "party": "NDC",
      "name": null
     },
     {
      "party": "PDP",
      "name": "Gumbari Joseph Mataimaki"
     }
    ]
   }
  ]
 },
 {
  "slug": "kano",
  "state": "Kano",
  "zone": "North West",
  "districts": [
   {
    "district": "Central",
    "candidates": [
     {
      "party": "APC",
      "name": "Shekarau Ibrahim",
      "note": "Former governor of Kano"
     },
     {
      "party": "ADC",
      "name": "Samaila Abdullahi Mukhtar"
     },
     {
      "party": "NDC",
      "name": "Yusuf Nasiru Gawuna"
     },
     {
      "party": "PDP",
      "name": "Sankara Nafiu Danladi"
     }
    ]
   },
   {
    "district": "North",
    "candidates": [
     {
      "party": "APC",
      "name": "Barau I. Jibrin",
      "note": "Deputy Senate President"
     },
     {
      "party": "ADC",
      "name": "Saleh Shehu Kudawa"
     },
     {
      "party": "NDC",
      "name": "Usman Sunusi Danbatta"
     },
     {
      "party": "PDP",
      "name": "Sagir Abdulkadir Ahmad"
     }
    ]
   },
   {
    "district": "South",
    "candidates": [
     {
      "party": "APC",
      "name": "Kawu Suleiman Abdurrahaman",
      "note": "Serving senator (Kawu Sumaila)"
     },
     {
      "party": "ADC",
      "name": "Baba Aminu Zubair"
     },
     {
      "party": "NDC",
      "name": "Ibrahim Kassim Bataiya"
     },
     {
      "party": "PDP",
      "name": "Isa Umar Sambo"
     }
    ]
   }
  ]
 },
 {
  "slug": "katsina",
  "state": "Katsina",
  "zone": "North West",
  "districts": [
   {
    "district": "North",
    "candidates": [
     {
      "party": "APC",
      "name": "Yahaya Nasir"
     },
     {
      "party": "ADC",
      "name": null,
      "check": true
     },
     {
      "party": "NDC",
      "name": "Yahaya Aminu"
     },
     {
      "party": "PDP",
      "name": "Daura Umar Dauda"
     }
    ]
   },
   {
    "district": "Central",
    "candidates": [
     {
      "party": "APC",
      "name": "Abubakar Sadiq Yar'Adua",
      "note": "Serving senator"
     },
     {
      "party": "ADC",
      "name": null,
      "check": true
     },
     {
      "party": "NDC",
      "name": null
     },
     {
      "party": "PDP",
      "name": "Abdulaziz Amina Lawal Rafindadi"
     }
    ]
   },
   {
    "district": "South",
    "candidates": [
     {
      "party": "APC",
      "name": "Dandutse Muntari Mohammed"
     },
     {
      "party": "ADC",
      "name": "Lawal Umar"
     },
     {
      "party": "NDC",
      "name": "Hussain Ishaq Suleim"
     },
     {
      "party": "PDP",
      "name": "Bawa Rabiu"
     }
    ]
   }
  ]
 },
 {
  "slug": "kebbi",
  "state": "Kebbi",
  "zone": "North West",
  "districts": [
   {
    "district": "North",
    "candidates": [
     {
      "party": "APC",
      "name": null,
      "check": true
     },
     {
      "party": "ADC",
      "name": "Mera Ibrahim Mohammed"
     },
     {
      "party": "NDC",
      "name": "Abdurrahaman Aliyu"
     },
     {
      "party": "PDP",
      "name": "Mukhtar Mohammed Tafarki"
     }
    ]
   },
   {
    "district": "Central",
    "candidates": [
     {
      "party": "APC",
      "name": "Adamu Mohammed Aliero",
      "note": "Serving senator; former governor of Kebbi"
     },
     {
      "party": "ADC",
      "name": "Aminu Bande"
     },
     {
      "party": "NDC",
      "name": "Umar Yarotela"
     },
     {
      "party": "PDP",
      "name": "Andarai Haruna Saidu"
     }
    ]
   },
   {
    "district": "South",
    "candidates": [
     {
      "party": "APC",
      "name": "Muhammed Ja'afaru Ngaski"
     },
     {
      "party": "ADC",
      "name": "Maidoki Garba Musa",
      "note": "Serving senator"
     },
     {
      "party": "NDC",
      "name": "Hassan Mustapha"
     },
     {
      "party": "PDP",
      "name": "Abubakar Hamza"
     }
    ]
   }
  ]
 },
 {
  "slug": "kogi",
  "state": "Kogi",
  "zone": "North Central",
  "districts": [
   {
    "district": "Central",
    "candidates": [
     {
      "party": "APC",
      "name": "Bello Yahaya",
      "note": "Former governor of Kogi"
     },
     {
      "party": "ADC",
      "name": "Ogembe Salau Ahmed"
     },
     {
      "party": "NDC",
      "name": "Salau Muritala Audu"
     },
     {
      "party": "PDP",
      "name": "Natasha Akpoti-Uduaghan",
      "note": "Serving senator"
     }
    ]
   },
   {
    "district": "East",
    "candidates": [
     {
      "party": "APC",
      "name": "Ameh Erico Joseph"
     },
     {
      "party": "ADC",
      "name": "Abubakar Aminu Suleiman"
     },
     {
      "party": "NDC",
      "name": "Ameh Peter Ojonugwa"
     },
     {
      "party": "PDP",
      "name": "Muhammed Abdullahi"
     }
    ]
   },
   {
    "district": "West",
    "candidates": [
     {
      "party": "APC",
      "name": "Karimi Sunday",
      "note": "Serving senator"
     },
     {
      "party": "ADC",
      "name": "Musa Ibrahim Ahmadu"
     },
     {
      "party": "NDC",
      "name": "Fatosa Olumuyiwa Adedokun"
     },
     {
      "party": "PDP",
      "name": "Yusuf Ayo Tajudeen"
     }
    ]
   }
  ]
 },
 {
  "slug": "kwara",
  "state": "Kwara",
  "zone": "North Central",
  "districts": [
   {
    "district": "Central",
    "candidates": [
     {
      "party": "APC",
      "name": "AbdulRazaq AbdulRahman",
      "note": "Serving governor of Kwara"
     },
     {
      "party": "ADC",
      "name": "Abdulahi Risikat Motunrayo"
     },
     {
      "party": "NDC",
      "name": "Suleiman Abdulrasheed Olufemi Omoda"
     },
     {
      "party": "PDP",
      "name": "Saliu Mustapha",
      "note": "Serving senator"
     }
    ]
   },
   {
    "district": "North",
    "candidates": [
     {
      "party": "APC",
      "name": "Umar Sadiq"
     },
     {
      "party": "ADC",
      "name": "Bala Taoheed Usman"
     },
     {
      "party": "NDC",
      "name": "Gana Thomas Audu"
     },
     {
      "party": "PDP",
      "name": "Kolo Baba Jiya"
     }
    ]
   },
   {
    "district": "South",
    "candidates": [
     {
      "party": "APC",
      "name": "Adewoye Olalekan"
     },
     {
      "party": "ADC",
      "name": "Oyedepo Iyiola"
     },
     {
      "party": "NDC",
      "name": "Oni Samuel Omoniyi"
     },
     {
      "party": "PDP",
      "name": "Popoola Adekeye Lekan Saheed"
     }
    ]
   }
  ]
 },
 {
  "slug": "lagos",
  "state": "Lagos",
  "zone": "South West",
  "districts": [
   {
    "district": "Central",
    "candidates": [
     {
      "party": "APC",
      "name": "Sanni Eshilokun Wasiu Olatunji"
     },
     {
      "party": "ADC",
      "name": "Abayomi Idowu Omotayo"
     },
     {
      "party": "NDC",
      "name": "Johnson Lawrence Adeniyi Oladipupo"
     },
     {
      "party": "PDP",
      "name": "Dakova-Vaughan Kolawole David"
     }
    ]
   },
   {
    "district": "East",
    "candidates": [
     {
      "party": "APC",
      "name": "Abiru Adetokunbo Mukhail",
      "note": "Serving senator"
     },
     {
      "party": "ADC",
      "name": "Moshood Babatunde Olanrewaju"
     },
     {
      "party": "NDC",
      "name": "Adebanjo Adeola Damilola"
     },
     {
      "party": "PDP",
      "name": "Adeniji Victorin"
     }
    ]
   },
   {
    "district": "West",
    "candidates": [
     {
      "party": "APC",
      "name": "Adebule Idiat Oluranti",
      "note": "Former deputy governor of Lagos"
     },
     {
      "party": "ADC",
      "name": "Bello Owolabi Hafis"
     },
     {
      "party": "NDC",
      "name": "Salvador Adegoke Moshood"
     },
     {
      "party": "PDP",
      "name": "Phillips Adebiyi Abiodun"
     }
    ]
   }
  ]
 },
 {
  "slug": "nasarawa",
  "state": "Nasarawa",
  "zone": "North Central",
  "districts": [
   {
    "district": "North",
    "candidates": [
     {
      "party": "APC",
      "name": "Sule Abdullahi",
      "note": "Serving governor of Nasarawa"
     },
     {
      "party": "ADC",
      "name": "Victor Affiku Tsaku"
     },
     {
      "party": "NDC",
      "name": "Danladi James"
     },
     {
      "party": "PDP",
      "name": "Madaki Benbella Anthony"
     }
    ]
   },
   {
    "district": "West",
    "candidates": [
     {
      "party": "APC",
      "name": "Haruna Dauda"
     },
     {
      "party": "ADC",
      "name": "Umar Musa Galadima"
     },
     {
      "party": "NDC",
      "name": "Adamu Auta Umar Farouq"
     },
     {
      "party": "PDP",
      "name": "Kaura Danlami Kefas"
     }
    ]
   },
   {
    "district": "South",
    "candidates": [
     {
      "party": "APC",
      "name": "Abdul Ibrahim Baba"
     },
     {
      "party": "ADC",
      "name": "Hassan Abubakar Nalaraba"
     },
     {
      "party": "NDC",
      "name": "Baba Ayinwulu"
     },
     {
      "party": "PDP",
      "name": "Agbo-Omeri Mike"
     }
    ]
   }
  ]
 },
 {
  "slug": "niger",
  "state": "Niger",
  "zone": "North Central",
  "districts": [
   {
    "district": "East",
    "candidates": [
     {
      "party": "APC",
      "name": "Musa Mohammed Sani",
      "note": "Serving senator"
     },
     {
      "party": "ADC",
      "name": "Ahmed Mohammed Mukhtar"
     },
     {
      "party": "NDC",
      "name": "Bawa John Agmada"
     },
     {
      "party": "PDP",
      "name": null
     }
    ]
   },
   {
    "district": "North",
    "candidates": [
     {
      "party": "APC",
      "name": "Bello Abubakar Sani"
     },
     {
      "party": "ADC",
      "name": "Abdullahi Shehu Mohammed"
     },
     {
      "party": "NDC",
      "name": "Bawa Joshua Nuhu"
     },
     {
      "party": "PDP",
      "name": "Abdullahi Yahaya"
     }
    ]
   },
   {
    "district": "South",
    "candidates": [
     {
      "party": "APC",
      "name": "Idris Mohammed Sani"
     },
     {
      "party": "ADC",
      "name": "Umar Danjuma Emimaru"
     },
     {
      "party": "NDC",
      "name": "Sadiq Mohammed Rabiu"
     },
     {
      "party": "PDP",
      "name": "Jiya Peter Ndalikali"
     }
    ]
   }
  ]
 },
 {
  "slug": "ogun",
  "state": "Ogun",
  "zone": "South West",
  "districts": [
   {
    "district": "Central",
    "candidates": [
     {
      "party": "APC",
      "name": "Salisu Shuaibu Afolabi"
     },
     {
      "party": "ADC",
      "name": "Samuel Oluwafemi Abiodun-Oni"
     },
     {
      "party": "NDC",
      "name": "George-Taylor Oluwadurotimi"
     },
     {
      "party": "PDP",
      "name": "Obasanjo Iyabo",
      "note": "Former senator; daughter of ex-President Obasanjo"
     }
    ]
   },
   {
    "district": "East",
    "candidates": [
     {
      "party": "APC",
      "name": "Abiodun Adedapo Olusegun",
      "note": "Serving governor of Ogun"
     },
     {
      "party": "ADC",
      "name": "Adebanjo Babatunde Olalekan"
     },
     {
      "party": "NDC",
      "name": "Shokoya Adewale Oluwasegun"
     },
     {
      "party": "PDP",
      "name": "Omotayo Oluwafemi Abdulhameed"
     }
    ]
   },
   {
    "district": "West",
    "candidates": [
     {
      "party": "APC",
      "name": "Ojugbele Jimo Olusola"
     },
     {
      "party": "ADC",
      "name": "Olanrewaju Abdul-Lateef Ajani"
     },
     {
      "party": "NDC",
      "name": "Abioro Itunu"
     },
     {
      "party": "PDP",
      "name": "Ogunola Babatunde"
     }
    ]
   }
  ]
 },
 {
  "slug": "ondo",
  "state": "Ondo",
  "zone": "South West",
  "districts": [
   {
    "district": "North",
    "candidates": [
     {
      "party": "APC",
      "name": "Ipinsagba Olajide Emmanuel",
      "note": "Serving senator"
     },
     {
      "party": "ADC",
      "name": "Foluso Mayowa Felix Adefemi"
     },
     {
      "party": "NDC",
      "name": "Daodu Babatunde Olumayokun"
     },
     {
      "party": "PDP",
      "name": "Adeneka Olateru Olagbegi"
     }
    ]
   },
   {
    "district": "Central",
    "candidates": [
     {
      "party": "APC",
      "name": "Adegbonmire Adeniyi Ayodele",
      "note": "Serving senator"
     },
     {
      "party": "ADC",
      "name": "Akinyelure Patrick Ayo"
     },
     {
      "party": "NDC",
      "name": "Falaiye Olugbenga Akinwale"
     },
     {
      "party": "PDP",
      "name": null
     }
    ]
   },
   {
    "district": "South",
    "candidates": [
     {
      "party": "APC",
      "name": "Kekemeke Duerimini Isaacs"
     },
     {
      "party": "ADC",
      "name": "Tofowomo Gbadamosi Tola"
     },
     {
      "party": "NDC",
      "name": "Nejo Myson Adeyemi"
     },
     {
      "party": "PDP",
      "name": "Oyerinmade Mathew Oye"
     }
    ]
   }
  ]
 },
 {
  "slug": "osun",
  "state": "Osun",
  "zone": "South West",
  "districts": [
   {
    "district": "Central",
    "candidates": [
     {
      "party": "APC",
      "name": "Adegoke Rasheed Adekunle"
     },
     {
      "party": "ADC",
      "name": "Olaoye Akeem"
     },
     {
      "party": "NDC",
      "name": "Oduyemi Morenikeji Nathaniel"
     },
     {
      "party": "PDP",
      "name": "Fadeyi Olubiyi Oluwole"
     },
     {
      "party": "Accord",
      "name": "Ganiyu Ayobami Olaoluwa"
     }
    ]
   },
   {
    "district": "East",
    "candidates": [
     {
      "party": "APC",
      "name": "Fadahunsi Francis Adenigba",
      "note": "Serving senator"
     },
     {
      "party": "ADC",
      "name": "Babatunde Olaniyi Loye"
     },
     {
      "party": "NDC",
      "name": "Derin-Ologbenla Charles Adewale"
     },
     {
      "party": "PDP",
      "name": null
     },
     {
      "party": "Accord",
      "name": "Fadipe Ibukun Isola"
     }
    ]
   },
   {
    "district": "West",
    "candidates": [
     {
      "party": "APC",
      "name": "Ogunbiyi Akinade Akanmu"
     },
     {
      "party": "ADC",
      "name": "Oriolowo Adelere"
     },
     {
      "party": "NDC",
      "name": "Ayoola Alaba"
     },
     {
      "party": "PDP",
      "name": null
     },
     {
      "party": "Accord",
      "name": "Oyewumi Kamorudeen Olalere",
      "note": "Serving senator; Senate Deputy Minority Leader (Lere Oyewumi)"
     }
    ]
   }
  ]
 },
 {
  "slug": "oyo",
  "state": "Oyo",
  "zone": "South West",
  "districts": [
   {
    "district": "Central",
    "candidates": [
     {
      "party": "APC",
      "name": "Akintunde Yunus Abiodun"
     },
     {
      "party": "ADC",
      "name": "Kamil Akinlabi"
     },
     {
      "party": "NDC",
      "name": "Salawu Akeem"
     },
     {
      "party": "PDP",
      "name": "Olunloyo Ayobami Akinyode"
     }
    ]
   },
   {
    "district": "North",
    "candidates": [
     {
      "party": "APC",
      "name": "Ogunesan Hannah Olawumi"
     },
     {
      "party": "ADC",
      "name": "Agoro Lanre Adehirah"
     },
     {
      "party": "NDC",
      "name": "Ojekunle Abigail Olanike"
     },
     {
      "party": "PDP",
      "name": "Adeoye Beulah Olufemi Ayodeji"
     }
    ]
   },
   {
    "district": "South",
    "candidates": [
     {
      "party": "APC",
      "name": "Oseni Abasi Aderemi"
     },
     {
      "party": "ADC",
      "name": "Lukman Adeola Adetunji"
     },
     {
      "party": "NDC",
      "name": "Abdulateef Gbolagade"
     },
     {
      "party": "PDP",
      "name": "Adeleke Kehinde Saheed"
     }
    ]
   }
  ]
 },
 {
  "slug": "plateau",
  "state": "Plateau",
  "zone": "North Central",
  "districts": [
   {
    "district": "North",
    "candidates": [
     {
      "party": "APC",
      "name": "Mwadkwon Simon Davou"
     },
     {
      "party": "ADC",
      "name": "Rose Bitrus Mwanti"
     },
     {
      "party": "NDC",
      "name": "Bature Musa Jonathan"
     },
     {
      "party": "PDP",
      "name": "Gwottson Dalyop"
     }
    ]
   },
   {
    "district": "Central",
    "candidates": [
     {
      "party": "APC",
      "name": "Kasuwa Bitrus David"
     },
     {
      "party": "ADC",
      "name": "Yusuf Bello"
     },
     {
      "party": "NDC",
      "name": "Yusuf Ishaku"
     },
     {
      "party": "PDP",
      "name": "Goliath Timothy"
     }
    ]
   },
   {
    "district": "South",
    "candidates": [
     {
      "party": "APC",
      "name": "Lalong Simon Bako",
      "note": "Serving senator; former governor of Plateau"
     },
     {
      "party": "ADC",
      "name": "Solomon Selcap Dalung",
      "note": "Former Minister of Youth and Sports"
     },
     {
      "party": "NDC",
      "name": "Kefas Peter Kefas Dandam"
     },
     {
      "party": "PDP",
      "name": "Shekarau Johnbull"
     }
    ]
   }
  ]
 },
 {
  "slug": "rivers",
  "state": "Rivers",
  "zone": "South South",
  "districts": [
   {
    "district": "East",
    "candidates": [
     {
      "party": "APC",
      "name": "Onyesoh Allwell Iheacho"
     },
     {
      "party": "ADC",
      "name": "Agwor Samuel Ndubuisi"
     },
     {
      "party": "NDC",
      "name": "Okwuwolu Wolu Ekelechi Benjamin"
     },
     {
      "party": "PDP",
      "name": "Anele Akor Wisdom"
     }
    ]
   },
   {
    "district": "South-East",
    "candidates": [
     {
      "party": "APC",
      "name": "Osarosaka Ebenezer Erewari"
     },
     {
      "party": "ADC",
      "name": "Ikuru Tele Betram"
     },
     {
      "party": "NDC",
      "name": "Abiante Awaji-Inombek"
     },
     {
      "party": "PDP",
      "name": "Nwogu Olaka"
     }
    ]
   },
   {
    "district": "West",
    "candidates": [
     {
      "party": "APC",
      "name": "Obuah Amechi Felix"
     },
     {
      "party": "ADC",
      "name": "Otto Josiah"
     },
     {
      "party": "NDC",
      "name": "Ogbobula Isaac"
     },
     {
      "party": "PDP",
      "name": "Job Vincent"
     }
    ]
   }
  ]
 },
 {
  "slug": "sokoto",
  "state": "Sokoto",
  "zone": "North West",
  "districts": [
   {
    "district": "North",
    "candidates": [
     {
      "party": "APC",
      "name": "Wamakko Aliyu Magatakarda",
      "note": "Serving senator; former governor of Sokoto"
     },
     {
      "party": "ADC",
      "name": "Maishinko Mani Katami"
     },
     {
      "party": "NDC",
      "name": "Abubakar Mainasara Sani"
     },
     {
      "party": "PDP",
      "name": "Maccido Ahmed"
     }
    ]
   },
   {
    "district": "East",
    "candidates": [
     {
      "party": "APC",
      "name": "Tukur Muhammad"
     },
     {
      "party": "ADC",
      "name": "Hassan Muhammad"
     },
     {
      "party": "NDC",
      "name": "Ummar Maisalati"
     },
     {
      "party": "PDP",
      "name": "Umar Abubakar"
     }
    ]
   },
   {
    "district": "South",
    "candidates": [
     {
      "party": "APC",
      "name": "Abdullahi Ibrahim Danbaba"
     },
     {
      "party": "ADC",
      "name": "Yabo Faruk Malami"
     },
     {
      "party": "NDC",
      "name": "Tanimu Bodinga"
     },
     {
      "party": "PDP",
      "name": "Yusuf Dahiru"
     }
    ]
   }
  ]
 },
 {
  "slug": "taraba",
  "state": "Taraba",
  "zone": "North East",
  "districts": [
   {
    "district": "North",
    "candidates": [
     {
      "party": "APC",
      "name": "Lau Shuaibu Isa"
     },
     {
      "party": "ADC",
      "name": "Maigari Kasimu Bello"
     },
     {
      "party": "NDC",
      "name": "Bandawa Anfani"
     },
     {
      "party": "PDP",
      "name": "Bubajoda Hilkiah"
     }
    ]
   },
   {
    "district": "Central",
    "candidates": [
     {
      "party": "APC",
      "name": "Manu Haruna"
     },
     {
      "party": "ADC",
      "name": "Ahmadu Benni Umaru Salim"
     },
     {
      "party": "NDC",
      "name": "Nyan-Ganji Gilbert Gills"
     },
     {
      "party": "PDP",
      "name": "Iliyasu Goje"
     }
    ]
   },
   {
    "district": "South",
    "candidates": [
     {
      "party": "APC",
      "name": "Aliyu Yusuf"
     },
     {
      "party": "ADC",
      "name": "Afiniki Yarima"
     },
     {
      "party": "NDC",
      "name": "Ezekiel Yakubu Ambo"
     },
     {
      "party": "PDP",
      "name": "Istifanus Musa"
     }
    ]
   }
  ]
 },
 {
  "slug": "yobe",
  "state": "Yobe",
  "zone": "North East",
  "districts": [
   {
    "district": "North",
    "candidates": [
     {
      "party": "APC",
      "name": "Lawan Ahmad Ibrahim",
      "note": "Serving senator; former Senate President"
     },
     {
      "party": "ADC",
      "name": "Imamuddeen Ahmad Abubakar Talba"
     },
     {
      "party": "NDC",
      "name": null
     },
     {
      "party": "PDP",
      "name": "Abubakar Chigari"
     }
    ]
   },
   {
    "district": "East",
    "candidates": [
     {
      "party": "APC",
      "name": "Buni Mai Mala",
      "note": "Serving governor of Yobe"
     },
     {
      "party": "ADC",
      "name": "Kale Kawu"
     },
     {
      "party": "NDC",
      "name": null
     },
     {
      "party": "PDP",
      "name": "Mustapha Maigoro"
     }
    ]
   },
   {
    "district": "South",
    "candidates": [
     {
      "party": "APC",
      "name": "Bomai Ibrahim Mohammed",
      "note": "Serving senator"
     },
     {
      "party": "ADC",
      "name": "Gambo Jajere Baba"
     },
     {
      "party": "NDC",
      "name": "Hassan Mohammed"
     },
     {
      "party": "PDP",
      "name": "Hamma Ibrahim Barde"
     }
    ]
   }
  ]
 },
 {
  "slug": "zamfara",
  "state": "Zamfara",
  "zone": "North West",
  "districts": [
   {
    "district": "North",
    "candidates": [
     {
      "party": "APC",
      "name": "Sahabi Ya'u",
      "note": "Serving senator"
     },
     {
      "party": "ADC",
      "name": "Shehu Rafi"
     },
     {
      "party": "NDC",
      "name": "Nasiru Garba"
     },
     {
      "party": "PDP",
      "name": "Musa Hanafi Moriki"
     }
    ]
   },
   {
    "district": "Central",
    "candidates": [
     {
      "party": "APC",
      "name": "Bilbis Ikra Aliyu"
     },
     {
      "party": "ADC",
      "name": "Abubakar Atiku Sale"
     },
     {
      "party": "NDC",
      "name": "Ibrahim Sanusi"
     },
     {
      "party": "PDP",
      "name": "Bala Sanusi"
     }
    ]
   },
   {
    "district": "West",
    "candidates": [
     {
      "party": "APC",
      "name": "Abdulaziz Yari",
      "note": "Serving senator; former governor of Zamfara"
     },
     {
      "party": "ADC",
      "name": "Ibrahim Mikailu Barau"
     },
     {
      "party": "NDC",
      "name": "Abdullahi Hassan Anka"
     },
     {
      "party": "PDP",
      "name": "Lawal Faru"
     }
    ]
   }
  ]
 }
];
