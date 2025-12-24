/* config.js - cấu hình dễ chỉnh
   Nếu anh có iframe embed chính xác từ Google Maps (Share > Embed a map),
   paste src vào mapEmbed. Nếu không, mapEmbed để trống và script sẽ
   hiển thị một bản đồ tìm kiếm bằng mapUrl.
*/
const WEDDING_CONFIG = {
  groomName: " Phùng Lê ",
  brideName: "Trần yến ",

  weddingDate: "01/08/2026  10:30:00",
  location: "20 P. Láng Hạ, Láng Hạ, Đống Đa, Hà Nội  ",

  // link mở ngoài (mở app Google Maps trên điện thoại)
  mapUrl: "https://maps.app.goo.gl/pJ2Sm7tnsV6cP6U69",

  // link embed hiển thị trực tiếp trong trang
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d5226.431232041752!2d105.64377207525344!3d20.915296580705803!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjDCsDU0JzU1LjEiTiAxMDXCsDM4JzQ2LjkiRQ!5e1!3m2!1svi!2s!4v1766576654429!5m2!1svi!2s",
  heroImage: "assets/hero-cover.jpg",
  doorLeft: "assets/A.png",
  doorRight: "assets/B.png",

  music: "assets/Music.mp3",

  effectImage: "assets/effect.png",
  effectEnabled: true,

  videoUrl: "https://www.youtube.com/embed/5ymh783EYcU",

  gallery: [
    {src:"assets/g1.jpg"},
    {src:"assets/g2.jpg"},
    {src:"assets/g3.jpg"},
    {src:"assets/g4.jpg"},
    {src:"assets/g5.jpg"},
    {src:"assets/g6.jpg"},
    {src:"assets/g7.jpg"},
    {src:"assets/g8.jpg"},
    {src:"assets/g9.jpg"},
    {src:"assets/g10.jpg"},
	{src:"assets/g11.jpg"},
    {src:"assets/g12.jpg"},
    {src:"assets/g13.jpg"},
    {src:"assets/g14.jpg"},
	{src:"assets/g15.jpg"},
    {src:"assets/g16.jpg"}
  ],

  invitation: {
    groomSide: {
      avatar: "assets/g1.jpg",
      name: "Phùng Lê",
      parents: "Bố: Phùng Đình Vinh  <br> - ",
      address: "Địa chỉ: Thôn Trại - xã Quảng Bị - Thành Phố Hà Nội	"
    },
    brideSide: {
      avatar: "assets/g2.jpg",
      name: "Trần Yến",
      parents: "Bố: Trần Văn Hiển <br>Mẹ: Nguyễn Thị Hằng",
      address: "Địa chỉ: Thôn Nhật Tiến - xã Phú Nghĩa - Thành Phố Hà Nội "
    }
  },

  qr: [
    {src: "assets/QR02.jpg", title: "TRAN THI YEN", info: "Xin trân thành cảm ơn"}
  ],
};
