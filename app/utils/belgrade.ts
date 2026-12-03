import type { TBuilding } from '~/types/belgrade'

const CC_BY_4 = { license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0' }
const CC_BY_SA_4 = { license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0' }

// Visited buildings come first, the rest follow the walking route
export const BUILDINGS: TBuilding[] = [
  {
    id: 'toblerone',
    isVisited: true,
    coordinates: '44.8155015,20.4910653',
    photo: { src: '/belgrade/toblerone.jpg', width: 720, height: 960 },
  },
  {
    id: 'rudo',
    isVisited: true,
    coordinates: '44.7839524,20.5129459',
    photo: { src: '/belgrade/rudo.jpg', width: 720, height: 960 },
  },
  {
    id: 'genex',
    isVisited: false,
    coordinates: '44.8205609,20.4051415',
    photo: {
      src: '/belgrade/genex.jpg',
      width: 640,
      height: 960,
      credit: {
        author: 'kallerna',
        url: 'https://commons.wikimedia.org/wiki/File:Genex_Tower_10.jpg',
        ...CC_BY_SA_4,
      },
    },
  },
  {
    id: 'sixCorporals',
    isVisited: false,
    coordinates: '44.818155,20.426643',
    photo: {
      src: '/belgrade/six-corporals.jpg',
      width: 1280,
      height: 959,
      credit: {
        author: 'Petar Milošević',
        url: 'https://commons.wikimedia.org/wiki/File:Blok_21_-_%C5%A0est_kaplara_(%D0%91%D0%BB%D0%BE%D0%BA_21_-_%D0%A8%D0%B5%D1%81%D1%82_%D0%BA%D0%B0%D0%BF%D0%BB%D0%B0%D1%80%D0%B0,_%D0%9D%D0%BE%D0%B2%D0%B8_%D0%91%D0%B5%D0%BE%D0%B3%D1%80%D0%B0%D0%B4).jpg',
        ...CC_BY_SA_4,
      },
    },
  },
  {
    id: 'meander',
    isVisited: false,
    coordinates: '44.8145051,20.4303868',
    photo: {
      src: '/belgrade/meander.jpg',
      width: 1280,
      height: 959,
      credit: {
        author: 'Petar Milošević',
        url: 'https://commons.wikimedia.org/wiki/File:Blok_21,_Novi_Beograd,_Srbija_(%D0%91%D0%BB%D0%BE%D0%BA_21,_%D0%9D%D0%BE%D0%B2%D0%B8_%D0%91%D0%B5%D0%BE%D0%B3%D1%80%D0%B0%D0%B4).jpg',
        ...CC_BY_SA_4,
      },
    },
  },
  {
    id: 'televizorka',
    isVisited: false,
    coordinates: '44.8128631,20.4132254',
    photo: {
      src: '/belgrade/televizorka.jpg',
      width: 1280,
      height: 959,
      credit: {
        author: 'Petar Milošević',
        url: 'https://commons.wikimedia.org/wiki/File:%D0%91%D0%BB%D0%BE%D0%BA_28_(Blok_28,_Novi_Beograd,_Srbija).jpg',
        ...CC_BY_SA_4,
      },
    },
  },
  {
    id: 'blok23',
    isVisited: false,
    coordinates: '44.8062137,20.4208658',
    photo: {
      src: '/belgrade/blok-23.jpg',
      width: 723,
      height: 960,
      credit: {
        author: 'Niegodzisie',
        url: 'https://commons.wikimedia.org/wiki/File:20241013_163115508_Milutina_Milankovi%C4%87a.jpg',
        ...CC_BY_4,
      },
    },
  },
]
