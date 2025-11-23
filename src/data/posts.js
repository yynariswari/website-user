export const posts = [
  {
    id: 1,
    user_id: 1, // Yuniar
    title: "Belanja Mingguan",
    body: "Hari ini belanja ke supermarket.",
    comments: [
      { user_id: 2, text: "Wah seru kak!" },
      { user_id: 3, text: "Ikut dong!" },
    ],
  },
  {
    id: 2,
    user_id: 1, // Yuniar
    title: "Masak Menu Baru",
    body: "Coba resep ayam mentai ala rumahan.",
    comments: [{ user_id: 3, text: "Kayaknya enak banget!" }],
  },
  {
    id: 3,
    user_id: 2, // Salim
    title: "Main Sepeda",
    body: "Hari ini sepedaan keliling komplek.",
    comments: [{ user_id: 1, text: "Rajin sekali anak ibu 😆" }],
  },
  {
    id: 4,
    user_id: 2, // Salim
    title: "Belajar Menggambar",
    body: "Coba gambar mobil dan robot.",
    comments: [
      { user_id: 1, text: "Nanti kasih liat fotonya yaa!" },
      { user_id: 3, text: "Hebat banget Salim!" },
    ],
  },
  {
    id: 5,
    user_id: 3, // Nadia
    title: "Ngopi Cantik",
    body: "Me time di coffee shop baru.",
    comments: [{ user_id: 1, text: "Asik bangettt 😍" }],
  },
];
