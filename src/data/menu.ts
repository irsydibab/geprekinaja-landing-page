import ayamGeprek from "../assets/images/ayam-geprek.png"
import ayamGangnam from "../assets/images/ayam-gangnam.png"
import ayamCrispy from "../assets/images/ayam-crispy.png"


export type Menu = {
  id: number
  nama: string
  harga: number
  level: number
  badge?: string
  image: string
}

export const menus: Menu[] = [
  {
    id: 1,
    nama: "Gangnam Chicken Jumbo",
    harga: 16000,
    level: 3,
    badge: "Best Seller",
    image: ayamGangnam
  },
  {
    id: 2,
    nama: "Gangnam Chicken Hemat",
    harga: 12000,
    level: 2,
    image: ayamGangnam
  },
  {
    id: 3,
    nama: "Geprek Jumbo",
    harga: 14000,
    level: 5,
    badge: "Super Pedas",
    image: ayamGeprek
  },
  {
    id: 4,
    nama: "Geprek Hemat",
    harga: 10000,
    level: 3,
    image: ayamGeprek
  },
  {
    id: 5,
    nama: "Crispy Jumbo",
    harga: 13000,
    level: 1,
    image: ayamCrispy
  },
  {
    id: 6,
    nama: "Crispy Hemat",
    harga: 9000,
    level: 1,
    image: ayamCrispy
  },
]