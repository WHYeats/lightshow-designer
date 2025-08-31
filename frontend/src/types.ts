export type CellType = {
  row: number
  col: number
  color: string
}

export type PictureType = {
  id: string
  cells: CellType[][]
}