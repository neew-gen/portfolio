type TBuildingPhoto = {
  src: string
  width: number
  height: number
  credit?: { author: string; url: string; license: string; licenseUrl: string }
}

export type TBuilding = {
  id: 'toblerone' | 'rudo' | 'genex' | 'sixCorporals' | 'meander' | 'televizorka' | 'blok23'
  isVisited: boolean
  coordinates: string
  photo: TBuildingPhoto
}
