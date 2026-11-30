const namaHari = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu']

export function formatRupiah(angka: number) {
  return 'Rp ' + angka.toLocaleString('id-ID')
}

export function getHariIni() {
  return new Date().toLocaleDateString('en-CA')
}

export function getNamaHari(tanggal: string) {
  const hari = new Date(tanggal + 'T00:00:00').getDay()
  return namaHari[hari]
}

export function getHtm(tanggal: string) {
  const hari = new Date(tanggal + 'T00:00:00').getDay()
  if (hari === 5) return 45000 // Jumat
  if (hari === 0 || hari === 6) return 55000
  return 35000
}
