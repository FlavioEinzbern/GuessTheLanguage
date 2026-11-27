/**
 * ============================================================================
 * WORLD MUSIC CATALOG (75 Country/Language Buckets • 205 Songs • 52 Languages • 67 Territories)
 * ============================================================================
 * Generated & maintained automatically by `.github/scripts/music_pipeline.py`:
 *  - Candidates discovered by Country + Language via MusicBrainz
 *  - Lyrics verified >= 80% single-language via LRCLIB + Lingua
 *  - Vocal `segments` auto-calculated from .lrc timestamps (or safe plainLyrics fallback)
 *  - Embeddability verified via yt-dlp + YouTube oEmbed + /embed page check
 */

const WORLD_MUSIC_CATALOG = [
  {
    "id": "music_es_es",
    "countryCode": "ES",
    "countryName": "Spain",
    "countryNative": "España",
    "flag": "🇪🇸",
    "region": "Europe",
    "langCode": "es",
    "langName": "Spanish",
    "langNative": "Español",
    "family": "Romance",
    "broadcaster": "Spain Music (Spanish)",
    "channelId": null,
    "videos": [
      {
        "id": "J9J-nKwU3bs",
        "title": "Julio Iglesias — Sin Excusas Ni Rodeos",
        "artist": "Julio Iglesias",
        "songTitle": "Sin Excusas Ni Rodeos",
        "purity": 1.0,
        "segments": [
          [
            49,
            118
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "g3sXU3iwW3s",
        "title": "Julio Iglesias — Goodbye amore mio",
        "artist": "Julio Iglesias",
        "songTitle": "Goodbye amore mio",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "gKLaH11GY5s",
        "title": "Camarón con Paco de Lucía y «Tomatito» — Gitana te quiero",
        "artist": "Camarón con Paco de Lucía y «Tomatito»",
        "songTitle": "Gitana te quiero",
        "purity": 1.0,
        "segments": [
          [
            73,
            107
          ],
          [
            135,
            156
          ],
          [
            164,
            204
          ]
        ],
        "lyricsSource": "lrc"
      }
    ]
  },
  {
    "id": "music_mx_es",
    "countryCode": "MX",
    "countryName": "Mexico",
    "countryNative": "México",
    "flag": "🇲🇽",
    "region": "Americas",
    "langCode": "es",
    "langName": "Spanish",
    "langNative": "Español",
    "family": "Romance",
    "broadcaster": "Mexico Music (Spanish)",
    "channelId": null,
    "videos": [
      {
        "id": "-VRLMvP2SWQ",
        "title": "Vicente Fernández — El Potro Lobo Gateado",
        "artist": "Vicente Fernández",
        "songTitle": "El Potro Lobo Gateado",
        "purity": 1.0,
        "segments": [
          [
            11,
            78
          ],
          [
            90,
            156
          ],
          [
            168,
            234
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "oK0CU7tDZkQ",
        "title": "Vicente Fernández — Caballo alazan lucero",
        "artist": "Vicente Fernández",
        "songTitle": "Caballo alazan lucero",
        "purity": 1.0,
        "segments": [
          [
            12,
            65
          ],
          [
            76,
            129
          ],
          [
            140,
            193
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "zLDnkp0xSC8",
        "title": "Pedro Infante — Enamorada",
        "artist": "Pedro Infante",
        "songTitle": "Enamorada",
        "purity": 0.87,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      }
    ]
  },
  {
    "id": "music_ar_es",
    "countryCode": "AR",
    "countryName": "Argentina",
    "countryNative": "Argentina",
    "flag": "🇦🇷",
    "region": "Americas",
    "langCode": "es",
    "langName": "Spanish",
    "langNative": "Español",
    "family": "Romance",
    "broadcaster": "Argentina Music (Spanish)",
    "channelId": null,
    "videos": [
      {
        "id": "qKFEOl-WcKg",
        "title": "Astor Piazzolla — Chiquilin De Bachin",
        "artist": "Astor Piazzolla",
        "songTitle": "Chiquilin De Bachin",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "CKxglIoHG0M",
        "title": "Astor Piazzolla — Yo Soy María",
        "artist": "Astor Piazzolla",
        "songTitle": "Yo Soy María",
        "purity": 0.94,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "XsQYYu0_6DY",
        "title": "Carlos Gardel — Carnaval",
        "artist": "Carlos Gardel",
        "songTitle": "Carnaval",
        "purity": 0.93,
        "segments": [
          [
            14,
            130
          ]
        ],
        "lyricsSource": "lrc"
      }
    ]
  },
  {
    "id": "music_co_es",
    "countryCode": "CO",
    "countryName": "Colombia",
    "countryNative": "Colombia",
    "flag": "🇨🇴",
    "region": "Americas",
    "langCode": "es",
    "langName": "Spanish",
    "langNative": "Español",
    "family": "Romance",
    "broadcaster": "Colombia Music (Spanish)",
    "channelId": null,
    "videos": [
      {
        "id": "a0AvkwvFZPM",
        "title": "Consuelo Velázquez — Bésame Mucho",
        "artist": "Consuelo Velázquez",
        "songTitle": "Bésame Mucho",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "BpAXzTpANNw",
        "title": "Tito Puente — Oye Como Va",
        "artist": "Tito Puente",
        "songTitle": "Oye Como Va",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "3f9A7Kl4vPU",
        "title": "Violeta Parra — Gracias a la vida",
        "artist": "Violeta Parra",
        "songTitle": "Gracias a la vida",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      }
    ]
  },
  {
    "id": "music_cl_es",
    "countryCode": "CL",
    "countryName": "Chile",
    "countryNative": "Chile",
    "flag": "🇨🇱",
    "region": "Americas",
    "langCode": "es",
    "langName": "Spanish",
    "langNative": "Español",
    "family": "Romance",
    "broadcaster": "Chile Music (Spanish)",
    "channelId": null,
    "videos": [
      {
        "id": "Ib91zSyvLQk",
        "title": "Inti‐Illimani — Quererte morena a muerte",
        "artist": "Inti‐Illimani",
        "songTitle": "Quererte morena a muerte",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "h0g3dIoEZOo",
        "title": "Victor Jara — Ni Chicha Ni Limoná",
        "artist": "Victor Jara",
        "songTitle": "Ni Chicha Ni Limoná",
        "purity": 0.95,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "Ty8GTJDeutk",
        "title": "Violeta Parra — Amigos Tengo Por Cientos",
        "artist": "Violeta Parra",
        "songTitle": "Amigos Tengo Por Cientos",
        "purity": 0.96,
        "segments": [
          [
            9,
            36
          ],
          [
            46,
            75
          ],
          [
            84,
            113
          ],
          [
            121,
            149
          ]
        ],
        "lyricsSource": "lrc"
      }
    ]
  },
  {
    "id": "music_uy_es",
    "countryCode": "UY",
    "countryName": "Uruguay",
    "countryNative": "Uruguay",
    "flag": "🇺🇾",
    "region": "Americas",
    "langCode": "es",
    "langName": "Spanish",
    "langNative": "Español",
    "family": "Romance",
    "broadcaster": "Uruguay Music (Spanish)",
    "channelId": null,
    "videos": [
      {
        "id": "i_Ezak620Z8",
        "title": "Leo Maslíah — Canción de cuna marginal",
        "artist": "Leo Maslíah",
        "songTitle": "Canción de cuna marginal",
        "purity": 0.85,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "XJCB2FXNJ48",
        "title": "Jorge Drexler — La Luna De Espejos",
        "artist": "Jorge Drexler",
        "songTitle": "La Luna De Espejos",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "Ii2Oxmwj4UE",
        "title": "Jaime Roos — Por amor al arte",
        "artist": "Jaime Roos",
        "songTitle": "Por amor al arte",
        "purity": 1.0,
        "segments": [
          [
            8,
            64
          ],
          [
            72,
            127
          ],
          [
            151,
            203
          ]
        ],
        "lyricsSource": "lrc"
      }
    ]
  },
  {
    "id": "music_ve_es",
    "countryCode": "VE",
    "countryName": "Venezuela",
    "countryNative": "Venezuela",
    "flag": "🇻🇪",
    "region": "Americas",
    "langCode": "es",
    "langName": "Spanish",
    "langNative": "Español",
    "family": "Romance",
    "broadcaster": "Venezuela Music (Spanish)",
    "channelId": null,
    "videos": [
      {
        "id": "e2176bBuQ80",
        "title": "Oscar D'Leon — La Sitiera",
        "artist": "Oscar D'Leon",
        "songTitle": "La Sitiera",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "v26kxTv1X94",
        "title": "Billo's Caracas Boys — Evocación",
        "artist": "Billo's Caracas Boys",
        "songTitle": "Evocación",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "0KohHKi3kDw",
        "title": "Franco de Vita — Un Extraño en mi Bañera",
        "artist": "Franco de Vita",
        "songTitle": "Un Extraño en mi Bañera",
        "purity": 1.0,
        "segments": [
          [
            8,
            68
          ],
          [
            79,
            185
          ]
        ],
        "lyricsSource": "lrc"
      }
    ]
  },
  {
    "id": "music_cu_es",
    "countryCode": "CU",
    "countryName": "Cuba",
    "countryNative": "Cuba",
    "flag": "🇨🇺",
    "region": "Americas",
    "langCode": "es",
    "langName": "Spanish",
    "langNative": "Español",
    "family": "Romance",
    "broadcaster": "Cuba Music (Spanish)",
    "channelId": null,
    "videos": [
      {
        "id": "qOChQuubAVI",
        "title": "Celia Cruz — El lleva y trae",
        "artist": "Celia Cruz",
        "songTitle": "El lleva y trae",
        "purity": 0.95,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "6z-rDgGFmas",
        "title": "Compay Segundo — Pasaje para Holguín",
        "artist": "Compay Segundo",
        "songTitle": "Pasaje para Holguín",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "5m6dI5b0Qps",
        "title": "Silvio Rodríguez — Te Doy una Canción",
        "artist": "Silvio Rodríguez",
        "songTitle": "Te Doy una Canción",
        "purity": 1.0,
        "segments": [
          [
            6,
            79
          ],
          [
            92,
            173
          ]
        ],
        "lyricsSource": "lrc"
      }
    ]
  },
  {
    "id": "music_pr_es",
    "countryCode": "PR",
    "countryName": "Puerto Rico",
    "countryNative": "Puerto Rico",
    "flag": "🇵🇷",
    "region": "Americas",
    "langCode": "es",
    "langName": "Spanish",
    "langNative": "Español",
    "family": "Romance",
    "broadcaster": "Puerto Rico Music (Spanish)",
    "channelId": null,
    "videos": [
      {
        "id": "vprTrwK-9qc",
        "title": "Daddy Yankee — Sigan Brincando (37)",
        "artist": "Daddy Yankee",
        "songTitle": "Sigan Brincando (37)",
        "purity": 0.96,
        "segments": [
          [
            1,
            88
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "Nj9Eg7hfwe4",
        "title": "El Gran Combo de Puerto Rico — Los tenis",
        "artist": "El Gran Combo de Puerto Rico",
        "songTitle": "Los tenis",
        "purity": 0.87,
        "segments": [
          [
            29,
            65
          ],
          [
            72,
            128
          ],
          [
            220,
            290
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "XCVsliz45rk",
        "title": "Don Omar — Pasto y Pelea",
        "artist": "Don Omar",
        "songTitle": "Pasto y Pelea",
        "purity": 0.9,
        "segments": [
          [
            1,
            169
          ]
        ],
        "lyricsSource": "lrc"
      }
    ]
  },
  {
    "id": "music_br_pt",
    "countryCode": "BR",
    "countryName": "Brazil",
    "countryNative": "Brasil",
    "flag": "🇧🇷",
    "region": "Americas",
    "langCode": "pt",
    "langName": "Portuguese",
    "langNative": "Português",
    "family": "Romance",
    "broadcaster": "Brazil Music (Portuguese)",
    "channelId": null,
    "videos": [
      {
        "id": "MYlsPcXDcCE",
        "title": "Gilberto Gil — Nossa Gente (Avisa Lá)",
        "artist": "Gilberto Gil",
        "songTitle": "Nossa Gente (Avisa Lá)",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "2uUpwqVkaqI",
        "title": "Ivete Sangalo, Gilberto Gil & Caetano Veloso — A luz de Tieta",
        "artist": "Ivete Sangalo, Gilberto Gil & Caetano Veloso",
        "songTitle": "A luz de Tieta",
        "purity": 0.84,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "Ruattga3j38",
        "title": "Antônio Carlos Jobim — Retrato Em Branco e Preto",
        "artist": "Antônio Carlos Jobim",
        "songTitle": "Retrato Em Branco e Preto",
        "purity": 1.0,
        "segments": [
          [
            8,
            73
          ]
        ],
        "lyricsSource": "lrc"
      }
    ]
  },
  {
    "id": "music_pt_pt",
    "countryCode": "PT",
    "countryName": "Portugal",
    "countryNative": "Portugal",
    "flag": "🇵🇹",
    "region": "Europe",
    "langCode": "pt",
    "langName": "Portuguese",
    "langNative": "Português",
    "family": "Romance",
    "broadcaster": "Portugal Music (Portuguese)",
    "channelId": null,
    "videos": [
      {
        "id": "nX7oQjRPeiI",
        "title": "Amália Rodrigues — Coimbra",
        "artist": "Amália Rodrigues",
        "songTitle": "Coimbra",
        "purity": 1.0,
        "segments": [
          [
            8,
            107
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "7eQonTKzb-8",
        "title": "Amália Rodrigues — Amália",
        "artist": "Amália Rodrigues",
        "songTitle": "Amália",
        "purity": 1.0,
        "segments": [
          [
            13,
            80
          ],
          [
            90,
            122
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "YuCBZ0uOSkA",
        "title": "Moonspell — Em nome do medo",
        "artist": "Moonspell",
        "songTitle": "Em nome do medo",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      }
    ]
  },
  {
    "id": "music_ao_pt",
    "countryCode": "AO",
    "countryName": "Angola",
    "countryNative": "Angola",
    "flag": "🇦🇴",
    "region": "Africa",
    "langCode": "pt",
    "langName": "Portuguese",
    "langNative": "Português",
    "family": "Romance",
    "broadcaster": "Angola Music (Portuguese)",
    "channelId": null,
    "videos": [
      {
        "id": "E46pl9rUDus",
        "title": "Alexandre Pires feat. Yola Araújo e Anselmo Ralph — A Deus eu peço",
        "artist": "Alexandre Pires feat. Yola Araújo e Anselmo Ralph",
        "songTitle": "A Deus eu peço",
        "purity": 1.0,
        "segments": [
          [
            21,
            99
          ],
          [
            112,
            174
          ],
          [
            190,
            208
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "8evtGlTi1dI",
        "title": "Duo Ouro Negro — Maria Rita",
        "artist": "Duo Ouro Negro",
        "songTitle": "Maria Rita",
        "purity": 0.89,
        "segments": [
          [
            15,
            103
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "LvVbIM96BNA",
        "title": "Matias Damásio — Sol e Lua",
        "artist": "Matias Damásio",
        "songTitle": "Sol e Lua",
        "purity": 0.82,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      }
    ]
  },
  {
    "id": "music_gb_en",
    "countryCode": "GB",
    "countryName": "United Kingdom",
    "countryNative": "United Kingdom",
    "flag": "🇬🇧",
    "region": "Europe",
    "langCode": "en",
    "langName": "English",
    "langNative": "English",
    "family": "Germanic",
    "broadcaster": "United Kingdom Music (English)",
    "channelId": null,
    "videos": [
      {
        "id": "Sn9v5m2nad4",
        "title": "The Beatles — Dig a Pony",
        "artist": "The Beatles",
        "songTitle": "Dig a Pony",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "kZnHavrD4vQ",
        "title": "Led Zeppelin — Bring It on Home - Rough Mix",
        "artist": "Led Zeppelin",
        "songTitle": "Bring It on Home - Rough Mix",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "Fna56a_r41s",
        "title": "Queen — I Was Born To Love You",
        "artist": "Queen",
        "songTitle": "I Was Born To Love You",
        "purity": 1.0,
        "segments": [
          [
            11,
            98
          ],
          [
            103,
            126
          ],
          [
            132,
            156
          ],
          [
            181,
            225
          ]
        ],
        "lyricsSource": "lrc"
      }
    ]
  },
  {
    "id": "music_us_en",
    "countryCode": "US",
    "countryName": "United States",
    "countryNative": "United States",
    "flag": "🇺🇸",
    "region": "Americas",
    "langCode": "en",
    "langName": "English",
    "langNative": "English",
    "family": "Germanic",
    "broadcaster": "United States Music (English)",
    "channelId": null,
    "videos": [
      {
        "id": "RIyNJHwfmak",
        "title": "Elvis Presley — Blue Moon of Kentucky",
        "artist": "Elvis Presley",
        "songTitle": "Blue Moon of Kentucky",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "SN1ACh8lzHg",
        "title": "Bob Dylan — Train of Love",
        "artist": "Bob Dylan",
        "songTitle": "Train of Love",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "P9i_2uiM4oE",
        "title": "Pearl Jam — Evacuation",
        "artist": "Pearl Jam",
        "songTitle": "Evacuation",
        "purity": 1.0,
        "segments": [
          [
            9,
            169
          ]
        ],
        "lyricsSource": "lrc"
      }
    ]
  },
  {
    "id": "music_au_en",
    "countryCode": "AU",
    "countryName": "Australia",
    "countryNative": "Australia",
    "flag": "🇦🇺",
    "region": "Oceania",
    "langCode": "en",
    "langName": "English",
    "langNative": "English",
    "family": "Germanic",
    "broadcaster": "Australia Music (English)",
    "channelId": null,
    "videos": [
      {
        "id": "3zy2pBoTuOQ",
        "title": "AC/DC — That's the Way I Wanna Rock 'N' Roll",
        "artist": "AC/DC",
        "songTitle": "That's the Way I Wanna Rock 'N' Roll",
        "purity": 0.9,
        "segments": [
          [
            28,
            119
          ],
          [
            140,
            210
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "OvJrGKKAZhM",
        "title": "Kylie Minogue — Keep on Pumpin' It (Astral Flight mix)",
        "artist": "Kylie Minogue",
        "songTitle": "Keep on Pumpin' It (Astral Flight mix)",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "SFLqzxHpr3g",
        "title": "King Gizzard & The Lizard Wizard — God Is Calling Me Back Home",
        "artist": "King Gizzard & The Lizard Wizard",
        "songTitle": "God Is Calling Me Back Home",
        "purity": 1.0,
        "segments": [
          [
            10,
            64
          ],
          [
            85,
            111
          ],
          [
            172,
            235
          ]
        ],
        "lyricsSource": "lrc"
      }
    ]
  },
  {
    "id": "music_ca_en",
    "countryCode": "CA",
    "countryName": "Canada",
    "countryNative": "Canada",
    "flag": "🇨🇦",
    "region": "Americas",
    "langCode": "en",
    "langName": "English",
    "langNative": "English",
    "family": "Germanic",
    "broadcaster": "Canada Music (English)",
    "channelId": null,
    "videos": [
      {
        "id": "c7eB7Wns1-M",
        "title": "Neil Young — Act Of Love",
        "artist": "Neil Young",
        "songTitle": "Act Of Love",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "7ueU7HCB26Q",
        "title": "Rush — The Seeker",
        "artist": "Rush",
        "songTitle": "The Seeker",
        "purity": 1.0,
        "segments": [
          [
            17,
            77
          ],
          [
            83,
            103
          ],
          [
            128,
            188
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "9f06QZCVUHg",
        "title": "Bryan Adams — It Ain't Over Yet",
        "artist": "Bryan Adams",
        "songTitle": "It Ain't Over Yet",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      }
    ]
  },
  {
    "id": "music_ie_en",
    "countryCode": "IE",
    "countryName": "Ireland",
    "countryNative": "Éire / Ireland",
    "flag": "🇮🇪",
    "region": "Europe",
    "langCode": "en",
    "langName": "English",
    "langNative": "English",
    "family": "Germanic",
    "broadcaster": "Ireland Music (English)",
    "channelId": null,
    "videos": [
      {
        "id": "p3nXku80y2Y",
        "title": "The Dubliners — My Love Is In America",
        "artist": "The Dubliners",
        "songTitle": "My Love Is In America",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "wIE5wwvicew",
        "title": "Thin Lizzy — The Boys Are Back In Town",
        "artist": "Thin Lizzy",
        "songTitle": "The Boys Are Back In Town",
        "purity": 1.0,
        "segments": [
          [
            24,
            66
          ],
          [
            78,
            120
          ],
          [
            156,
            182
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "_KjY9bdkTPw",
        "title": "The Cranberries — Still Can’t…",
        "artist": "The Cranberries",
        "songTitle": "Still Can’t…",
        "purity": 1.0,
        "segments": [
          [
            27,
            107
          ],
          [
            125,
            163
          ]
        ],
        "lyricsSource": "lrc"
      }
    ]
  },
  {
    "id": "music_nz_en",
    "countryCode": "NZ",
    "countryName": "New Zealand",
    "countryNative": "Aotearoa / New Zealand",
    "flag": "🇳🇿",
    "region": "Oceania",
    "langCode": "en",
    "langName": "English",
    "langNative": "English",
    "family": "Germanic",
    "broadcaster": "New Zealand Music (English)",
    "channelId": null,
    "videos": [
      {
        "id": "cSGpLto1yxU",
        "title": "Split Enz — Hermit McDermitt",
        "artist": "Split Enz",
        "songTitle": "Hermit McDermitt",
        "purity": 0.91,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "olhfMikXYQs",
        "title": "Dragon — Young Years",
        "artist": "Dragon",
        "songTitle": "Young Years",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "RKPuk8YLVVQ",
        "title": "Bic Runga — Sway",
        "artist": "Bic Runga",
        "songTitle": "Sway",
        "purity": 1.0,
        "segments": [
          [
            10,
            168
          ],
          [
            181,
            253
          ]
        ],
        "lyricsSource": "lrc"
      }
    ]
  },
  {
    "id": "music_fr_fr",
    "countryCode": "FR",
    "countryName": "France",
    "countryNative": "France",
    "flag": "🇫🇷",
    "region": "Europe",
    "langCode": "fr",
    "langName": "French",
    "langNative": "Français",
    "family": "Romance",
    "broadcaster": "France Music (French)",
    "channelId": null,
    "videos": [
      {
        "id": "qJGOr-GLlyA",
        "title": "Johnny Hallyday — Laura",
        "artist": "Johnny Hallyday",
        "songTitle": "Laura",
        "purity": 0.89,
        "segments": [
          [
            42,
            80
          ],
          [
            86,
            105
          ],
          [
            111,
            165
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "rIAgHl6bCw0",
        "title": "Johnny Hallyday — Valise ou cercueil",
        "artist": "Johnny Hallyday",
        "songTitle": "Valise ou cercueil",
        "purity": 1.0,
        "segments": [
          [
            35,
            65
          ],
          [
            81,
            111
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "IwtcNhkRqAA",
        "title": "Johnny Hallyday — Tu es là",
        "artist": "Johnny Hallyday",
        "songTitle": "Tu es là",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      }
    ]
  },
  {
    "id": "music_ch_fr",
    "countryCode": "CH",
    "countryName": "Switzerland",
    "countryNative": "Schweiz / Suisse / Svizzera",
    "flag": "🇨🇭",
    "region": "Europe",
    "langCode": "fr",
    "langName": "French",
    "langNative": "Français",
    "family": "Romance",
    "broadcaster": "Switzerland Music (French)",
    "channelId": null,
    "videos": [
      {
        "id": "qr33XO5lWAI",
        "title": "Édith Piaf/Louiguy/Andrea Bocelli — La vie en rose",
        "artist": "Édith Piaf/Louiguy/Andrea Bocelli",
        "songTitle": "La vie en rose",
        "purity": 1.0,
        "segments": [
          [
            35,
            141
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "4ugJyyf1kKI",
        "title": "Jacques Prévert — Les feuilles mortes",
        "artist": "Jacques Prévert",
        "songTitle": "Les feuilles mortes",
        "purity": 1.0,
        "segments": [
          [
            2,
            49
          ],
          [
            72,
            109
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "e0esAGxzP6Y",
        "title": "Jacques Brel — Ne me quitte pas",
        "artist": "Jacques Brel",
        "songTitle": "Ne me quitte pas",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      }
    ]
  },
  {
    "id": "music_be_fr",
    "countryCode": "BE",
    "countryName": "Belgium",
    "countryNative": "België / Belgique",
    "flag": "🇧🇪",
    "region": "Europe",
    "langCode": "fr",
    "langName": "French",
    "langNative": "Français",
    "family": "Romance",
    "broadcaster": "Belgium Music (French)",
    "channelId": null,
    "videos": [
      {
        "id": "4REbp0s_G9w",
        "title": "Édith Piaf/Louiguy/Andrea Bocelli — La vie en rose",
        "artist": "Édith Piaf/Louiguy/Andrea Bocelli",
        "songTitle": "La vie en rose",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "4ugJyyf1kKI",
        "title": "Jacques Prévert — Les feuilles mortes",
        "artist": "Jacques Prévert",
        "songTitle": "Les feuilles mortes",
        "purity": 1.0,
        "segments": [
          [
            2,
            49
          ],
          [
            72,
            109
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "e0esAGxzP6Y",
        "title": "Jacques Brel — Ne me quitte pas",
        "artist": "Jacques Brel",
        "songTitle": "Ne me quitte pas",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      }
    ]
  },
  {
    "id": "music_ca_fr",
    "countryCode": "CA",
    "countryName": "Canada",
    "countryNative": "Canada",
    "flag": "🇨🇦",
    "region": "Americas",
    "langCode": "fr",
    "langName": "French",
    "langNative": "Français",
    "family": "Romance",
    "broadcaster": "Canada Music (French)",
    "channelId": null,
    "videos": [
      {
        "id": "4REbp0s_G9w",
        "title": "Édith Piaf/Louiguy/Andrea Bocelli — La vie en rose",
        "artist": "Édith Piaf/Louiguy/Andrea Bocelli",
        "songTitle": "La vie en rose",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "Xo1C6E7jbPw",
        "title": "Jacques Prévert — Les feuilles mortes",
        "artist": "Jacques Prévert",
        "songTitle": "Les feuilles mortes",
        "purity": 1.0,
        "segments": [
          [
            2,
            49
          ],
          [
            72,
            109
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "e0esAGxzP6Y",
        "title": "Jacques Brel — Ne me quitte pas",
        "artist": "Jacques Brel",
        "songTitle": "Ne me quitte pas",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      }
    ]
  },
  {
    "id": "music_it_it",
    "countryCode": "IT",
    "countryName": "Italy",
    "countryNative": "Italia",
    "flag": "🇮🇹",
    "region": "Europe",
    "langCode": "it",
    "langName": "Italian",
    "langNative": "Italiano",
    "family": "Romance",
    "broadcaster": "Italy Music (Italian)",
    "channelId": null,
    "videos": [
      {
        "id": "SWTNB5gRuXs",
        "title": "Ennio Morricone — Metti, una sera a cena (From 'Metti, una sera a cena')",
        "artist": "Ennio Morricone",
        "songTitle": "Metti, una sera a cena (From 'Metti, una sera a cena')",
        "purity": 1.0,
        "segments": [
          [
            11,
            58
          ],
          [
            143,
            167
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "nD4EeLNOmnc",
        "title": "Michael Spyres e Gioachino Rossini — Il Barbiere di Siviglia, Act I: \"Largo al factotum\" (Figaro)",
        "artist": "Michael Spyres e Gioachino Rossini",
        "songTitle": "Il Barbiere di Siviglia, Act I: \"Largo al factotum\" (Figaro)",
        "purity": 0.8,
        "segments": [
          [
            61,
            95
          ],
          [
            118,
            144
          ],
          [
            180,
            210
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "z7s_asPy6kE",
        "title": "Ennio Morricone — Metti, una sera a cena (From 'Metti, una sera a cena')",
        "artist": "Ennio Morricone",
        "songTitle": "Metti, una sera a cena (From 'Metti, una sera a cena')",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      }
    ]
  },
  {
    "id": "music_nl_nl",
    "countryCode": "NL",
    "countryName": "Netherlands",
    "countryNative": "Nederland",
    "flag": "🇳🇱",
    "region": "Europe",
    "langCode": "nl",
    "langName": "Dutch",
    "langNative": "Nederlands",
    "family": "Germanic",
    "broadcaster": "Netherlands Music (Dutch)",
    "channelId": null,
    "videos": [
      {
        "id": "SDw7YY3GPCM",
        "title": "Herman Van Veen — Fiets",
        "artist": "Herman Van Veen",
        "songTitle": "Fiets",
        "purity": 1.0,
        "segments": [
          [
            12,
            122
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "Cpc8trIuTXA",
        "title": "Kinderen voor Kinderen — 't Leven is best wel zwaar",
        "artist": "Kinderen voor Kinderen",
        "songTitle": "'t Leven is best wel zwaar",
        "purity": 0.96,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "CFDl-WQI54Y",
        "title": "Kinderen Voor Kinderen — Schipperskind",
        "artist": "Kinderen Voor Kinderen",
        "songTitle": "Schipperskind",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      }
    ]
  },
  {
    "id": "music_be_nl",
    "countryCode": "BE",
    "countryName": "Belgium",
    "countryNative": "België / Belgique",
    "flag": "🇧🇪",
    "region": "Europe",
    "langCode": "nl",
    "langName": "Dutch",
    "langNative": "Nederlands",
    "family": "Germanic",
    "broadcaster": "Belgium Music (Dutch)",
    "channelId": null,
    "videos": [
      {
        "id": "TSWbncWXpNw",
        "title": "Peter Koelewijn — Kom Van Dat Dak Af",
        "artist": "Peter Koelewijn",
        "songTitle": "Kom Van Dat Dak Af",
        "purity": 0.84,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "_eAWnWHH63M",
        "title": "Armand — Ben Ik Te Min",
        "artist": "Armand",
        "songTitle": "Ben Ik Te Min",
        "purity": 1.0,
        "segments": [
          [
            11,
            67
          ],
          [
            80,
            137
          ],
          [
            150,
            205
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "txSOYGZL87A",
        "title": "Bobbejaan Schoepen — Ik heb eerbied voor jouw grijze haren",
        "artist": "Bobbejaan Schoepen",
        "songTitle": "Ik heb eerbied voor jouw grijze haren",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      }
    ]
  },
  {
    "id": "music_ie_ga",
    "countryCode": "IE",
    "countryName": "Ireland",
    "countryNative": "Éire / Ireland",
    "flag": "🇮🇪",
    "region": "Europe",
    "langCode": "ga",
    "langName": "Irish",
    "langNative": "Gaeilge",
    "family": "Celtic",
    "broadcaster": "Ireland Music (Irish)",
    "channelId": null,
    "videos": [
      {
        "id": "rGwUpsyDJTk",
        "title": "Enya — The Celts",
        "artist": "Enya",
        "songTitle": "The Celts",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      }
    ]
  },
  {
    "id": "music_gb_cy",
    "countryCode": "GB",
    "countryName": "United Kingdom",
    "countryNative": "United Kingdom",
    "flag": "🇬🇧",
    "region": "Europe",
    "langCode": "cy",
    "langName": "Welsh",
    "langNative": "Cymraeg",
    "family": "Celtic",
    "broadcaster": "United Kingdom Music (Welsh)",
    "channelId": null,
    "videos": [
      {
        "id": "9dX7-wlhkyw",
        "title": "Dafydd Iwan — Yma O Hyd",
        "artist": "Dafydd Iwan",
        "songTitle": "Yma O Hyd",
        "purity": 1.0,
        "segments": [
          [
            13,
            255
          ]
        ],
        "lyricsSource": "lrc"
      }
    ]
  },
  {
    "id": "music_es_ca",
    "countryCode": "ES",
    "countryName": "Spain",
    "countryNative": "España",
    "flag": "🇪🇸",
    "region": "Europe",
    "langCode": "ca",
    "langName": "Catalan",
    "langNative": "Català",
    "family": "Romance",
    "broadcaster": "Spain Music (Catalan)",
    "channelId": null,
    "videos": [
      {
        "id": "v5OXfHMK7Go",
        "title": "Lluis Llach — L'estaca",
        "artist": "Lluis Llach",
        "songTitle": "L'estaca",
        "purity": 0.97,
        "segments": [
          [
            5,
            249
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "XsuAsjftkP4",
        "title": "Joan Manuel Serrat — El Meu Carrer",
        "artist": "Joan Manuel Serrat",
        "songTitle": "El Meu Carrer",
        "purity": 1.0,
        "segments": [
          [
            8,
            68
          ],
          [
            77,
            136
          ],
          [
            145,
            204
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "vzCmm3TJvdg",
        "title": "Raimon — Al Vent",
        "artist": "Raimon",
        "songTitle": "Al Vent",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 74,
        "lyricsSource": "plain"
      }
    ]
  },
  {
    "id": "music_es_eu",
    "countryCode": "ES",
    "countryName": "Spain",
    "countryNative": "España",
    "flag": "🇪🇸",
    "region": "Europe",
    "langCode": "eu",
    "langName": "Basque",
    "langNative": "Euskara",
    "family": "Isolate",
    "broadcaster": "Spain Music (Basque)",
    "channelId": null,
    "videos": [
      {
        "id": "ghGNyZo3oLA",
        "title": "Mikel Laboa — Txoria txori",
        "artist": "Mikel Laboa",
        "songTitle": "Txoria txori",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "ldW7KkDwwoI",
        "title": "Gontzal Mendibil eta Xeberri — Bagare",
        "artist": "Gontzal Mendibil eta Xeberri",
        "songTitle": "Bagare",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "H8-A9Tb1nTw",
        "title": "Benito Lertxundi — Urrundik heldu naiz",
        "artist": "Benito Lertxundi",
        "songTitle": "Urrundik heldu naiz",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      }
    ]
  },
  {
    "id": "music_es_gl",
    "countryCode": "ES",
    "countryName": "Spain",
    "countryNative": "España",
    "flag": "🇪🇸",
    "region": "Europe",
    "langCode": "gl",
    "langName": "Galician",
    "langNative": "Galego",
    "family": "Romance",
    "broadcaster": "Spain Music (Galician)",
    "channelId": null,
    "videos": [
      {
        "id": "7pB0fKhimBI",
        "title": "Julio Iglesias — Un Canto a Galicia",
        "artist": "Julio Iglesias",
        "songTitle": "Un Canto a Galicia",
        "purity": 1.0,
        "segments": [
          [
            24,
            196
          ],
          [
            223,
            251
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "_J5JiLXDaU0",
        "title": "Andrés Do Barro — San Anton",
        "artist": "Andrés Do Barro",
        "songTitle": "San Anton",
        "purity": 0.96,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "xn-emSddOYA",
        "title": "Andres Do Barro — Corpiño Xeitoso",
        "artist": "Andres Do Barro",
        "songTitle": "Corpiño Xeitoso",
        "purity": 0.94,
        "segments": [
          [
            15,
            71
          ],
          [
            93,
            149
          ]
        ],
        "lyricsSource": "lrc"
      }
    ]
  },
  {
    "id": "music_se_sv",
    "countryCode": "SE",
    "countryName": "Sweden",
    "countryNative": "Sverige",
    "flag": "🇸🇪",
    "region": "Europe",
    "langCode": "sv",
    "langName": "Swedish",
    "langNative": "Svenska",
    "family": "Germanic",
    "broadcaster": "Sweden Music (Swedish)",
    "channelId": null,
    "videos": [
      {
        "id": "X7GensFYtdY",
        "title": "Astrid Lindgren, Emil I Lönneberga — Bom sicka bom",
        "artist": "Astrid Lindgren, Emil I Lönneberga",
        "songTitle": "Bom sicka bom",
        "purity": 0.92,
        "segments": [
          [
            6,
            90
          ]
        ],
        "lyricsSource": "lrc"
      }
    ]
  },
  {
    "id": "music_no_no",
    "countryCode": "NO",
    "countryName": "Norway",
    "countryNative": "Norge",
    "flag": "🇳🇴",
    "region": "Europe",
    "langCode": "no",
    "langName": "Norwegian",
    "langNative": "Norsk",
    "family": "Germanic",
    "broadcaster": "Norway Music (Norwegian)",
    "channelId": null,
    "videos": [
      {
        "id": "bdIVmxUkCeI",
        "title": "Jo Nesbø — Håp",
        "artist": "Jo Nesbø",
        "songTitle": "Håp",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      }
    ]
  },
  {
    "id": "music_dk_da",
    "countryCode": "DK",
    "countryName": "Denmark",
    "countryNative": "Danmark",
    "flag": "🇩🇰",
    "region": "Europe",
    "langCode": "da",
    "langName": "Danish",
    "langNative": "Dansk",
    "family": "Germanic",
    "broadcaster": "Denmark Music (Danish)",
    "channelId": null,
    "videos": [
      {
        "id": "6FCZdQsmKX8",
        "title": "Shu•bi•dua — Gøj den gamle",
        "artist": "Shu•bi•dua",
        "songTitle": "Gøj den gamle",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "YnMzuE_uxXQ",
        "title": "Shu•bi•dua — Mig og så Harry",
        "artist": "Shu•bi•dua",
        "songTitle": "Mig og så Harry",
        "purity": 1.0,
        "segments": [
          [
            43,
            93
          ],
          [
            100,
            150
          ],
          [
            188,
            225
          ]
        ],
        "lyricsSource": "lrc"
      }
    ]
  },
  {
    "id": "music_fi_fi",
    "countryCode": "FI",
    "countryName": "Finland",
    "countryNative": "Suomi",
    "flag": "🇫🇮",
    "region": "Europe",
    "langCode": "fi",
    "langName": "Finnish",
    "langNative": "Suomi",
    "family": "Uralic",
    "broadcaster": "Finland Music (Finnish)",
    "channelId": null,
    "videos": [
      {
        "id": "v6sXlRsRNMk",
        "title": "Mikko Alatalo — Hyasinttien aika",
        "artist": "Mikko Alatalo",
        "songTitle": "Hyasinttien aika",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "lbjPljhHRXY",
        "title": "Katri Helena — Letkis",
        "artist": "Katri Helena",
        "songTitle": "Letkis",
        "purity": 1.0,
        "segments": [
          [
            5,
            73
          ],
          [
            96,
            140
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "7aGJhY5vebM",
        "title": "Olavi Virta — Niin Sateinen On Tie",
        "artist": "Olavi Virta",
        "songTitle": "Niin Sateinen On Tie",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      }
    ]
  },
  {
    "id": "music_ee_et",
    "countryCode": "EE",
    "countryName": "Estonia",
    "countryNative": "Eesti",
    "flag": "🇪🇪",
    "region": "Europe",
    "langCode": "et",
    "langName": "Estonian",
    "langNative": "Eesti",
    "family": "Uralic",
    "broadcaster": "Estonia Music (Estonian)",
    "channelId": null,
    "videos": [
      {
        "id": "IoJcT40sPIg",
        "title": "Smilers — Rikutud Süda",
        "artist": "Smilers",
        "songTitle": "Rikutud Süda",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "Plwlb_MDdCY",
        "title": "J.M.K.E. — Kosmoses on külm",
        "artist": "J.M.K.E.",
        "songTitle": "Kosmoses on külm",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "SA8sJEeBq5c",
        "title": "Smilers — Mürk",
        "artist": "Smilers",
        "songTitle": "Mürk",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      }
    ]
  },
  {
    "id": "music_hu_hu",
    "countryCode": "HU",
    "countryName": "Hungary",
    "countryNative": "Magyarország",
    "flag": "🇭🇺",
    "region": "Europe",
    "langCode": "hu",
    "langName": "Hungarian",
    "langNative": "Magyar",
    "family": "Uralic",
    "broadcaster": "Hungary Music (Hungarian)",
    "channelId": null,
    "videos": [
      {
        "id": "yLlFeg1oSIs",
        "title": "Omega — 200 Évvel az utolsó háború után",
        "artist": "Omega",
        "songTitle": "200 Évvel az utolsó háború után",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "zrQJVEFd5RQ",
        "title": "Ákos — Egyetlen Egy",
        "artist": "Ákos",
        "songTitle": "Egyetlen Egy",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "eo-mGsl298E",
        "title": "P. Mobil — Metálmánia",
        "artist": "P. Mobil",
        "songTitle": "Metálmánia",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      }
    ]
  },
  {
    "id": "music_lt_lt",
    "countryCode": "LT",
    "countryName": "Lithuania",
    "countryNative": "Lietuva",
    "flag": "🇱🇹",
    "region": "Europe",
    "langCode": "lt",
    "langName": "Lithuanian",
    "langNative": "Lietuvių",
    "family": "Baltic",
    "broadcaster": "Lithuania Music (Lithuanian)",
    "channelId": null,
    "videos": [
      {
        "id": "FC21qPlZCyA",
        "title": "Justinas Jarutis — Kalėdos ištinka",
        "artist": "Justinas Jarutis",
        "songTitle": "Kalėdos ištinka",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "uNiU3mrxKaw",
        "title": "Andrius Mamontovas — Kai tu atversi man duris",
        "artist": "Andrius Mamontovas",
        "songTitle": "Kai tu atversi man duris",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "w23m7X3kiSc",
        "title": "Gabrielius Vagelis — Tave",
        "artist": "Gabrielius Vagelis",
        "songTitle": "Tave",
        "purity": 1.0,
        "segments": [
          [
            13,
            120
          ],
          [
            136,
            162
          ]
        ],
        "lyricsSource": "lrc"
      }
    ]
  },
  {
    "id": "music_lv_lv",
    "countryCode": "LV",
    "countryName": "Latvia",
    "countryNative": "Latvija",
    "flag": "🇱🇻",
    "region": "Europe",
    "langCode": "lv",
    "langName": "Latvian",
    "langNative": "Latviešu",
    "family": "Baltic",
    "broadcaster": "Latvia Music (Latvian)",
    "channelId": null,
    "videos": [
      {
        "id": "J-CmEbXH90M",
        "title": "Prāta Vētra — Īssavíenojums",
        "artist": "Prāta Vētra",
        "songTitle": "Īssavíenojums",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "2p4NOjN5TA8",
        "title": "Līvi — Dieva dēls",
        "artist": "Līvi",
        "songTitle": "Dieva dēls",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "UZtI0SrwC0s",
        "title": "Raimonds Pauls — Tai Pilsētā",
        "artist": "Raimonds Pauls",
        "songTitle": "Tai Pilsētā",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      }
    ]
  },
  {
    "id": "music_gr_el",
    "countryCode": "GR",
    "countryName": "Greece",
    "countryNative": "Ελλάδα",
    "flag": "🇬🇷",
    "region": "Europe",
    "langCode": "el",
    "langName": "Greek",
    "langNative": "Ελληνικά",
    "family": "Hellenic",
    "broadcaster": "Greece Music (Greek)",
    "channelId": null,
    "videos": [
      {
        "id": "fpUyQ93VlBQ",
        "title": "Βασίλης Τσιτσάνης feat. Γιώτα Λιδία, Μαρινέλλα & Στέλιος Καζαντζίδης — Συννεφιασμένη Κυριακή",
        "artist": "Βασίλης Τσιτσάνης feat. Γιώτα Λιδία, Μαρινέλλα & Στέλιος Καζαντζίδης",
        "songTitle": "Συννεφιασμένη Κυριακή",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "uO6Nl3PxKGk",
        "title": "Μάνος Χατζιδάκις — Χάρτινο το φεγγαράκι",
        "artist": "Μάνος Χατζιδάκις",
        "songTitle": "Χάρτινο το φεγγαράκι",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "_-NfnmwAszA",
        "title": "Μάνος Χατζιδάκις; Πόλυ Πάνου — Τα παιδιά του Πειραιά",
        "artist": "Μάνος Χατζιδάκις; Πόλυ Πάνου",
        "songTitle": "Τα παιδιά του Πειραιά",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      }
    ]
  },
  {
    "id": "music_ro_ro",
    "countryCode": "RO",
    "countryName": "Romania",
    "countryNative": "România",
    "flag": "🇷🇴",
    "region": "Europe",
    "langCode": "ro",
    "langName": "Romanian",
    "langNative": "Română",
    "family": "Romance",
    "broadcaster": "Romania Music (Romanian)",
    "channelId": null,
    "videos": [
      {
        "id": "x0zDxzOiQ8w",
        "title": "Parazitii — Emotii",
        "artist": "Parazitii",
        "songTitle": "Emotii",
        "purity": 0.9,
        "segments": [
          [
            4,
            63
          ],
          [
            92,
            132
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "H1aaUzhTpHs",
        "title": "Tudor Gheorghe — Maturizare",
        "artist": "Tudor Gheorghe",
        "songTitle": "Maturizare",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "aLBC8nPQwSg",
        "title": "Alexandru Andrieş — Dracula blues",
        "artist": "Alexandru Andrieş",
        "songTitle": "Dracula blues",
        "purity": 1.0,
        "segments": [
          [
            4,
            118
          ]
        ],
        "lyricsSource": "lrc"
      }
    ]
  },
  {
    "id": "music_al_sq",
    "countryCode": "AL",
    "countryName": "Albania",
    "countryNative": "Shqipëria",
    "flag": "🇦🇱",
    "region": "Europe",
    "langCode": "sq",
    "langName": "Albanian",
    "langNative": "Shqip",
    "family": "Indo-European",
    "broadcaster": "Albania Music (Albanian)",
    "channelId": null,
    "videos": [
      {
        "id": "bZOrsrjoUeY",
        "title": "Elvana Gjata — Ku Jeton Dashuria Ime",
        "artist": "Elvana Gjata",
        "songTitle": "Ku Jeton Dashuria Ime",
        "purity": 0.97,
        "segments": [
          [
            24,
            176
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "odU0O6Jq2KM",
        "title": "Elvana Gjata — Ti Je",
        "artist": "Elvana Gjata",
        "songTitle": "Ti Je",
        "purity": 1.0,
        "segments": [
          [
            30,
            103
          ],
          [
            110,
            143
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "EEkzOk85484",
        "title": "Elvana Gjata — Gjerat kane ndryshuar",
        "artist": "Elvana Gjata",
        "songTitle": "Gjerat kane ndryshuar",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      }
    ]
  },
  {
    "id": "music_pl_pl",
    "countryCode": "PL",
    "countryName": "Poland",
    "countryNative": "Polska",
    "flag": "🇵🇱",
    "region": "Europe",
    "langCode": "pl",
    "langName": "Polish",
    "langNative": "Polski",
    "family": "Slavic",
    "broadcaster": "Poland Music (Polish)",
    "channelId": null,
    "videos": [
      {
        "id": "o_lmXLPHFH0",
        "title": "Czerwone Gitary — Rok z kapryśną dziewczyną",
        "artist": "Czerwone Gitary",
        "songTitle": "Rok z kapryśną dziewczyną",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "j2WUNkWDsTI",
        "title": "Jacek Kaczmarski — Obława",
        "artist": "Jacek Kaczmarski",
        "songTitle": "Obława",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "B_t_u400N3g",
        "title": "SBB — Ballada o pieciu glodnych",
        "artist": "SBB",
        "songTitle": "Ballada o pieciu glodnych",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      }
    ]
  },
  {
    "id": "music_ua_uk",
    "countryCode": "UA",
    "countryName": "Ukraine",
    "countryNative": "Україна",
    "flag": "🇺🇦",
    "region": "Europe",
    "langCode": "uk",
    "langName": "Ukrainian",
    "langNative": "Українська",
    "family": "Slavic",
    "broadcaster": "Ukraine Music (Ukrainian)",
    "channelId": null,
    "videos": [
      {
        "id": "v8rntBWEE6I",
        "title": "Tina Karol — Намалюю тобi зорі",
        "artist": "Tina Karol",
        "songTitle": "Намалюю тобi зорі",
        "purity": 0.92,
        "segments": [
          [
            19,
            59
          ],
          [
            77,
            102
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "CujwWXof85c",
        "title": "Воплі Відоплясова — Танго",
        "artist": "Воплі Відоплясова",
        "songTitle": "Танго",
        "purity": 0.89,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "5z-2oZoAIa8",
        "title": "Tina Karol — Віра, надія, любов",
        "artist": "Tina Karol",
        "songTitle": "Віра, надія, любов",
        "purity": 1.0,
        "segments": [
          [
            20,
            102
          ],
          [
            163,
            193
          ]
        ],
        "lyricsSource": "lrc"
      }
    ]
  },
  {
    "id": "music_cz_cs",
    "countryCode": "CZ",
    "countryName": "Czechia",
    "countryNative": "Česko",
    "flag": "🇨🇿",
    "region": "Europe",
    "langCode": "cs",
    "langName": "Czech",
    "langNative": "Čeština",
    "family": "Slavic",
    "broadcaster": "Czechia Music (Czech)",
    "channelId": null,
    "videos": [
      {
        "id": "ChBTgvzYnNE",
        "title": "Václav Neckář — Massachusetts",
        "artist": "Václav Neckář",
        "songTitle": "Massachusetts",
        "purity": 0.8,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "EfSJslEKYTA",
        "title": "Tři sestry — Starý Hásek",
        "artist": "Tři sestry",
        "songTitle": "Starý Hásek",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "J1wLC6f8OhA",
        "title": "Olympic — Šílenej zvon",
        "artist": "Olympic",
        "songTitle": "Šílenej zvon",
        "purity": 0.94,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      }
    ]
  },
  {
    "id": "music_sk_sk",
    "countryCode": "SK",
    "countryName": "Slovakia",
    "countryNative": "Slovensko",
    "flag": "🇸🇰",
    "region": "Europe",
    "langCode": "sk",
    "langName": "Slovak",
    "langNative": "Slovenčina",
    "family": "Slavic",
    "broadcaster": "Slovakia Music (Slovak)",
    "channelId": null,
    "videos": [
      {
        "id": "2MxqOteOZaI",
        "title": "Richard Müller — Tlakova Niz",
        "artist": "Richard Müller",
        "songTitle": "Tlakova Niz",
        "purity": 0.89,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "kdfc47iiTDI",
        "title": "Vaso Patejdl — Ak nie si moja",
        "artist": "Vaso Patejdl",
        "songTitle": "Ak nie si moja",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "K3cp_aFSwys",
        "title": "Richard Muller — Cigaretka na 2 tahy",
        "artist": "Richard Muller",
        "songTitle": "Cigaretka na 2 tahy",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      }
    ]
  },
  {
    "id": "music_si_sl",
    "countryCode": "SI",
    "countryName": "Slovenia",
    "countryNative": "Slovenija",
    "flag": "🇸🇮",
    "region": "Europe",
    "langCode": "sl",
    "langName": "Slovenian",
    "langNative": "Slovenščina",
    "family": "Slavic",
    "broadcaster": "Slovenia Music (Slovenian)",
    "channelId": null,
    "videos": [
      {
        "id": "Kxkl2o1Lh0c",
        "title": "Vlado Kreslin — Ne zapuščaj me",
        "artist": "Vlado Kreslin",
        "songTitle": "Ne zapuščaj me",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "LBM1zuRnTzE",
        "title": "Adi Smolar & Leteči potepuhi — K, F in U",
        "artist": "Adi Smolar & Leteči potepuhi",
        "songTitle": "K, F in U",
        "purity": 1.0,
        "segments": [
          [
            41,
            94
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "1_lg-GJjHHo",
        "title": "Andrej Sifrer — Za prijatelje",
        "artist": "Andrej Sifrer",
        "songTitle": "Za prijatelje",
        "purity": 0.93,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      }
    ]
  },
  {
    "id": "music_ba_bs",
    "countryCode": "BA",
    "countryName": "Bosnia and Herzegovina",
    "countryNative": "Bosna i Hercegovina",
    "flag": "🇧🇦",
    "region": "Europe",
    "langCode": "bs",
    "langName": "Bosnian",
    "langNative": "Bosanski",
    "family": "Slavic",
    "broadcaster": "Bosnia and Herzegovina Music (Bosnian)",
    "channelId": null,
    "videos": [
      {
        "id": "_qCDpyl1xf8",
        "title": "Crvena Jabuka — Fura Me",
        "artist": "Crvena Jabuka",
        "songTitle": "Fura Me",
        "purity": 1.0,
        "segments": [
          [
            40,
            107
          ],
          [
            118,
            186
          ],
          [
            206,
            274
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "rQbzqtz9cwI",
        "title": "Lepa Brena — Zrno Tuge",
        "artist": "Lepa Brena",
        "songTitle": "Zrno Tuge",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "KlB_KpiXO_I",
        "title": "Plavi Orkestar — Ti Si Moja Sudbina",
        "artist": "Plavi Orkestar",
        "songTitle": "Ti Si Moja Sudbina",
        "purity": 0.96,
        "segments": [
          [
            1,
            19
          ],
          [
            52,
            77
          ],
          [
            86,
            116
          ],
          [
            132,
            158
          ]
        ],
        "lyricsSource": "lrc"
      }
    ]
  },
  {
    "id": "music_rs_sr",
    "countryCode": "RS",
    "countryName": "Serbia",
    "countryNative": "Србија / Srbija",
    "flag": "🇷🇸",
    "region": "Europe",
    "langCode": "sr",
    "langName": "Serbian",
    "langNative": "Српски",
    "family": "Slavic",
    "broadcaster": "Serbia Music (Serbian)",
    "channelId": null,
    "videos": [
      {
        "id": "CNXvLbocnkI",
        "title": "Đorđe Balašević — Živeti slobodno...",
        "artist": "Đorđe Balašević",
        "songTitle": "Živeti slobodno...",
        "purity": 0.9,
        "segments": [
          [
            86,
            178
          ],
          [
            186,
            255
          ],
          [
            283,
            304
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "91ZEoVVAeyY",
        "title": "Zdravko Čolić — Noć Mi Te Duguje",
        "artist": "Zdravko Čolić",
        "songTitle": "Noć Mi Te Duguje",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "F4jKssJ9ZVw",
        "title": "Riblja čorba — Hoću, majko, hoću",
        "artist": "Riblja čorba",
        "songTitle": "Hoću, majko, hoću",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      }
    ]
  },
  {
    "id": "music_az_az",
    "countryCode": "AZ",
    "countryName": "Azerbaijan",
    "countryNative": "Azərbaycan",
    "flag": "🇦🇿",
    "region": "Asia",
    "langCode": "az",
    "langName": "Azerbaijani",
    "langNative": "Azərbaycanca",
    "family": "Turkic",
    "broadcaster": "Azerbaijan Music (Azerbaijani)",
    "channelId": null,
    "videos": [
      {
        "id": "Awm6z3LHK2Q",
        "title": "Eldar Mansurov — Bayatılar - Original",
        "artist": "Eldar Mansurov",
        "songTitle": "Bayatılar - Original",
        "purity": 1.0,
        "segments": [
          [
            34,
            57
          ],
          [
            65,
            89
          ],
          [
            122,
            145
          ],
          [
            153,
            177
          ]
        ],
        "lyricsSource": "lrc"
      }
    ]
  },
  {
    "id": "music_sa_ar",
    "countryCode": "SA",
    "countryName": "Saudi Arabia",
    "countryNative": "السعودية",
    "flag": "🇸🇦",
    "region": "Asia",
    "langCode": "ar",
    "langName": "Arabic",
    "langNative": "العربية",
    "family": "Semitic",
    "broadcaster": "Saudi Arabia Music (Arabic)",
    "channelId": null,
    "videos": [
      {
        "id": "tos-kenOP3A",
        "title": "Muhammad Al Muqit — My Mother How Much I Love Her",
        "artist": "Muhammad Al Muqit",
        "songTitle": "My Mother How Much I Love Her",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 56,
        "lyricsSource": "plain"
      },
      {
        "id": "2cJIxB3szxs",
        "title": "Al-Namrood — Ebadt Al Bashar",
        "artist": "Al-Namrood",
        "songTitle": "Ebadt Al Bashar",
        "purity": 1.0,
        "segments": [
          [
            99,
            126
          ],
          [
            164,
            238
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "8ypGQLVTWzI",
        "title": "Al-Namrood — Naqoos Alkhatar",
        "artist": "Al-Namrood",
        "songTitle": "Naqoos Alkhatar",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      }
    ]
  },
  {
    "id": "music_ma_ar",
    "countryCode": "MA",
    "countryName": "Morocco",
    "countryNative": "المغرب",
    "flag": "🇲🇦",
    "region": "Africa",
    "langCode": "ar",
    "langName": "Arabic",
    "langNative": "العربية",
    "family": "Semitic",
    "broadcaster": "Morocco Music (Arabic)",
    "channelId": null,
    "videos": [
      {
        "id": "gOIMQx46zHI",
        "title": "Nass el Ghiwane — Allah ya moulana",
        "artist": "Nass el Ghiwane",
        "songTitle": "Allah ya moulana",
        "purity": 0.85,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "J5pdeeSGTew",
        "title": "Nass El Ghiwane — Essiniya",
        "artist": "Nass El Ghiwane",
        "songTitle": "Essiniya",
        "purity": 1.0,
        "segments": [
          [
            30,
            58
          ],
          [
            80,
            149
          ],
          [
            184,
            202
          ],
          [
            224,
            264
          ]
        ],
        "lyricsSource": "lrc"
      }
    ]
  },
  {
    "id": "music_eg_ar",
    "countryCode": "EG",
    "countryName": "Egypt",
    "countryNative": "مصر",
    "flag": "🇪🇬",
    "region": "Africa",
    "langCode": "ar",
    "langName": "Arabic",
    "langNative": "العربية",
    "family": "Semitic",
    "broadcaster": "Egypt Music (Arabic)",
    "channelId": null,
    "videos": [
      {
        "id": "YNvLoESumHw",
        "title": "أنغام — قد ما تقدر",
        "artist": "أنغام",
        "songTitle": "قد ما تقدر",
        "purity": 1.0,
        "segments": [
          [
            27,
            70
          ],
          [
            98,
            151
          ],
          [
            179,
            232
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "rPtD1rmFOws",
        "title": "تامر حسني — یلا یا كداب",
        "artist": "تامر حسني",
        "songTitle": "یلا یا كداب",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "Rzy1rWssGxE",
        "title": "تامر حسني — حبك لو غلطه",
        "artist": "تامر حسني",
        "songTitle": "حبك لو غلطه",
        "purity": 0.83,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      }
    ]
  },
  {
    "id": "music_tr_tr",
    "countryCode": "TR",
    "countryName": "Turkey",
    "countryNative": "Türkiye",
    "flag": "🇹🇷",
    "region": "Asia",
    "langCode": "tr",
    "langName": "Turkish",
    "langNative": "Türkçe",
    "family": "Turkic",
    "broadcaster": "Turkey Music (Turkish)",
    "channelId": null,
    "videos": [
      {
        "id": "LjUgq76ubEA",
        "title": "Barış Manço — Unutamadım",
        "artist": "Barış Manço",
        "songTitle": "Unutamadım",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "Wly3q5_wvIs",
        "title": "Sezen Aksu — Dugun",
        "artist": "Sezen Aksu",
        "songTitle": "Dugun",
        "purity": 0.91,
        "segments": [
          [
            61,
            94
          ],
          [
            162,
            196
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "HLsXvOAzpAM",
        "title": "Cem Karaca, Moğollar — Edalı Gelin",
        "artist": "Cem Karaca, Moğollar",
        "songTitle": "Edalı Gelin",
        "purity": 1.0,
        "segments": [
          [
            40,
            62
          ],
          [
            86,
            107
          ]
        ],
        "lyricsSource": "lrc"
      }
    ]
  },
  {
    "id": "music_kz_kk",
    "countryCode": "KZ",
    "countryName": "Kazakhstan",
    "countryNative": "Қазақстан",
    "flag": "🇰🇿",
    "region": "Asia",
    "langCode": "kk",
    "langName": "Kazakh",
    "langNative": "Қазақша",
    "family": "Turkic",
    "broadcaster": "Kazakhstan Music (Kazakh)",
    "channelId": null,
    "videos": [
      {
        "id": "oWRInVj7174",
        "title": "Zaq — Nukteler",
        "artist": "Zaq",
        "songTitle": "Nukteler",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      }
    ]
  },
  {
    "id": "music_kg_ky",
    "countryCode": "KG",
    "countryName": "Kyrgyzstan",
    "countryNative": "Кыргызстан",
    "flag": "🇰🇬",
    "region": "Asia",
    "langCode": "ky",
    "langName": "Kyrgyz",
    "langNative": "Кыргызча",
    "family": "Turkic",
    "broadcaster": "Kyrgyzstan Music (Kyrgyz)",
    "channelId": null,
    "videos": [
      {
        "id": "smGrdlsFXbo",
        "title": "Город 312 — Вне зоны доступа (key version)",
        "artist": "Город 312",
        "songTitle": "Вне зоны доступа (key version)",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "nP59uq9vqqc",
        "title": "Второй Ка — 39 школа",
        "artist": "Второй Ка",
        "songTitle": "39 школа",
        "purity": 1.0,
        "segments": [
          [
            7,
            118
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "YyLIWArR8Zg",
        "title": "Город 312 — Многоточие",
        "artist": "Город 312",
        "songTitle": "Многоточие",
        "purity": 1.0,
        "segments": [
          [
            14,
            73
          ],
          [
            81,
            141
          ],
          [
            172,
            201
          ]
        ],
        "lyricsSource": "lrc"
      }
    ]
  },
  {
    "id": "music_mn_mn",
    "countryCode": "MN",
    "countryName": "Mongolia",
    "countryNative": "Монгол Улс",
    "flag": "🇲🇳",
    "region": "Asia",
    "langCode": "mn",
    "langName": "Mongolian",
    "langNative": "Монгол",
    "family": "Mongolic",
    "broadcaster": "Mongolia Music (Mongolian)",
    "channelId": null,
    "videos": [
      {
        "id": "dwr4SPK1_TY",
        "title": "The Hu — Shoog Shoog",
        "artist": "The Hu",
        "songTitle": "Shoog Shoog",
        "purity": 1.0,
        "segments": [
          [
            10,
            43
          ],
          [
            56,
            119
          ],
          [
            133,
            212
          ],
          [
            218,
            238
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "P4bhGR5-V5I",
        "title": "Хурд — Цэргийн бодол",
        "artist": "Хурд",
        "songTitle": "Цэргийн бодол",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "wQpG6NX3tnc",
        "title": "The Hu — The Real You",
        "artist": "The Hu",
        "songTitle": "The Real You",
        "purity": 1.0,
        "segments": [
          [
            17,
            153
          ]
        ],
        "lyricsSource": "lrc"
      }
    ]
  },
  {
    "id": "music_ir_fa",
    "countryCode": "IR",
    "countryName": "Iran",
    "countryNative": "ایران",
    "flag": "🇮🇷",
    "region": "Asia",
    "langCode": "fa",
    "langName": "Persian",
    "langNative": "فارسی",
    "family": "Iranian",
    "broadcaster": "Iran Music (Persian)",
    "channelId": null,
    "videos": [
      {
        "id": "j0jq52nvt9E",
        "title": "Googoosh — Ma'shoogh",
        "artist": "Googoosh",
        "songTitle": "Ma'shoogh",
        "purity": 0.91,
        "segments": [
          [
            47,
            91
          ],
          [
            110,
            202
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "0O9slio3pls",
        "title": "Reza Sadeghi — Ghadramo Midoni Ye Rooz",
        "artist": "Reza Sadeghi",
        "songTitle": "Ghadramo Midoni Ye Rooz",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "AqPzn-c6Hp8",
        "title": "Hayedeh — Raftam (Taraneh, Short Version)",
        "artist": "Hayedeh",
        "songTitle": "Raftam (Taraneh, Short Version)",
        "purity": 1.0,
        "segments": [
          [
            108,
            150
          ],
          [
            193,
            231
          ]
        ],
        "lyricsSource": "lrc"
      }
    ]
  },
  {
    "id": "music_il_he",
    "countryCode": "IL",
    "countryName": "Israel",
    "countryNative": "ישראל",
    "flag": "🇮🇱",
    "region": "Asia",
    "langCode": "he",
    "langName": "Hebrew",
    "langNative": "עברית",
    "family": "Semitic",
    "broadcaster": "Israel Music (Hebrew)",
    "channelId": null,
    "videos": [
      {
        "id": "mUQPGsjHXZY",
        "title": "חוה אלברשטיין — כמו צמח בר",
        "artist": "חוה אלברשטיין",
        "songTitle": "כמו צמח בר",
        "purity": 1.0,
        "segments": [
          [
            11,
            48
          ],
          [
            66,
            110
          ],
          [
            129,
            171
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "5nePqB3wOrI",
        "title": "עפרה חזה — אחרי החגים",
        "artist": "עפרה חזה",
        "songTitle": "אחרי החגים",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "-LtiRfmgdhM",
        "title": "אריק איינשטיין — היא היתה בת 17",
        "artist": "אריק איינשטיין",
        "songTitle": "היא היתה בת 17",
        "purity": 1.0,
        "segments": [
          [
            14,
            79
          ],
          [
            86,
            147
          ],
          [
            154,
            218
          ]
        ],
        "lyricsSource": "lrc"
      }
    ]
  },
  {
    "id": "music_in_hi",
    "countryCode": "IN",
    "countryName": "India",
    "countryNative": "भारत",
    "flag": "🇮🇳",
    "region": "Asia",
    "langCode": "hi",
    "langName": "Hindi",
    "langNative": "हिन्दी",
    "family": "Indo-Aryan",
    "broadcaster": "India Music (Hindi)",
    "channelId": null,
    "videos": [
      {
        "id": "kTm2BthDV5w",
        "title": "Kavita Krishnamurthy, Kumar Sanu — Hum Aur Tum",
        "artist": "Kavita Krishnamurthy, Kumar Sanu",
        "songTitle": "Hum Aur Tum",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "FQZtsTX5RXA",
        "title": "Kishore Kumar — Kya Khabar Kya Pata (Saheb)",
        "artist": "Kishore Kumar",
        "songTitle": "Kya Khabar Kya Pata (Saheb)",
        "purity": 1.0,
        "segments": [
          [
            49,
            99
          ],
          [
            183,
            211
          ],
          [
            297,
            365
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "mXeOUIwP6Dg",
        "title": "Mohammed Rafi — Sun Sun Sun Sun Zalima",
        "artist": "Mohammed Rafi",
        "songTitle": "Sun Sun Sun Sun Zalima",
        "purity": 0.83,
        "segments": [
          [
            1,
            36
          ],
          [
            115,
            170
          ]
        ],
        "lyricsSource": "lrc"
      }
    ]
  },
  {
    "id": "music_pk_ur",
    "countryCode": "PK",
    "countryName": "Pakistan",
    "countryNative": "پاکستان",
    "flag": "🇵🇰",
    "region": "Asia",
    "langCode": "ur",
    "langName": "Urdu",
    "langNative": "اردو",
    "family": "Indo-Aryan",
    "broadcaster": "Pakistan Music (Urdu)",
    "channelId": null,
    "videos": [
      {
        "id": "L-6uUY3qpz4",
        "title": "Atif Aslam — Yakeen",
        "artist": "Atif Aslam",
        "songTitle": "Yakeen",
        "purity": 1.0,
        "segments": [
          [
            43,
            61
          ],
          [
            153,
            171
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "gNQdPv-AHR0",
        "title": "Atif Aslam — Maan Hota Hai",
        "artist": "Atif Aslam",
        "songTitle": "Maan Hota Hai",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      }
    ]
  },
  {
    "id": "music_bd_bn",
    "countryCode": "BD",
    "countryName": "Bangladesh",
    "countryNative": "বাংলাদেশ",
    "flag": "🇧🇩",
    "region": "Asia",
    "langCode": "bn",
    "langName": "Bengali",
    "langNative": "বাংলা",
    "family": "Indo-Aryan",
    "broadcaster": "Bangladesh Music (Bengali)",
    "channelId": null,
    "videos": [
      {
        "id": "fzfbaTW6S7A",
        "title": "Miles — Neela",
        "artist": "Miles",
        "songTitle": "Neela",
        "purity": 1.0,
        "segments": [
          [
            31,
            80
          ],
          [
            86,
            104
          ],
          [
            110,
            183
          ],
          [
            221,
            255
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "OZub3YeG5jE",
        "title": "Arnob — Praner Manush",
        "artist": "Arnob",
        "songTitle": "Praner Manush",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "8FxwOU3K5DY",
        "title": "LRB — Ghumonto Shohore",
        "artist": "LRB",
        "songTitle": "Ghumonto Shohore",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      }
    ]
  },
  {
    "id": "music_id_jv",
    "countryCode": "ID",
    "countryName": "Indonesia",
    "countryNative": "Indonesia",
    "flag": "🇮🇩",
    "region": "Asia",
    "langCode": "jv",
    "langName": "Javanese",
    "langNative": "Basa Jawa",
    "family": "Austronesian",
    "broadcaster": "Indonesia Music (Javanese)",
    "channelId": null,
    "videos": [
      {
        "id": "4k37CmWPE3U",
        "title": "Pathetic Experience — Purna",
        "artist": "Pathetic Experience",
        "songTitle": "Purna",
        "purity": 0.96,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      }
    ]
  },
  {
    "id": "music_lk_si",
    "countryCode": "LK",
    "countryName": "Sri Lanka",
    "countryNative": "ශ්‍රී ලංකාව",
    "flag": "🇱🇰",
    "region": "Asia",
    "langCode": "si",
    "langName": "Sinhala",
    "langNative": "සිංහල",
    "family": "Indo-Aryan",
    "broadcaster": "Sri Lanka Music (Sinhala)",
    "channelId": null,
    "videos": [
      {
        "id": "34wekMqGkKk",
        "title": "Bathiya & Santhush — Kiri Kodu (Sinhala)",
        "artist": "Bathiya & Santhush",
        "songTitle": "Kiri Kodu (Sinhala)",
        "purity": 1.49,
        "segments": [
          [
            35,
            70
          ],
          [
            99,
            134
          ],
          [
            184,
            256
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "9Sc1-g_TXbk",
        "title": "Dhanith Sri — Pandama",
        "artist": "Dhanith Sri",
        "songTitle": "Pandama",
        "purity": 1.56,
        "segments": [
          [
            24,
            79
          ],
          [
            85,
            161
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "IXaFr04Ed2s",
        "title": "Bathiya & Santhush — Ayi Kale Adare",
        "artist": "Bathiya & Santhush",
        "songTitle": "Ayi Kale Adare",
        "purity": 1.62,
        "segments": [
          [
            18,
            65
          ],
          [
            116,
            163
          ],
          [
            228,
            258
          ]
        ],
        "lyricsSource": "lrc"
      }
    ]
  },
  {
    "id": "music_np_ne",
    "countryCode": "NP",
    "countryName": "Nepal",
    "countryNative": "नेपाल",
    "flag": "🇳🇵",
    "region": "Asia",
    "langCode": "ne",
    "langName": "Nepali",
    "langNative": "नेपाली",
    "family": "Indo-Aryan",
    "broadcaster": "Nepal Music (Nepali)",
    "channelId": null,
    "videos": [
      {
        "id": "nOaEXjW03yE",
        "title": "1974 AD — Mutu Bhari",
        "artist": "1974 AD",
        "songTitle": "Mutu Bhari",
        "purity": 1.69,
        "segments": [
          [
            120,
            151
          ],
          [
            212,
            243
          ],
          [
            289,
            328
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "qFQwWuo5-9k",
        "title": "1974 AD — Baru Malai",
        "artist": "1974 AD",
        "songTitle": "Baru Malai",
        "purity": 1.56,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      }
    ]
  },
  {
    "id": "music_jp_ja",
    "countryCode": "JP",
    "countryName": "Japan",
    "countryNative": "日本",
    "flag": "🇯🇵",
    "region": "Asia",
    "langCode": "ja",
    "langName": "Japanese",
    "langNative": "日本語",
    "family": "Japonic",
    "broadcaster": "Japan Music (Japanese)",
    "channelId": null,
    "videos": [
      {
        "id": "GRQRuuGX578",
        "title": "中森明菜 — NO MORE",
        "artist": "中森明菜",
        "songTitle": "NO MORE",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "3DQoCmTHVcc",
        "title": "モーニング娘。 — ワクテカ Take a chance (updated)",
        "artist": "モーニング娘。",
        "songTitle": "ワクテカ Take a chance (updated)",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "5G1lGtzLmQ0",
        "title": "Falcom Sound Team jdk — Morning of Departure (From \"Wanderers from Ys\")",
        "artist": "Falcom Sound Team jdk",
        "songTitle": "Morning of Departure (From \"Wanderers from Ys\")",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      }
    ]
  },
  {
    "id": "music_kr_ko",
    "countryCode": "KR",
    "countryName": "South Korea",
    "countryNative": "대한민국",
    "flag": "🇰🇷",
    "region": "Asia",
    "langCode": "ko",
    "langName": "Korean",
    "langNative": "한국어",
    "family": "Koreanic",
    "broadcaster": "South Korea Music (Korean)",
    "channelId": null,
    "videos": [
      {
        "id": "_zMVj0I74EM",
        "title": "SHINee — Sweet Misery",
        "artist": "SHINee",
        "songTitle": "Sweet Misery",
        "purity": 0.81,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "CiRr1f7bEJI",
        "title": "EXO — 꿈 (She's Dreaming)",
        "artist": "EXO",
        "songTitle": "꿈 (She's Dreaming)",
        "purity": 0.93,
        "segments": [
          [
            13,
            225
          ]
        ],
        "lyricsSource": "lrc"
      }
    ]
  },
  {
    "id": "music_kp_ko",
    "countryCode": "KP",
    "countryName": "North Korea",
    "countryNative": "조선민주주의인민공화국",
    "flag": "🇰🇵",
    "region": "Asia",
    "langCode": "ko",
    "langName": "Korean",
    "langNative": "조선어 / 한국어",
    "family": "Koreanic",
    "broadcaster": "North Korea Music (Korean)",
    "channelId": null,
    "videos": [
      {
        "id": "y5ggaJEyhzU",
        "title": "PSY — 강남스타일",
        "artist": "PSY",
        "songTitle": "강남스타일",
        "purity": 0.95,
        "segments": [
          [
            6,
            214
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "oUx2vBeEpGQ",
        "title": "한대수 — 물 좀 주소",
        "artist": "한대수",
        "songTitle": "물 좀 주소",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      }
    ]
  },
  {
    "id": "music_tw_zh",
    "countryCode": "TW",
    "countryName": "Taiwan",
    "countryNative": "臺灣",
    "flag": "🇹🇼",
    "region": "Asia",
    "langCode": "zh",
    "langName": "Chinese",
    "langNative": "中文",
    "family": "Sino-Tibetan",
    "broadcaster": "Taiwan Music (Chinese)",
    "channelId": null,
    "videos": [
      {
        "id": "m01uWMo9qAQ",
        "title": "周杰倫 — 麥芽糖",
        "artist": "周杰倫",
        "songTitle": "麥芽糖",
        "purity": 1.0,
        "segments": [
          [
            31,
            109
          ],
          [
            121,
            179
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "Ynb9vFd0iNg",
        "title": "ChthoniC — 醒靈寺",
        "artist": "ChthoniC",
        "songTitle": "醒靈寺",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "Qvsa_YPrb4M",
        "title": "S.H.E — SHERO",
        "artist": "S.H.E",
        "songTitle": "SHERO",
        "purity": 1.0,
        "segments": [
          [
            18,
            64
          ],
          [
            73,
            119
          ],
          [
            128,
            154
          ],
          [
            160,
            179
          ]
        ],
        "lyricsSource": "lrc"
      }
    ]
  },
  {
    "id": "music_cn_zh",
    "countryCode": "CN",
    "countryName": "China",
    "countryNative": "中国",
    "flag": "🇨🇳",
    "region": "Asia",
    "langCode": "zh",
    "langName": "Chinese",
    "langNative": "中文",
    "family": "Sino-Tibetan",
    "broadcaster": "China Music (Chinese)",
    "channelId": null,
    "videos": [
      {
        "id": "D9ksLn6hZ7Q",
        "title": "G.E.M. 鄧紫棋 — 多遠都要在一起",
        "artist": "G.E.M. 鄧紫棋",
        "songTitle": "多遠都要在一起",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "-Asj_HLncDA",
        "title": "李玟 — 玫瑰園",
        "artist": "李玟",
        "songTitle": "玫瑰園",
        "purity": 1.0,
        "segments": [
          [
            33,
            94
          ],
          [
            125,
            213
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "uWVjtYhzzzU",
        "title": "李玟 — 不朽",
        "artist": "李玟",
        "songTitle": "不朽",
        "purity": 1.0,
        "segments": [
          [
            116,
            160
          ],
          [
            215,
            259
          ]
        ],
        "lyricsSource": "lrc"
      }
    ]
  },
  {
    "id": "music_hk_yue",
    "countryCode": "HK",
    "countryName": "Hong Kong",
    "countryNative": "香港",
    "flag": "🇭🇰",
    "region": "Asia",
    "langCode": "yue",
    "langName": "Cantonese",
    "langNative": "粵語",
    "family": "Sino-Tibetan",
    "broadcaster": "Hong Kong Music (Cantonese)",
    "channelId": null,
    "videos": [
      {
        "id": "h-bbJNjqW-4",
        "title": "張國榮 — 談戀愛",
        "artist": "張國榮",
        "songTitle": "談戀愛",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "r9L3mi5ejo0",
        "title": "林子祥 — 狂歡",
        "artist": "林子祥",
        "songTitle": "狂歡",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "gTDgTrWZe8I",
        "title": "劉德華 — 獨自去偷歡",
        "artist": "劉德華",
        "songTitle": "獨自去偷歡",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      }
    ]
  },
  {
    "id": "music_vn_vi",
    "countryCode": "VN",
    "countryName": "Vietnam",
    "countryNative": "Việt Nam",
    "flag": "🇻🇳",
    "region": "Asia",
    "langCode": "vi",
    "langName": "Vietnamese",
    "langNative": "Tiếng Việt",
    "family": "Austroasiatic",
    "broadcaster": "Vietnam Music (Vietnamese)",
    "channelId": null,
    "videos": [
      {
        "id": "xsn8Vb-f8dg",
        "title": "Le Quyen — Thêm Một Lần Yêu Thương",
        "artist": "Le Quyen",
        "songTitle": "Thêm Một Lần Yêu Thương",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "MxMwVoiih3U",
        "title": "Phương Thanh — Ca Dao Mẹ (Trịnh Công Sơn)",
        "artist": "Phương Thanh",
        "songTitle": "Ca Dao Mẹ (Trịnh Công Sơn)",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "etjleKIdoBk",
        "title": "Quang Dũng — Tình Yêu Ơi",
        "artist": "Quang Dũng",
        "songTitle": "Tình Yêu Ơi",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      }
    ]
  },
  {
    "id": "music_th_th",
    "countryCode": "TH",
    "countryName": "Thailand",
    "countryNative": "ประเทศไทย",
    "flag": "🇹🇭",
    "region": "Asia",
    "langCode": "th",
    "langName": "Thai",
    "langNative": "ไทย",
    "family": "Tai-Kadai",
    "broadcaster": "Thailand Music (Thai)",
    "channelId": null,
    "videos": [
      {
        "id": "Q6FO8DD0do0",
        "title": "Silly Fools — เบื่อ",
        "artist": "Silly Fools",
        "songTitle": "เบื่อ",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "N99N73T9oYI",
        "title": "Sek Loso — เจ็บหัวใจ",
        "artist": "Sek Loso",
        "songTitle": "เจ็บหัวใจ",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "kjWHCG48E3c",
        "title": "BNK48 — จากใจผู้สาวคนนี้",
        "artist": "BNK48",
        "songTitle": "จากใจผู้สาวคนนี้",
        "purity": 1.0,
        "segments": [
          [
            18,
            110
          ],
          [
            142,
            240
          ]
        ],
        "lyricsSource": "lrc"
      }
    ]
  },
  {
    "id": "music_id_id",
    "countryCode": "ID",
    "countryName": "Indonesia",
    "countryNative": "Indonesia",
    "flag": "🇮🇩",
    "region": "Asia",
    "langCode": "id",
    "langName": "Indonesian",
    "langNative": "Bahasa Indonesia",
    "family": "Austronesian",
    "broadcaster": "Indonesia Music (Indonesian)",
    "channelId": null,
    "videos": [
      {
        "id": "-WS2S3-4kds",
        "title": "Dian Piesesha — Apa Salahku",
        "artist": "Dian Piesesha",
        "songTitle": "Apa Salahku",
        "purity": 1.0,
        "segments": [
          [
            46,
            69
          ],
          [
            172,
            195
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "KbwJhcAzeV4",
        "title": "Iwan Fals — Kupu - Kupu Hitam Putih",
        "artist": "Iwan Fals",
        "songTitle": "Kupu - Kupu Hitam Putih",
        "purity": 1.0,
        "segments": [
          [
            39,
            100
          ],
          [
            125,
            165
          ],
          [
            171,
            229
          ],
          [
            252,
            286
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "C7r1ehlR_GY",
        "title": "Chrisye — Pergilah Kasih",
        "artist": "Chrisye",
        "songTitle": "Pergilah Kasih",
        "purity": 1.0,
        "segments": [
          [
            32,
            84
          ],
          [
            90,
            112
          ],
          [
            142,
            229
          ]
        ],
        "lyricsSource": "lrc"
      }
    ]
  },
  {
    "id": "music_my_ms",
    "countryCode": "MY",
    "countryName": "Malaysia",
    "countryNative": "Malaysia",
    "flag": "🇲🇾",
    "region": "Asia",
    "langCode": "ms",
    "langName": "Malay",
    "langNative": "Bahasa Melayu",
    "family": "Austronesian",
    "broadcaster": "Malaysia Music (Malay)",
    "channelId": null,
    "videos": [
      {
        "id": "kYknKkSlHiE",
        "title": "Ella — Demi",
        "artist": "Ella",
        "songTitle": "Demi",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "1LLIHImGUec",
        "title": "Sudirman — Pesan Abang",
        "artist": "Sudirman",
        "songTitle": "Pesan Abang",
        "purity": 1.0,
        "segments": [
          [
            12,
            83
          ],
          [
            101,
            143
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "nhDtNFYiEI0",
        "title": "Wings — Aku Pun Tahu",
        "artist": "Wings",
        "songTitle": "Aku Pun Tahu",
        "purity": 1.0,
        "segments": [
          [
            47,
            158
          ],
          [
            207,
            272
          ],
          [
            278,
            316
          ]
        ],
        "lyricsSource": "lrc"
      }
    ]
  },
  {
    "id": "music_ph_tl",
    "countryCode": "PH",
    "countryName": "Philippines",
    "countryNative": "Pilipinas",
    "flag": "🇵🇭",
    "region": "Asia",
    "langCode": "tl",
    "langName": "Tagalog",
    "langNative": "Tagalog",
    "family": "Austronesian",
    "broadcaster": "Philippines Music (Tagalog)",
    "channelId": null,
    "videos": [
      {
        "id": "-lMQRohszjA",
        "title": "Regine Velasquez — Tayong Dalawa",
        "artist": "Regine Velasquez",
        "songTitle": "Tayong Dalawa",
        "purity": 1.0,
        "segments": [
          [
            111,
            135
          ]
        ],
        "lyricsSource": "lrc"
      },
      {
        "id": "1Y69_7rWPOk",
        "title": "Gary Valenciano — Narito",
        "artist": "Gary Valenciano",
        "songTitle": "Narito",
        "purity": 1.0,
        "minStart": 30,
        "maxStart": 85,
        "lyricsSource": "plain"
      },
      {
        "id": "NAVn463Q3co",
        "title": "Apo Hiking Society — Yakap Sa Dilim",
        "artist": "Apo Hiking Society",
        "songTitle": "Yakap Sa Dilim",
        "purity": 1.0,
        "segments": [
          [
            10,
            58
          ],
          [
            64,
            86
          ],
          [
            118,
            140
          ],
          [
            146,
            168
          ]
        ],
        "lyricsSource": "lrc"
      }
    ]
  }
];

/**
 * Classifies every Music Mode bucket into the exact same Audio Language Tree &
 * Territory Tree leaves as TV News Mode so all filters, presets, and Cross-Continent
 * Trap logic work identically across both modes.
 */
function classifyMusicCatalogTrees() {
  const euroOthers = new Set(['el', 'sq', 'eu', 'cy', 'ga', 'fi', 'et', 'hu', 'lt', 'lv']);
  const eastAsiaLangs = new Set(['zh', 'yue', 'ja', 'ko', 'mn']);
  const seAsiaLangs = new Set(['vi', 'th', 'lo', 'km', 'my', 'id', 'ms', 'tl', 'jv']);
  const southAsiaLangs = new Set(['hi', 'ur', 'bn', 'si', 'ne']);

  const northAmericaCodes = new Set(['US', 'CA']);
  const caribCentralCodes = new Set(['MX', 'CU', 'PR']);
  const southAmericaCodes = new Set(['BR', 'AR', 'CL', 'CO', 'UY', 'VE']);

  const westEuropeCodes = new Set(['GB', 'IE', 'FR', 'BE', 'NL', 'DE', 'AT', 'CH', 'ES', 'PT', 'IT']);
  const northEuropeCodes = new Set(['SE', 'NO', 'DK', 'FI', 'IS', 'EE', 'LV', 'LT']);
  const eastBalkanEuropeCodes = new Set(['PL', 'CZ', 'SK', 'HU', 'RO', 'BG', 'GR', 'AL', 'MK', 'RS', 'BA', 'HR', 'SI', 'UA', 'BY', 'RU']);

  const eastAsiaCodes = new Set(['CN', 'TW', 'HK', 'MO', 'JP', 'KR', 'KP', 'MN']);
  const seAsiaCodes = new Set(['VN', 'TH', 'LA', 'KH', 'MM', 'ID', 'MY', 'PH']);
  const southAsiaCodes = new Set(['IN', 'PK', 'BD', 'LK', 'NP']);
  const oceaniaCodes = new Set(['AU', 'NZ']);
  const subSaharanCodes = new Set(['KE', 'ZA', 'AO', 'MZ']);

  WORLD_MUSIC_CATALOG.forEach(b => {
    // 1. Language Tree Category
    if (b.langCode === 'af') {
      b.langCat = 'afr_west_asia_other';
    } else if (b.region === 'Europe' || ['es', 'pt', 'en', 'fr', 'de', 'it', 'nl'].includes(b.langCode)) {
      if (b.family === 'Romance') b.langCat = 'euro_romance';
      else if (b.family === 'Germanic') b.langCat = 'euro_germanic';
      else if (b.family === 'Slavic') b.langCat = 'euro_slavic';
      else if (euroOthers.has(b.langCode)) b.langCat = 'euro_others';
      else b.langCat = 'euro_others';
    } else if (eastAsiaLangs.has(b.langCode)) {
      b.langCat = 'asia_east';
    } else if (seAsiaLangs.has(b.langCode)) {
      b.langCat = 'asia_se';
    } else if (southAsiaLangs.has(b.langCode)) {
      b.langCat = 'asia_south';
    } else {
      b.langCat = 'afr_west_asia_other';
    }

    // 2. Territory Tree Category
    const cc = b.countryCode;
    if (northAmericaCodes.has(cc)) b.territory = 'am_north';
    else if (caribCentralCodes.has(cc)) b.territory = 'am_carib_central';
    else if (southAmericaCodes.has(cc)) b.territory = 'am_south';
    else if (westEuropeCodes.has(cc)) b.territory = 'eu_west';
    else if (northEuropeCodes.has(cc)) b.territory = 'eu_north';
    else if (eastBalkanEuropeCodes.has(cc)) b.territory = 'eu_east_balkan';
    else if (eastAsiaCodes.has(cc)) b.territory = 'ao_east_asia';
    else if (seAsiaCodes.has(cc)) b.territory = 'ao_se_asia';
    else if (southAsiaCodes.has(cc)) b.territory = 'ao_south_asia';
    else if (oceaniaCodes.has(cc)) b.territory = 'ao_oceania';
    else if (subSaharanCodes.has(cc)) b.territory = 'afwa_subsaharan';
    else b.territory = 'afwa_mena_caucasus';
  });
}

classifyMusicCatalogTrees();
