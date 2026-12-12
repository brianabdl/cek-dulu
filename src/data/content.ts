import type { EmergencyTabId, RiskLevel, SampleMessage } from '../types.ts';

export const RISK_VISUALS: Record<
  RiskLevel,
  {
    color: string;
    bg: string;
    border: string;
    defaultLabel: string;
  }
> = {
  high: {
    color: '#B42318',
    bg: '#FEF3F2',
    border: '#FECDCA',
    defaultLabel: 'Bahaya Tinggi',
  },
  caution: {
    color: '#B54708',
    bg: '#FFFAEB',
    border: '#FEDF89',
    defaultLabel: 'Perlu Hati-Hati',
  },
  low_signal: {
    color: '#475467',
    bg: '#F2F4F7',
    border: '#D0D5DD',
    defaultLabel: 'Belum Ditemukan Tanda Bahaya',
  },
  unassessable: {
    color: '#475467',
    bg: '#F2F4F7',
    border: '#D0D5DD',
    defaultLabel: 'Tidak bisa dinilai',
  },
};

export const SAMPLE_MESSAGES: SampleMessage[] = [
  {
    id: 'kurir-apk',
    category: 'File berbahaya',
    title: 'Kurir paket .apk',
    preview: 'Pesan dari kurir meminta kamu membuka file foto resi berakhiran .apk.',
    message:
      'Halo kak, saya kurir paket mau konfirmasi alamat rumah. Ini foto paketnya ya biar jelas, silakan dibuka file ini: LIHAT_FOTO_PAKET_2026.apk (4,2 MB). Tolong dicek segera ya kak.',
  },
  {
    id: 'bank-phishing',
    category: 'Link palsu',
    title: 'Link bank palsu',
    preview: 'Peringatan akun akan diblokir dan diminta isi data lewat tautan asing.',
    message:
      'PERINGATAN RESMI: Rekening Anda akan diblokir sementara karena terdeteksi perubahan tarif transfer Rp150.000/bulan. Batalkan segera dalam 2 jam melalui tautan https://ubah-tarif-bank-resmi.example-info.xyz/verifikasi dan masukkan PIN serta kode OTP Anda.',
  },
  {
    id: 'undian-berhadiah',
    category: 'Hadiah palsu',
    title: 'Undian berhadiah',
    preview: 'Kabar menang uang tunai atau mobil dengan syarat transfer biaya admin.',
    message:
      'Selamat! Nomor WhatsApp Anda terpilih sebagai pemenang utama Undian Gebyar Akhir Tahun senilai Rp50.000.000. Untuk pencairan hadiah hari ini, silakan kirim biaya administrasi dan pajak sebesar Rp500.000 ke rekening pribadi atas nama Budi Santoso sebelum pukul 17.00.',
  },
];

export interface EmergencyGuideSection {
  id: EmergencyTabId;
  tabLabel: string;
  heading: string;
  intro: string;
  steps: string[];
}

export const EMERGENCY_SECTIONS: EmergencyGuideSection[] = [
  {
    id: 'apk',
    tabLabel: 'Terlanjur instal .apk',
    heading: 'Jika file .apk sudah terpasang',
    intro: 'Tenang, ikuti urutan ini secepat mungkin untuk memutus akses penipu ke HP kamu.',
    steps: [
      'Matikan internet sekarang juga (aktifkan Mode Pesawat atau matikan Wi-Fi dan data seluler).',
      'Buka Pengaturan lalu Aplikasi, cari aplikasi asing atau yang menyerupai nama kurir/undangan, lalu pilih Hapus Instalan (Uninstall).',
      'Dari HP lain yang bersih, segera hubungi call center resmi bank atau e-wallet untuk mengamankan rekening dan kartu.',
      'Ganti kata sandi email utama, WhatsApp, dan aplikasi keuangan dari perangkat lain.',
      'Jika ragu apakah HP masih bersih, pertimbangkan reset pabrik (Factory Reset) setelah memindahkan foto penting.',
    ],
  },
  {
    id: 'link_data',
    tabLabel: 'Terlanjur klik / isi data',
    heading: 'Jika sudah mengklik tautan atau mengisi data',
    intro: 'Tindakan cepat membantu mencegah akun kamu diambil alih.',
    steps: [
      'Segera tutup halaman tautan tersebut dan jangan memasukkan kode OTP atau PIN tambahan apa pun.',
      'Ganti PIN, kata sandi mobile banking, email, atau media sosial yang sempat kamu masukkan di halaman itu.',
      'Aktifkan verifikasi dua langkah (2FA) pada WhatsApp dan email utama kamu.',
      'Periksa riwayat login atau perangkat tertaut di akun penting kamu, lalu keluarkan perangkat yang tidak dikenal.',
      'Awasi mutasi rekening dan notifikasi SMS selama beberapa hari ke depan.',
    ],
  },
  {
    id: 'transfer',
    tabLabel: 'Terlanjur transfer / OTP',
    heading: 'Jika uang sudah terkirim atau OTP tersebar',
    intro: 'Waktu sangat berharga. Simpan bukti dan segera lapor lewat jalur resmi di bawah ini.',
    steps: [
      'Segera telepon call center resmi bank atau e-wallet kamu untuk meminta pemblokiran sementara rekening tujuan dan pengamanan akun.',
      'Simpan semua bukti: screenshot percakapan, bukti transfer, nomor rekening/e-wallet tujuan, dan nomor telepon pelaku.',
      'Laporkan penipuan transaksi keuangan ke Indonesia Anti-Scam Centre (IASC) OJK di iasc.ojk.go.id agar cepat ditindaklanjuti.',
      'Buat laporan polisi di kantor polisi terdekat untuk mendapatkan Surat Tanda Terima Laporan Polisi (STTLP) bila diperlukan pihak bank.',
      'Hati-hati terhadap pihak di media sosial yang mengaku bisa "mengembalikan uang" dengan biaya tambahan.',
    ],
  },
];

export interface OfficialChannel {
  id: string;
  organization: string;
  purpose: string;
  details: Array<{
    label: string;
    value: string;
    href?: string;
  }>;
}

export const OFFICIAL_CHANNELS: OfficialChannel[] = [
  {
    id: 'ojk-iasc',
    organization: 'OJK & Indonesia Anti-Scam Centre (IASC)',
    purpose: 'Lapor penipuan transaksi keuangan, rekening bank, dan e-wallet.',
    details: [
      { label: 'Website IASC', value: 'iasc.ojk.go.id', href: 'https://iasc.ojk.go.id' },
      { label: 'Telepon OJK', value: '157' },
      { label: 'WhatsApp OJK', value: '081 157 157 157' },
      { label: 'Email', value: 'konsumen@ojk.go.id' },
    ],
  },
  {
    id: 'cekrekening',
    organization: 'CekRekening — Kemenkomdigi',
    purpose: 'Periksa atau laporkan nomor rekening dan e-wallet yang terindikasi penipuan.',
    details: [
      { label: 'Website resmi', value: 'cekrekening.id', href: 'https://cekrekening.id' },
    ],
  },
  {
    id: 'aduannomor',
    organization: 'Aduan Nomor — Kemenkomdigi',
    purpose: 'Laporkan nomor telepon atau WhatsApp yang dipakai untuk penipuan.',
    details: [
      { label: 'Website resmi', value: 'aduannomor.id', href: 'https://aduannomor.id' },
    ],
  },
];
