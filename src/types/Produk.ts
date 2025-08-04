export interface Produk {
  id: string;
  nama: string;
  harga: number;
  gambarUrl: string;
  kategori: string;
  namaPenjual: string;
  nomorHpPenjual?: string;
  rataRataRating: number;
  jumlahUlasan: number;
}
