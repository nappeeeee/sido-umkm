// Lokasi file: app/api/graphql/route.ts

import { NextResponse } from 'next/server';
import { collection, getDocs, query, where, doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export async function POST(request: Request) {
  try {
    const { search = '', kategori = 'Semua' } = await request.json();
    const produkCollection = collection(db, 'produk');
    let produkQuery: any = produkCollection;

    // Filter berdasarkan kategori jika tidak "Semua"
    if (kategori && kategori !== 'Semua') {
      produkQuery = query(produkCollection, where('kategori', '==', kategori));
    }

    const snapshot = await getDocs(produkQuery);
    let produkList = snapshot.docs.map(doc => {
      const data = doc.data() as Record<string, any>;
      return {
        id: doc.id,
        ...data,
        ownerId: data.ownerId || null,
      };
    });

    // Ambil detail ulasan dan penjual untuk setiap produk
const produkWithDetails = await Promise.all(
  produkList.map(async (produk) => {
    // Ambil data ulasan
    const ulasanSnapshot = await getDocs(
      query(collection(db, 'ulasan'), where('produkId', '==', produk.id))
    );

    const jumlahUlasan = ulasanSnapshot.size;
    let totalRating = 0;
    ulasanSnapshot.forEach(doc => {
      totalRating += doc.data().rating;
    });
    const rataRataRating = jumlahUlasan > 0 ? totalRating / jumlahUlasan : 0;

    // Ambil data user/penjual jika ada ownerId
    let namaPenjual = 'Tidak diketahui';
    let nomorHpPenjual = null;
    let instagramPenjual = null;

    if (produk.ownerId) {
      const userDoc = await getDoc(doc(db, 'users', produk.ownerId));
      if (userDoc.exists()) {
        const userData = userDoc.data();
        namaPenjual = userData.username || 'Tidak diketahui';
        nomorHpPenjual = userData.nomorHp || null;
        instagramPenjual = userData.instagram || null; // ✅ Tambahkan ini
      }
    }

    return {
      ...produk,
      rataRataRating,
      jumlahUlasan,
      namaPenjual,
      nomorHpPenjual,
      instagramPenjual, // ✅ Sertakan di return
    };
  })
);


    // 🔍 Filter berdasarkan kata kunci search (nama produk atau nama penjual)
    let hasilAkhir = produkWithDetails;

    if (search) {
      const keyword = search.toLowerCase();
      hasilAkhir = hasilAkhir.filter((item: any) =>
        item.nama?.toLowerCase().includes(keyword) ||
        item.namaPenjual?.toLowerCase().includes(keyword)
      );
    }

    return NextResponse.json({ data: { produk: hasilAkhir } });

  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json({ error: 'Gagal mengambil data produk' }, { status: 500 });
  }
}
