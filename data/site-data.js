/**
 * DỮ LIỆU TRUNG TÂM DUY NHẤT — NHÀ HÀNG CHAY LIÊN HOA HẢI DƯƠNG
 * ============================================================================
 * Nguồn dữ liệu đối chiếu 100% chính chủ từ kho D:\Lienhoa:
 * - Bảng giá Buffet để bàn thật (IMG_5694.HEIC):
 *   + Thứ 4, Thứ 7 & Chủ Nhật: Người lớn 129.000đ • Trẻ em (1m–dưới 1,3m) 65.000đ • Dưới 1m Miễn phí.
 *   + Ngày Rằm & Mùng 1 Âm lịch: Người lớn 169.000đ • Trẻ em (1m–dưới 1,3m) 85.000đ • Dưới 1m Miễn phí.
 *   + Thứ 2, Thứ 3, Thứ 5 & Thứ 6: Phục vụ Menu Gọi Món Nóng, Lẩu Chay Ninh 8 Giờ & Đặt Mâm Cỗ / Tiệc Đoàn.
 *   + Giờ mở cửa: Trưa từ 11h00 (11:00–13:30) • Tối từ 18h00 (18:00–20:30). Giá chưa gồm VAT 8%.
 * - 08 Gói Mâm Cỗ Chay & 05 Bảng Thực Đơn Set Cỗ chính chủ (500k, 550k, 600k, 650k, 700k, 750k, 800k, 1.000k–1.100k).
 * ============================================================================
 */

window.LIENHOA_SITE_DATA = {
  brand: {
    name: "Nhà Hàng Chay Liên Hoa Hải Dương",
    shortName: "Liên Hoa Chay",
    tagline: "Ăn An Lành – Sống Hạnh Phúc",
    domain: "https://lienhoachayhaiduong.vn/",
    logo: "./assets/images/logo.webp",
    logoFallback: "./assets/images/logo.jpg",
    contact: {
      phonePrimary: "0933.286.133",
      phonePrimaryRaw: "0933286133",
      contactPerson: "Ms. Thạo",
      phoneSecondary: "090.418.4986",
      phoneSecondaryRaw: "0904184986",
      zaloUrl: "https://zalo.me/0933286133",
      zaloSecondaryUrl: "https://zalo.me/0904184986",
      qrZalo: "./assets/images/qr-zalo-lienhoa.jpg",
      email: "lienhoachayhd@gmail.com",
      address: "Lô 94.7 Đường Trường Chinh (Đối diện đường Hoàng Quốc Việt), Phường Tứ Minh, Thành phố Hải Dương",
      hours: "Trưa từ 11h00 (11:00 – 13:30) & Tối từ 18h00 (18:00 – 20:30) tất cả các ngày trong tuần",
      mapsSearchUrl: "https://www.google.com/maps/search/?api=1&query=L%C3%B4+94.7+%C4%90%C6%B0%E1%BB%9Dng+Tr%C6%B0%E1%BB%9Dng+Chinh+Ph%C6%B0%E1%BB%9Dng+T%E1%BB%A9+Minh+H%E1%BA%A3i+D%C6%B0%C6%A1ng",
      mapsEmbedUrl: "https://maps.google.com/maps?q=L%C3%B4%2094.7%20%C4%90%C6%B0%E1%BB%9Dng%20Tr%C6%B0%E1%BB%9Dng%20Chinh,%20T%E1%BB%A9%20Minh,%20H%E1%BA%A3i%20D%C6%B0%C6%A1ng&t=&z=16&ie=UTF8&iwloc=&output=embed",
      fanpageUrl: "https://www.facebook.com/profile.php?id=61559156548781",
      tiktokUrl: "https://vt.tiktok.com/ZSgCF9HYp/"
    },
    payment: {
      bankName: "Ngân hàng Á Châu (ACB) – PGD Thành Đông",
      accountNumber: "8611338668",
      accountHolder: "CONG TY TNHH LIEN HOA SINH THAI",
      qrImage: "./assets/images/qr-acb-lienhoa.jpg"
    }
  },

  hero: {
    eyebrow: "Đệ Nhất Buffet Chay Suối Sen Tại Hải Dương • 129.000đ (Thứ 4, 7, CN) & 169.000đ (Rằm, Mùng 1)",
    manifestoLines: [
      "Đảo Buffet Chay Suối Sen",
      "Thưởng Thức 35+ Món Tươi Nóng,",
      "Trọn Vị Ngọt Lành Ninh 8 Giờ."
    ],
    subtitle: "Điểm hẹn ẩm thực thuần chay hàng đầu tại Lô 94.7 đại lộ Trường Chinh (P. Tứ Minh, TP. Hải Dương) — Đảo Buffet Suối Sen 35+ món Thứ 4, Thứ 7 & Chủ Nhật chỉ 129.000đ/người lớn (Trẻ em 65.000đ), Đại Tiệc Buffet Rằm & Mùng 1 (169.000đ), thực đơn Gọi món – Lẩu chay Thứ 2, 3, 5, 6 và 08 gói Mâm cỗ – Tiệc cưới chay trọn gói.",
    heroImage: "./assets/images/space/space-10.webp",
    heroImageFallback: "./assets/images/space/space-10.jpg",
    filmSrc: "./assets/videos/video-lien-hoa-chay.mp4",
    filmPoster: "./assets/images/posters/video-lien-hoa-chay-poster.webp",
    filmTitle: "Phim Giới Thiệu Toàn Cảnh Nhà Hàng Chay Liên Hoa Hải Dương",
    orbitalDishes: [
      {
        dishId: "com-cuon-ngu-sac",
        label: "Thố Mix Sushi & Sashimi",
        image: "./assets/images/food/food-08.webp",
        fallback: "./assets/images/food/food-08.jpg",
        pos: "center"
      },
      {
        dishId: "lau-truong-tho-dong-trung",
        label: "Đại Mẹt Nấm Quý",
        image: "./assets/images/food/food-16.webp",
        fallback: "./assets/images/food/food-16.jpg",
        pos: "top"
      },
      {
        dishId: "dau-hu-non-sot-dong-co",
        label: "Đậu Non Sốt Đông Cô",
        image: "./assets/images/food/food-11.webp",
        fallback: "./assets/images/food/food-11.jpg",
        pos: "right"
      },
      {
        dishId: "goi-ngo-sen",
        label: "Nộm Rong Sụn & Ngó Sen",
        image: "./assets/images/food/food-17.webp",
        fallback: "./assets/images/food/food-17.jpg",
        pos: "bottom-right"
      },
      {
        dishId: "nam-dui-ga-kho-tieu",
        label: "Nấm Kho Tiêu Xanh",
        image: "./assets/images/food/food-53.webp",
        fallback: "./assets/images/food/food-53.jpg",
        pos: "bottom-left"
      }
    ],
    metrics: [
      {
        num: "35",
        sup: "+",
        value: "35+ Món Nóng",
        label: "Buffet T4, T7, CN (129k) & Rằm/M1 (169k)"
      },
      {
        num: "41",
        sup: "+",
        value: "41+ Thực Đơn",
        label: "Món Ký Danh & Lẩu Chay Cả Tuần"
      },
      {
        num: "08",
        sup: "giờ",
        value: "Ninh Củ Quả 8h",
        label: "Ngọt Thanh Không Mì Chính"
      },
      {
        num: "08",
        sup: "gói",
        value: "08 Gói Mâm Cỗ",
        label: "Từ 500k Đến 1.100k Có Bảng Món Thật"
      }
    ]
  },

  // 4 Thẻ hành trình nhu cầu (Ngầm tối ưu trọn vẹn cho 4 nhóm tâm lý thực khách DISC)
  journeyCards: [
    {
      id: "journey-vip",
      icon: "🍵",
      tag: "Nhanh Gọn • Riêng Tư • Chuẩn Mực",
      title: "Tiếp Khách Quý & Họp Mặt Tinh Tế",
      desc: "Không gian bàn trà Tầng 2 tĩnh lặng, phục vụ cả tuần các món ký danh chuẩn vị (Thố Mix Sushi & Sashimi chay, Nấm hầu thủ sốt tiêu đen, Lẩu Trường Thọ), đỗ ô tô ngay cửa và xuất hóa đơn VAT 8%.",
      ctaText: "Giữ bàn Tầng 2 trong 30 giây",
      actionType: "book-preset",
      presetZone: "Không Gian Tĩnh Lạc & Bàn Trà Thiền — Tầng 2",
      presetGuests: "4 người",
      presetNote: "Đặt bàn tiếp khách yên tĩnh trên Tầng 2, nhờ quán chuẩn bị thực đơn món ký danh."
    },
    {
      id: "journey-buffet",
      icon: "🪷",
      tag: "129k (T4, T7, CN) • 169k (Rằm, Mùng 1)",
      title: "Hẹn Hò Bạn Bè & Thưởng Thức Đảo Buffet",
      desc: "Dạo bước quanh đảo suối sen làn sương mát lành: Phở cuốn, Nem thính, Bắp ram chiên cốm, Nấm rang muối, Bánh bao nấm hương cùng quầy Chè 9 vị & Trà thảo mộc tự chọn.",
      ctaText: "Xem lịch & Đặt vé Đảo Buffet",
      actionType: "scroll-target",
      targetSelector: "#buffetShowcaseSection"
    },
    {
      id: "journey-family",
      icon: "💛",
      tag: "Ấm Áp Gia Đình • Hiếu Kính Ông Bà",
      title: "Sum Vầy Đa Thế Hệ & 08 Gói Cỗ Cúng",
      desc: "Sảnh gỗ Tầng 1 phẳng rộng dễ đi lại cho ông bà, vé trẻ em ưu đãi rõ ràng (65k/85k, bé dưới 1m miễn phí) và 08 gói mâm cỗ từ 500.000đ đến 1.100.000đ giao nóng đúng giờ cúng lễ.",
      ctaText: "Xem món mềm ấm cho Gia đình",
      actionType: "filter-taste",
      tasteFilter: "elder-kids"
    },
    {
      id: "journey-wellness",
      icon: "🌿",
      tag: "5 Chuẩn Bếp Lành • Không Ngũ Vị Tân",
      title: "Thực Dưỡng Thuần Khiết & Chay Trường",
      desc: "Công khai thành phần dưỡng sinh từng món ăn, vị ngọt chắt lọc hoàn toàn từ củ sen, mía lau, táo đỏ ninh 8 tiếng; bếp sẵn sàng chế biến riêng không hành tỏi theo yêu cầu.",
      ctaText: "Xem chuẩn 5 Sạch & Thực dưỡng",
      actionType: "filter-taste",
      tasteFilter: "clean-zen"
    }
  ],

  coreValues: [
    {
      icon: "🪷",
      title: "Không Gian Thiền Mộc 2 Tầng",
      desc: "Kiến trúc gỗ mái ngói Á Đông trầm ấm với đảo suối sen tầng 1 thoáng rộng, phòng trà vòm trăng tầng 2 yên tĩnh và bãi đỗ xe ô tô ngay mặt đại lộ Trường Chinh."
    },
    {
      icon: "🌱",
      title: "Nguyên Liệu Tươi Sạch Mỗi Sớm",
      desc: "Tuyển chọn 100% rau củ quả theo mùa cùng nấm hầu thủ, nấm đông cô, nấm đùi gà, rong sụn và hạt sen tươi — tuyệt đối không dùng chất bảo quản hay phẩm màu."
    },
    {
      icon: "🍲",
      title: "Vị Ngọt Ninh Chậm 8 Tiếng",
      desc: "Nồi nước dùng nền được hầm nhỏ lửa suốt 8 giờ từ củ sen hồng, ngô ngọt, mía lau, củ cải và táo đỏ — thanh tao, nhẹ bụng, không gây khát nước."
    }
  ],

  cleanStandards: [
    {
      code: "01",
      title: "Không Mì Chính Công Nghiệp",
      detail: "100% vị ngọt hậu đến từ rau củ quả tươi, nấm hương rừng và muối hầm tự nhiên."
    },
    {
      code: "02",
      title: "Văn Hóa Thưởng Chay Văn Minh",
      detail: "Không gian thanh lịch với phương châm: “Đi nhẹ – Nói khẽ – Cười duyên • Ăn bao nhiêu – Lấy bấy nhiêu”."
    },
    {
      code: "03",
      title: "Hỗ Trợ Không Ngũ Vị Tân",
      detail: "Quý Phật tử ăn chay trường kiêng hành, tỏi, hẹ, kiệu, nén chỉ cần dặn trước — bếp nấu riêng tinh tịnh."
    },
    {
      code: "04",
      title: "Nấu Nóng Theo Khung Giờ",
      detail: "Thực phẩm sơ chế tươi mới mỗi ca Trưa (từ 11h00) và Tối (từ 18h00), ủ nóng liên tục trên hệ nồi Inox giữ nhiệt."
    },
    {
      code: "05",
      title: "Giá Niêm Yết & Hóa Đơn VAT 8%",
      detail: "Bảng giá người lớn – trẻ em và 08 gói mâm cỗ niêm yết rõ ràng; hỗ trợ xuất hóa đơn VAT 8% của Công ty TNHH Liên Hoa Sinh Thái."
    }
  ],

  experienceRows: [
    {
      badge: "Nghệ Thuật Dưỡng – Vị – Thị",
      title: "Chậm Lại Giữa Lòng Phố Thị Để Thưởng Thức Bữa Cơm Lành",
      text: "Mỗi món ăn tại Liên Hoa Chay là sự cân bằng hài hòa giữa ba yếu tố: Dưỡng (bổ sung đạm thực vật từ nấm hầu thủ, hạt sen, phù trúc), Vị (đậm đà thanh thoát hợp khẩu vị miền Bắc) và Thị (trình bày trang nhã trên thố đồng, gốm mộc và mẹt tre).",
      imageMain: "./assets/images/buffet/buffet-88.webp",
      imageMainFallback: "./assets/images/buffet/buffet-88.jpg",
      imageSub: "./assets/images/food/food-50.webp",
      imageSubFallback: "./assets/images/food/food-50.jpg"
    },
    {
      badge: "Nếp Sống Sẻ Chia Tại Hải Dương",
      title: "Từ Bàn Cơm Đoàn Viên Đến Những Bát Phở Chay 0 Đồng Ấm Áp",
      text: "Hơn cả một nhà hàng ẩm thực chay, Liên Hoa mong muốn là mái nhà an lành cho các gia đình ba thế hệ mỗi dịp Thứ 4, cuối tuần hay ngày Rằm, nơi tổ chức Lễ hằng thuận – Mừng thọ trang nghiêm và duy trì đều đặn chương trình Phở Chay 0 Đồng ấm tình người.",
      imageMain: "./assets/images/buffet/buffet-84.webp",
      imageMainFallback: "./assets/images/buffet/buffet-84.jpg",
      imageSub: "./assets/images/moments/moment-01.webp",
      imageSubFallback: "./assets/images/moments/moment-01.jpg"
    }
  ],

  // Phân khu điểm nhấn số 1: Đảo Buffet Suối Sen (Chuẩn 100% theo bảng giá thật tại quầy IMG_5694.HEIC)
  buffetShowcase: {
    eyebrow: "Bảng Giá & Lịch Phục Vụ Chính Thức • Trưa từ 11h00 (11:00–13:30) & Tối từ 18h00 (18:00–20:30)",
    title: "Đảo Buffet Suối Sen Khói Sương — Đại Tiệc 35+ Món Chay Tươi Nóng",
    priceAdult: "129.000đ (Thứ 4, 7, CN) • 169.000đ (Rằm, Mùng 1)",
    priceNote: "Trẻ em cao 1m – dưới 1,3m: 65.000đ (T4, T7, CN) / 85.000đ (Rằm, Mùng 1) • Trẻ dưới 1m đi kèm người lớn: MIỄN PHÍ • Thứ 2, 3, 5, 6: Phục vụ Gọi món, Lẩu chay & Đặt mâm cỗ • Giá chưa bao gồm VAT 8%",
    lead: "Tâm điểm của Liên Hoa Chay là đảo suối sen uốn lượn tỏa làn sương thanh mát ngay sảnh Tầng 1 cùng hệ thống nồi Inox giữ nhiệt & quầy Chè 9 món tự chọn, nơi thực khách thưởng thức không giới hạn hơn 35–40+ món chay tươi nóng.",
    ticketTiers: [
      {
        id: "tier-regular-buffet",
        badge: "Thứ 4 • Thứ 7 • Chủ Nhật hàng tuần",
        title: "Vé Buffet Thứ 4, Thứ 7 & Chủ Nhật",
        priceText: "Người lớn: 129.000đ • Trẻ em (1m–1,3m): 65.000đ",
        detail: "Trẻ em dưới 1m đi kèm người lớn: Miễn phí 100%. Thưởng thức trọn gói 35+ món tại 06 quầy nóng – lạnh, phở/bún nước củ quả 8 giờ, quầy chè 9 vị & trà thảo mộc."
      },
      {
        id: "tier-lunar-buffet",
        badge: "Đại Lễ Ngày Rằm (15/ÂL) & Mùng 1 (01/ÂL)",
        title: "Vé Đại Tiệc Buffet Ngày Rằm & Mùng 1",
        priceText: "Người lớn: 169.000đ • Trẻ em (1m–1,3m): 85.000đ",
        detail: "Trẻ em dưới 1m đi kèm người lớn: Miễn phí 100%. Thực đơn đại tiệc nâng cấp 40+ món thượng hạng (bổ sung Nấm hầu thủ, Mix Sushi & Sashimi chay, Súp dưỡng sinh, Bánh bao nấm hương)."
      },
      {
        id: "tier-alacarte-weekdays",
        badge: "Thứ 2 • Thứ 3 • Thứ 5 • Thứ 6",
        title: "Ngày Gọi Món Nóng, Lẩu Chay & Đặt Cỗ Đoàn",
        priceText: "Gọi món từ 35.000đ • Lẩu 229k • Cỗ từ 500k",
        detail: "Vào Thứ 2, 3, 5, 6 (trừ ngày trùng Rằm/Mùng 1 mở Buffet), bếp phục vụ thực đơn gọi món nóng tại bàn, Lẩu nấm ninh củ quả 8 giờ, đặt mâm cỗ và nhận tiệc đoàn riêng (xuất hóa đơn VAT 8%)."
      }
    ],
    rotationNote: "Văn hóa thưởng chay tại Đảo Suối Sen: “Quý khách hoan hỷ Đi nhẹ – Nói khẽ – Cười duyên • Ăn bao nhiêu – Lấy bấy nhiêu”. Thực đơn 35–40+ món được bếp trưởng luân phiên đổi mới theo mùa để mỗi lần ghé quán đều là một trải nghiệm trọn vị.",
    mainPhoto: {
      src: "./assets/images/buffet/buffet-34.webp",
      fallback: "./assets/images/buffet/buffet-34.jpg",
      caption: "Toàn cảnh Đảo Buffet Suối Sen tỏa khói sương thanh mát tại sảnh chính Liên Hoa Chay"
    },
    gallery: [
      {
        src: "./assets/images/buffet/buffet-92.webp",
        fallback: "./assets/images/buffet/buffet-92.jpg",
        caption: "Hệ thống nồi Inox giữ nhiệt ủ nóng các món kho, súp, canh và thức ăn trên Đảo Buffet (Ảnh thực tế IMG_5693)"
      },
      {
        src: "./assets/images/buffet/buffet-93.webp",
        fallback: "./assets/images/buffet/buffet-93.jpg",
        caption: "Quầy Chè 9 món tự chọn (Chè đỗ đen, Chè cốm, Thạch găng, Thạch hoa đậu biếc, Tàu hũ) & Bảng giá Buffet niêm yết tại quầy (IMG_5694)"
      },
      {
        src: "./assets/images/buffet/buffet-89.webp",
        fallback: "./assets/images/buffet/buffet-89.jpg",
        caption: "Đông đảo gia đình và thực khách Hải Dương thưởng thức quầy Buffet chay ấm cúng"
      },
      {
        src: "./assets/images/buffet/buffet-40.webp",
        fallback: "./assets/images/buffet/buffet-40.jpg",
        caption: "Đĩa đại tiệc Phở cuốn & Gỏi cuốn sắc màu cuốn tươi liên tục trong ngày"
      }
    ],
    stations: [
      {
        icon: "🥗",
        name: "Quầy Cuốn, Gỏi & Nộm Thanh Mát",
        items: "Gỏi cuốn sắc màu, Phở cuốn ngũ sắc, Nem thính Liên Hoa lá sung, Nộm rong sụn, Salad đồng quê, Salad hoa quả sốt chanh dây."
      },
      {
        icon: "🥟",
        name: "Quầy Quà Quê, Bánh Bao & Món Chiên Cốm",
        items: "Bắp ram chiên cốm, Bánh bao nấm hương hấp, Giò bò chay, Giò nấm, Chả cốm / Khoai môn Lệ Phố, Phù trúc cuộn nấm, Nấm rang muối."
      },
      {
        icon: "🍲",
        name: "Quầy Nồi Giữ Nhiệt & Món Kho Đưa Cơm",
        items: "Nấm kho tiêu xanh, Nấm hầu thủ xào sả ớt / sốt tiêu đen, Sườn non chay chua ngọt, Bò kho chay + bánh bao, Rau củ luộc & Xôi xéo."
      },
      {
        icon: "🍜",
        name: "Quầy Bún – Phở, Miến Xào & Canh Nóng",
        items: "Miến xào thập cẩm, Phở/Bún chan nước củ quả ninh 8 giờ, Canh chuối đậu, Canh măng, Canh chua, Súp kem bí đỏ."
      },
      {
        icon: "🍣",
        name: "Quầy Sushi, Sashimi Chay & Món Âu",
        items: "Mix Sushi & Sashimi chay nhiều tầng, Cơm cuộn rong biển bơ tươi, Pizza rau củ đút lò — các bé và bạn trẻ đặc biệt yêu thích."
      },
      {
        icon: "🍧",
        name: "Quầy Chè 9 Vị Tự Chọn & Trà Thảo Mộc",
        items: "Chè đỗ đen, Chè cốm hạt sen, Tàu hũ tươi, Thạch găng, Thạch hoa đậu biếc, Trân châu sắc màu, Nước cốt dừa, Trà mận & Trà hoa cúc."
      }
    ]
  },

  spaces: {
    floor2Video: {
      title: "Tham Quan Thực Tế Không Gian Tầng 2 & Phòng Riêng Ấm Cúng",
      src: "./assets/videos/khong-gian-tang-2.mp4",
      poster: "./assets/images/posters/khong-gian-tang-2-poster.webp"
    },
    zones: [
      {
        id: "tang-1",
        name: "Sảnh Gỗ Mái Ngói Cổ & Đảo Suối Sen — Tầng 1",
        capacity: "Bàn 4 – 10 khách linh hoạt • Lối đi phẳng thuận tiện cho người cao tuổi",
        desc: "Không gian mở thoáng đãng dưới nếp mái ngói truyền thống bao quanh đảo suối sen làn sương mát, sát quầy Buffet nóng, cực kỳ thuận tiện cho ông bà lớn tuổi và gia đình có trẻ nhỏ.",
        images: [
          { src: "./assets/images/space/space-10.webp", fallback: "./assets/images/space/space-10.jpg", caption: "Sảnh chính Tầng 1 dưới nếp mái ngói gỗ ấm áp" },
          { src: "./assets/images/buffet/buffet-03.webp", fallback: "./assets/images/buffet/buffet-03.jpg", caption: "Đảo Buffet Suối Sen khói sương nhìn từ tầng lửng" },
          { src: "./assets/images/space/space-04.webp", fallback: "./assets/images/space/space-04.jpg", caption: "Ánh đèn lồng mây tre dịu nhẹ tạo cảm giác thư thái" }
        ]
      },
      {
        id: "tang-2",
        name: "Không Gian Tĩnh Lạc & Bàn Trà Thiền — Tầng 2",
        capacity: "Khu bàn trà bệt đệm êm & hành lang vòm trăng • Riêng tư tiếp khách",
        desc: "Tách biệt yên tĩnh trên tầng 2 với khu bàn trà bệt bên kệ sách dưỡng sinh và dãy bàn gỗ hành lang khung cửa vòm trăng — lý tưởng để tiếp đối tác, tâm giao tri kỷ và thưởng trà sen.",
        images: [
          { src: "./assets/images/space/space-01.webp", fallback: "./assets/images/space/space-01.jpg", caption: "Phòng bàn trà bệt và kệ sách tĩnh tâm trên Tầng 2" },
          { src: "./assets/images/space/space-18.webp", fallback: "./assets/images/space/space-18.jpg", caption: "Hành lang gỗ Tầng 2 cùng khung cửa vòm trăng thanh nhã" },
          { src: "./assets/images/space/space-06.webp", fallback: "./assets/images/space/space-06.jpg", caption: "Góc ngồi riêng tư tĩnh tại dành cho bàn tiếp khách quý" }
        ]
      },
      {
        id: "phong-tiec",
        name: "Không Gian Đặt Tiệc Gia Đình, Họp Đoàn & Sự Kiện Chay",
        capacity: "Nhận tiệc đoàn 20 – 150+ khách • Mừng thọ, Hằng thuận & Tiệc cưới chay",
        desc: "Hỗ trợ ghép bàn dài trang trọng cho lễ mừng thọ ông bà, sinh nhật chay, họp mặt đạo tràng Phật tử và tiệc cưới thuần chay với bãi đỗ xe ô tô lớn ngay mặt đường Trường Chinh.",
        images: [
          { src: "./assets/images/space/space-08.webp", fallback: "./assets/images/space/space-08.jpg", caption: "Không gian bài trí trang trọng cho sự kiện và tiệc đoàn" },
          { src: "./assets/images/space/space-05.webp", fallback: "./assets/images/space/space-05.jpg", caption: "Khu vực bàn dài sum họp đại gia đình nhiều thế hệ" },
          { src: "./assets/images/space/space-12.webp", fallback: "./assets/images/space/space-12.jpg", caption: "Góc đón khách ấm cúng cho các buổi lễ kỷ niệm" }
        ]
      }
    ]
  },

  favoriteDishIds: [
    "buffet-hang-ngay",
    "tau-hu-lien-hoa",
    "bi-ngo-hat-sen-bo-lo",
    "lau-nam-lien-hoa"
  ],

  // Bộ lọc nhanh theo nhu cầu thực tế (Ngầm khớp 4 nhóm tâm lý khách hàng DISC)
  tasteFilters: [
    { id: "all", label: "Tất cả khẩu vị" },
    { id: "vip-host", label: "✨ Món ký danh tiếp khách" },
    { id: "creative-fun", label: "🎨 Đổi vị & Bạn trẻ mê thích" },
    { id: "elder-kids", label: "💛 Mềm ấm cho Ông Bà & Bé" },
    { id: "clean-zen", label: "🌿 Thực dưỡng ít dầu mỡ" }
  ],

  categories: [
    { id: "all", name: "Tất cả món" },
    { id: "buffet", name: "Vé Buffet niêm yết" },
    { id: "signature", name: "Súp, Gỏi & Nộm" },
    { id: "artisan", name: "Món cuốn, Sushi & Quà quê" },
    { id: "main", name: "Món chính, Nấm quý & Kho" },
    { id: "rice", name: "Xôi, Cơm sen, Bún & Miến" },
    { id: "hotpot", name: "Lẩu chay dưỡng sinh" },
    { id: "drink", name: "Trà thiền & Quầy chè 9 vị" }
  ],

  // THỰC ĐƠN ĐẦY ĐỦ 41 MỤC TINH HOA (Chuẩn hóa 100% theo Bảng Giá Buffet & Bảng Thực Đơn Set Cỗ trong D:\Lienhoa)
  menu: [
    // --- 1. HỆ THỐNG 04 HẠNG VÉ BUFFET CHÍNH THỨC (Theo biển mica tại quầy IMG_5694.HEIC) ---
    {
      id: "buffet-hang-ngay",
      category: "buffet",
      name: "Vé Buffet Người Lớn — Thứ 4, Thứ 7 & Chủ Nhật (35+ Món)",
      price: 129000,
      inBuffet: true,
      buffetLineOnly: false,
      badge: "Bán chạy số 1",
      suitability: "Thứ 4, Thứ 7 & Chủ Nhật (Trưa & Tối)",
      tasteTags: ["vip-host", "creative-fun", "elder-kids", "clean-zen"],
      image: "./assets/images/buffet/buffet-01.webp",
      imageFallback: "./assets/images/buffet/buffet-01.jpg",
      ingredients: "Thưởng thức không giới hạn 35+ món nóng & lạnh trên Đảo Suối Sen: Gỏi cuốn sắc màu, Phở cuốn, Nem thính, Bắp ram chiên cốm, Bánh bao nấm hương, Nấm kho tiêu xanh, Sườn chua ngọt, Bò kho, Canh măng/Canh chuối đậu cùng Quầy Chè 9 vị & Trà thảo mộc.",
      desc: "Mức vé tiêu chuẩn niêm yết chính thức vào Thứ 4, Thứ 7 & Chủ Nhật hàng tuần (Trưa từ 11h00, Tối từ 18h00). Trẻ em dưới 1m đi kèm miễn phí. Giá chưa gồm VAT 8%.",
      healthNote: "Cân bằng trọn vẹn 4 nhóm dưỡng chất thực vật từ rau xanh, củ quả, các loại hạt và nấm tươi trong ngày."
    },
    {
      id: "buffet-tre-em",
      category: "buffet",
      name: "Vé Buffet Trẻ Em (1m – dưới 1,3m) — Thứ 4, Thứ 7 & CN",
      price: 65000,
      inBuffet: true,
      buffetLineOnly: false,
      badge: "Ưu đãi cho bé",
      suitability: "Trẻ cao 1m–1,3m (Dưới 1m Miễn phí)",
      tasteTags: ["creative-fun", "elder-kids"],
      image: "./assets/images/buffet/buffet-89.webp",
      imageFallback: "./assets/images/buffet/buffet-89.jpg",
      ingredients: "Đầy đủ các món các bé yêu thích trên Đảo Buffet: Bánh bao nấm hương hấp xốp mềm, Bắp ram chiên cốm giòn ngọt, Sushi cơm cuộn ngũ sắc, Súp kem bí đỏ, Chè cốm hạt sen & Thạch hoa đậu biếc.",
      desc: "Vé ưu đãi dành cho trẻ em cao từ 1m đến dưới 1,3m đi cùng gia đình vào Thứ 4, Thứ 7 & Chủ Nhật (các bé dưới 1m được miễn phí 100%).",
      healthNote: "Thực phẩm hấp và chiên ráo dầu từ rau củ tự nhiên, không phẩm màu công nghiệp, an toàn cho hệ tiêu hóa của trẻ."
    },
    {
      id: "buffet-ram-mung-1",
      category: "buffet",
      name: "Vé Đại Tiệc Buffet Ngày Rằm & Mùng 1 — Người Lớn (40+ Món)",
      price: 169000,
      inBuffet: true,
      buffetLineOnly: false,
      badge: "Đại tiệc Rằm & Mùng 1",
      suitability: "Ngày 01 & 15 Âm lịch hàng tháng",
      tasteTags: ["vip-host", "creative-fun", "elder-kids", "clean-zen"],
      image: "./assets/images/buffet/buffet-92.webp",
      imageFallback: "./assets/images/buffet/buffet-92.jpg",
      ingredients: "Thực đơn đại tiệc 40+ món đặc biệt ngày Sóc Vọng: tăng cường Nấm hầu thủ xào sả ớt / sốt tiêu đen, Thố Mix Sushi & Sashimi chay, Súp nấm đông trùng tuyết nhĩ, Giò bò chay, Bánh bao nấm hương cùng trọn bộ Quầy Chè 9 món.",
      desc: "Mức vé niêm yết chính thức cho ngày Rằm (15 Âm lịch) và Mùng 1 đầu tháng (Trưa từ 11h00, Tối từ 18h00). Quý khách nên đặt giữ bàn trước để có vị trí đẹp quanh Đảo Suối Sen.",
      healthNote: "Các món nấm quý như nấm hầu thủ và đông trùng hạ thảo giúp bồi bổ nguyên khí, thanh lọc thân tâm ngày lễ chay."
    },
    {
      id: "buffet-tre-em-ram",
      category: "buffet",
      name: "Vé Buffet Trẻ Em (1m – dưới 1,3m) — Ngày Rằm & Mùng 1",
      price: 85000,
      inBuffet: true,
      buffetLineOnly: false,
      badge: "Trẻ em ngày Rằm/M1",
      suitability: "Trẻ cao 1m–1,3m dịp Rằm & Mùng 1",
      tasteTags: ["creative-fun", "elder-kids"],
      image: "./assets/images/buffet/buffet-93.webp",
      imageFallback: "./assets/images/buffet/buffet-93.jpg",
      ingredients: "Thưởng thức toàn bộ 40+ món trên Đảo Buffet ngày Rằm & Mùng 1 cùng quầy Chè 9 vị (Tàu hũ tươi, Chè cốm, Thạch găng, Trân châu sắc màu, Nước cốt dừa) và Trà thảo mộc.",
      desc: "Vé trẻ em (cao từ 1m đến dưới 1,3m) áp dụng vào ngày Rằm & Mùng 1 Âm lịch. Trẻ em cao dưới 1m đi kèm người lớn được miễn phí hoàn toàn.",
      healthNote: "Giúp các bé hình thành thói quen ăn nhiều rau xanh, nấm tươi và hạt dinh dưỡng trong không khí sum họp gia đình."
    },

    // --- 2. SÚP, GỎI & NỘM KHAI VỊ (8 món) ---
    {
      id: "tau-hu-lien-hoa",
      category: "signature",
      name: "Tàu Hũ Liên Hoa Sốt Nấm Tuyết",
      price: 65000,
      inBuffet: true,
      buffetLineOnly: false,
      badge: "Món ký danh",
      suitability: "Mềm mịn cho ông bà & bé",
      tasteTags: ["vip-host", "elder-kids", "clean-zen"],
      image: "./assets/images/food/food-55.webp",
      imageFallback: "./assets/images/food/food-55.jpg",
      ingredients: "Đậu hũ non làm mới trong ngày, nấm tuyết trắng, nấm đông cô, kỷ tử đỏ và nước sốt rau củ sánh nhẹ.",
      desc: "Đậu hũ non mềm mượt như lụa, điểm xuyết hoa nấm thanh tao và rưới nước sốt nấm tuyết thơm dịu độc quyền tại bếp Liên Hoa.",
      healthNote: "Đạm đậu nành lành tính kết hợp nấm tuyết giàu collagen thực vật, cực kỳ êm bụng và dễ tiêu hóa."
    },
    {
      id: "sup-bi-do-hoang-kim",
      category: "signature",
      name: "Súp Kem Bí Đỏ Hoàng Kim Hạt Thông",
      price: 0,
      priceLabel: "Có trên Đảo Buffet",
      inBuffet: true,
      buffetLineOnly: true,
      badge: "Khai vị ấm bụng",
      suitability: "Mềm ấm • Bổ mắt & tỳ vị",
      tasteTags: ["vip-host", "elder-kids", "clean-zen"],
      image: "./assets/images/food/food-03.webp",
      imageFallback: "./assets/images/food/food-03.jpg",
      ingredients: "Bí đỏ hồ lô chín già, sữa hạt điều tươi tự xay, ngô ngọt non và hạt thông rang thơm.",
      desc: "Bát súp sánh mịn sắc vàng hoàng kim với vị béo thanh tự nhiên từ sữa hạt điều xay mới, mở đầu bữa tiệc nhẹ nhàng ấm áp.",
      healthNote: "Giàu tiền tố vitamin A (beta-carotene) và kẽm tự nhiên, tốt cho thị lực, tim mạch và giấc ngủ người lớn tuổi."
    },
    {
      id: "sup-nam-dong-trung",
      category: "signature",
      name: "Súp Nấm Đông Trùng Thảo Mộc Tuyết Nhĩ",
      price: 0,
      priceLabel: "Đặt theo bàn / Tiệc",
      inBuffet: true,
      buffetLineOnly: false,
      badge: "Thượng phẩm dưỡng sinh",
      suitability: "Bồi bổ sức khỏe & Tiếp khách",
      tasteTags: ["vip-host", "elder-kids", "clean-zen"],
      image: "./assets/images/food/food-04.webp",
      imageFallback: "./assets/images/food/food-04.jpg",
      ingredients: "Sợi đông trùng hạ thảo nuôi cấy, nấm tuyết nhĩ, nấm hương rừng, hạt sen tươi, táo đỏ và nước cốt củ quả ninh 8 giờ.",
      desc: "Thố súp thảo mộc trong vắt tỏa hương thơm thanh quý, giữ trọn độ giòn sần sật của tuyết nhĩ cùng vị ngọt sâu tự nhiên.",
      healthNote: "Bồi bổ phế khí, nâng cao sức đề kháng và phục hồi thể lực rất tốt cho người mới ốm dậy hoặc làm việc căng thẳng."
    },
    {
      id: "goi-ngo-sen",
      category: "signature",
      name: "Nộm Rong Sụn & Ngó Sen Tươi Liên Hoa",
      price: 69000,
      inBuffet: true,
      buffetLineOnly: false,
      badge: "Món đinh Set Cỗ",
      suitability: "Giòn sần sật • Giàu khoáng chất",
      tasteTags: ["vip-host", "clean-zen"],
      image: "./assets/images/food/food-17.webp",
      imageFallback: "./assets/images/food/food-17.jpg",
      ingredients: "Rong sụn biển trắng giòn, ngó sen non, cà rốt, xoài xanh, lạc rang, rau thơm và nước sốt mắm dứa chua ngọt thanh dịu.",
      desc: "Món nộm chủ lực xuất hiện trong cả các mâm cỗ 500k–1.100k lẫn Đảo Buffet: rong sụn biển và ngó sen giòn tan đánh thức vị giác.",
      healthNote: "Rong sụn giàu canxi và collagen biển tự nhiên; ngó sen giúp thanh tâm mát huyết và hỗ trợ tiêu hóa."
    },
    {
      id: "nem-thinh-la-sung",
      category: "signature",
      name: "Nem Thính Liên Hoa Cuốn Lá Sung",
      price: 0,
      priceLabel: "Có trên Đảo Buffet & Set Cỗ",
      inBuffet: true,
      buffetLineOnly: true,
      badge: "Món số 1 mọi Set Cỗ",
      suitability: "Hương vị truyền thống Bắc Bộ",
      tasteTags: ["vip-host", "creative-fun"],
      image: "./assets/images/food/food-07.webp",
      imageFallback: "./assets/images/food/food-07.jpg",
      ingredients: "Nấm đùi gà và phù trúc thái chỉ, miến dong, thính gạo nếp cái hoa vàng rang tay, lá chanh non, lá sung tươi và tương ớt chua ngọt.",
      desc: "Món khai vị truyền thống đứng đầu trong cả 5 bảng thực đơn Set Cỗ Liên Hoa (500k–1.100k): sợi nấm dai ngọt quyện thính gạo rang thơm nức.",
      healthNote: "Ít chất béo, giàu đạm nấm tự nhiên; lá sung và đinh lăng ăn kèm giúp tiêu thực, ấm bụng."
    },
    {
      id: "nom-du-du-nam-dui-ga",
      category: "signature",
      name: "Salad Đồng Quê & Nộm Rau Củ Theo Mùa",
      price: 0,
      priceLabel: "Có trên Đảo Buffet & Set Cỗ",
      inBuffet: true,
      buffetLineOnly: true,
      badge: "Giòn mát",
      suitability: "Thanh lọc • Ít năng lượng",
      tasteTags: ["creative-fun", "clean-zen"],
      image: "./assets/images/buffet/buffet-50.webp",
      imageFallback: "./assets/images/buffet/buffet-50.jpg",
      ingredients: "Đu đủ xanh, su hào/bắp cải tím bào sợi ướp lạnh giòn, cà rốt, nấm đùi gà áp chảo, kinh giới, vừng rang và sốt chanh tắc.",
      desc: "Đĩa Salad đồng quê thanh mát góp mặt trong Set Cỗ 600k và quầy Buffet hàng tuần với vị chua ngọt dịu nhẹ, giòn sần sật.",
      healthNote: "Enzyme tự nhiên trong rau củ tươi giúp tiêu hóa đạm thực vật nhẹ nhàng, không đầy hơi."
    },
    {
      id: "salad-hoa-qua-bo-tuoi",
      category: "signature",
      name: "Salad Hoa Quả Tươi & Bơ Sáp Sốt Chanh Dây",
      price: 0,
      priceLabel: "Có trên Đảo Buffet & Set 700k",
      inBuffet: true,
      buffetLineOnly: true,
      badge: "Tươi trẻ",
      suitability: "Đẹp da • Giàu vitamin",
      tasteTags: ["vip-host", "creative-fun", "clean-zen"],
      image: "./assets/images/food/food-23.webp",
      imageFallback: "./assets/images/food/food-23.jpg",
      ingredients: "Táo đỏ, lê Hàn Quốc, bơ sáp chín tới, xà lách thủy canh, ngô ngọt, hạt điều rang và sốt kem chanh dây tươi.",
      desc: "Món Salad hoa quả tươi mát có trong Set Cỗ 700k–750k và Đảo Buffet, kết hợp độ béo mịn của quả bơ cùng vị chua thơm của sốt chanh dây.",
      healthNote: "Cung cấp chất béo tốt Omega-9 và nguồn vitamin C, E dồi dào giúp sáng da, chống oxy hóa."
    },
    {
      id: "salad-rau-mam-me-rang",
      category: "signature",
      name: "Salad Rau Mầm Hữu Cơ Sốt Mè Rang Nhật",
      price: 0,
      priceLabel: "Có trên Đảo Buffet",
      inBuffet: true,
      buffetLineOnly: true,
      badge: "Thực dưỡng",
      suitability: "Ăn sạch • Nhẹ dáng",
      tasteTags: ["clean-zen", "creative-fun"],
      image: "./assets/images/food/food-10.webp",
      imageFallback: "./assets/images/food/food-10.jpg",
      ingredients: "Rau mầm củ cải, xà lách lô lô tím, cà chua bi, dưa leo baby, rong biển khô và sốt mè trắng rang xay.",
      desc: "Rau mầm non mơn mởn thu hoạch sáng sớm dùng kèm chén sốt mè rang bùi ngậy để thực khách tự rưới vừa miệng.",
      healthNote: "Rau mầm chứa hàm lượng vi chất cao gấp nhiều lần rau trưởng thành, giàu canxi thực vật từ mè trắng."
    },

    // --- 3. MÓN CUỐN, SUSHI & QUÀ QUÊ NGHỆ THUẬT (9 món) ---
    {
      id: "pho-cuon-ngu-sac",
      category: "artisan",
      name: "Gỏi Cuốn Sắc Màu & Phở Cuốn Liên Hoa",
      price: 0,
      priceLabel: "Có trên Đảo Buffet & Set Cỗ",
      inBuffet: true,
      buffetLineOnly: true,
      badge: "Thanh tao",
      suitability: "Không chiên rán • Dễ ăn",
      tasteTags: ["creative-fun", "elder-kids", "clean-zen"],
      image: "./assets/images/food/food-48.webp",
      imageFallback: "./assets/images/food/food-48.jpg",
      ingredients: "Bánh phở tươi & bánh tráng ngũ sắc, nấm đùi gà xào sả, đậu phụ rán vàng, bơ tươi, cà rốt, dưa leo, xà lách và mắm dứa ủ.",
      desc: "Món cuốn thanh mát xuất hiện xuyên suốt từ Set Cỗ 500k đến 1.100k và trên Đảo Buffet: cuốn tay chắc nịch, rau nấm tươi giòn rực rỡ.",
      healthNote: "Mềm mát, ít calo, cân bằng hài hòa tinh bột nhẹ và chất xơ tươi cho cả bữa trưa lẫn bữa tối."
    },
    {
      id: "com-cuon-ngu-sac",
      category: "artisan",
      name: "Thố Đồng Mix Sushi & Sashimi Chay Thượng Hạng",
      price: 75000,
      inBuffet: true,
      buffetLineOnly: false,
      badge: "Tuyệt phẩm Set 1.100k",
      suitability: "Trẻ nhỏ, Bạn trẻ & Bàn tiệc VIP",
      tasteTags: ["vip-host", "creative-fun", "elder-kids"],
      image: "./assets/images/food/food-08.webp",
      imageFallback: "./assets/images/food/food-08.jpg",
      ingredients: "Gạo Nhật trộn giấm táo nhẹ, lá rong biển Nori, sashimi thuần chay từ konjac & cà rốt, bơ sáp, dưa leo, vừng rang và sốt mayonnaise thuần chay.",
      desc: "Tâm điểm của Mâm Cỗ Đại Tiệc 1.100.000đ và Đảo Buffet ngày lễ: thố đồng nhiều tầng bày trí Sushi cuộn & Sashimi chay đẹp như tác phẩm nghệ thuật.",
      healthNote: "Rong biển giàu i-ốt tự nhiên tốt cho tuyến giáp; sashimi konjac thanh mát, 0% cholesterol."
    },
    {
      id: "cha-gio-nam",
      category: "artisan",
      name: "Bắp Ram Chiên Cốm & Nem Sen Giòn Rụm",
      price: 60000,
      inBuffet: true,
      buffetLineOnly: false,
      badge: "Món đinh mọi Set Cỗ",
      suitability: "Giòn ngọt • Ông bà & trẻ nhỏ đều mê",
      tasteTags: ["vip-host", "creative-fun", "elder-kids"],
      image: "./assets/images/food/food-20.webp",
      imageFallback: "./assets/images/food/food-20.jpg",
      ingredients: "Ngô ngọt non (bắp mỹ), cốm xanh làng Vòng, hạt sen tươi, nấm hương rừng, khoai môn Lệ Phố và vỏ bánh ram mỏng giòn.",
      desc: "Món chiên đặc sản có mặt trong 100% các gói Mâm Cỗ Liên Hoa (500k–1.100k): lớp áo cốm xanh giòn tan bọc nhân bắp non ngọt lịm.",
      healthNote: "Bắp non và cốm xanh cung cấp tinh bột chậm cùng chất xơ tự nhiên, chiên kiểm soát nhiệt nên ráo dầu, không ngấy."
    },
    {
      id: "banh-bao-nam-nghe-thuat",
      category: "artisan",
      name: "Bánh Bao Nấm Hương Hấp Tạo Hình Thủ Công",
      price: 0,
      priceLabel: "Có trên Buffet & Set 600k–1.100k",
      inBuffet: true,
      buffetLineOnly: true,
      badge: "Nghệ nhân nặn tay",
      suitability: "Mềm xốp cho ông bà & trẻ em",
      tasteTags: ["vip-host", "creative-fun", "elder-kids"],
      image: "./assets/images/buffet/buffet-52.webp",
      imageFallback: "./assets/images/buffet/buffet-52.jpg",
      ingredients: "Vỏ bột mì hữu cơ phủ ca cao tạo vân mũ nấm tự nhiên; nhân nấm hương rừng, mộc nhĩ, miến dong và đậu xanh bùi.",
      desc: "Món bánh hấp trứ danh trong các Set Cỗ 600k, 700k, 750k, 1.100k và Đảo Buffet: tạo hình cây nấm hương sinh động, vỏ bánh xốp mềm thơm dịu.",
      healthNote: "Món hấp 100% không dầu mỡ, màu sắc hoàn toàn từ bột ca cao & rau củ tự nhiên an toàn cho trẻ nhỏ."
    },
    {
      id: "phu-truc-cuon-nam",
      category: "artisan",
      name: "Phù Trúc Cuộn Nấm Quý Áp Chảo",
      price: 0,
      priceLabel: "Có trên Đảo Buffet",
      inBuffet: true,
      buffetLineOnly: true,
      badge: "Món đặc trưng",
      suitability: "Giàu đạm thực vật",
      tasteTags: ["vip-host", "creative-fun"],
      image: "./assets/images/buffet/buffet-57.webp",
      imageFallback: "./assets/images/buffet/buffet-57.jpg",
      ingredients: "Lá váng đậu (phù trúc) tươi mềm, nhân nấm đùi gà, nấm kim châm, cà rốt, mộc nhĩ và sốt tương mè.",
      desc: "Lá phù trúc cuộn khéo léo quanh nhân nấm ngọt mọng, áp chảo vàng nhẹ lớp vỏ ngoài thơm ngậy mùi đậu nành nguyên chất.",
      healthNote: "Phù trúc là nguồn đạm thực vật và canxi tự nhiên dồi dào, giữ trọn độ ẩm ngọt bên trong nhân nấm."
    },
    {
      id: "nam-dau-xuc-banh-da",
      category: "artisan",
      name: "Nấm Đậu Xào Sả Nghệ Xúc Bánh Đa Vừng",
      price: 0,
      priceLabel: "Có trên Đảo Buffet",
      inBuffet: true,
      buffetLineOnly: true,
      badge: "Món ăn chơi vui miệng",
      suitability: "Đậm đà • Rất hợp đi nhóm",
      tasteTags: ["vip-host", "creative-fun"],
      image: "./assets/images/buffet/buffet-55.webp",
      imageFallback: "./assets/images/buffet/buffet-55.jpg",
      ingredients: "Nấm hương, nấm mỡ, đậu phụ non băm nhỏ, hạt dổi sả tươi, rau răm xào săn, ăn kèm bánh đa vừng đen nướng giòn.",
      desc: "Món ăn chơi dân dã gây thương nhớ: xúc một miếng nấm đậu xào thơm nức lên miếng bánh đa vừng giòn rụm, càng ăn càng cuốn.",
      healthNote: "Tinh chất nghệ và sả tươi hỗ trợ kháng viêm tự nhiên, kích thích tiêu hóa hiệu quả."
    },
    {
      id: "nam-rang-muoi-tay-bac",
      category: "artisan",
      name: "Nấm Tươi Rang Muối Tuyết Lá Chanh",
      price: 0,
      priceLabel: "Có trên Đảo Buffet",
      inBuffet: true,
      buffetLineOnly: true,
      badge: "Bắt vị",
      suitability: "Giòn thơm • Cả nhà đều mê",
      tasteTags: ["vip-host", "creative-fun"],
      image: "./assets/images/buffet/buffet-81.webp",
      imageFallback: "./assets/images/buffet/buffet-81.jpg",
      ingredients: "Nấm bào ngư trắng & nấm đùi gà xé thớ dày, sả tước sợi, lá chanh thái chỉ và lớp muối tuyết gạo nếp đậu xanh.",
      desc: "Thớ nấm chiên phồng giữ nguyên nước ngọt bên trong, xóc đều cùng lớp muối tuyết đậu xanh mặn dịu bùi thơm hương sả lá chanh.",
      healthNote: "Muối tuyết làm từ gạo nếp và đậu xanh giã mịn nên vị mặn rất êm, không gắt cổ."
    },
    {
      id: "cu-sen-chien-lac",
      category: "artisan",
      name: "Chả Cốm Hạt Sen & Khoai Môn Lệ Phố Chiên Vàng",
      price: 0,
      priceLabel: "Có trên Buffet & Set 550k/650k",
      inBuffet: true,
      buffetLineOnly: true,
      badge: "Dẻo thơm cốm mới",
      suitability: "Bùi ngọt • Hợp mâm cỗ gia tiên",
      tasteTags: ["creative-fun", "elder-kids"],
      image: "./assets/images/food/food-18.webp",
      imageFallback: "./assets/images/food/food-18.jpg",
      ingredients: "Cốm non dẻo, đậu xanh đồ chín, khoai môn Lệ Phố tán mịn, hạt sen và vừng trắng chiên vàng ráo dầu.",
      desc: "Những viên khoai môn Lệ Phố và chả cốm vàng ươm xuất hiện trên mâm cỗ 550k – 650k, vỏ ngoài giòn nhẹ mà bên trong dẻo bùi thơm phức.",
      healthNote: "Khoai môn và đậu xanh giàu kali, chất xơ hòa tan và vitamin nhóm B tốt cho tim mạch."
    },
    {
      id: "pizza-rau-cu-thuan-chay",
      category: "artisan",
      name: "Pizza Rau Củ Phô Mai Thuần Chay Đút Lò",
      price: 0,
      priceLabel: "Có trên Đảo Buffet",
      inBuffet: true,
      buffetLineOnly: true,
      badge: "Trẻ nhỏ mê tít",
      suitability: "Giao thoa Á – Âu cho bé & bạn trẻ",
      tasteTags: ["creative-fun", "elder-kids"],
      image: "./assets/images/food/food-61.webp",
      imageFallback: "./assets/images/food/food-61.jpg",
      ingredients: "Đế bánh bột mì ủ men tươi cán mỏng, sốt cà chua chín cây, ngô ngọt, ớt chuông, nấm mỡ và phô mai thuần thực vật.",
      desc: "Chiếc pizza nướng nóng giòn rụm trên thớt gỗ mộc, phủ lớp phô mai hạt điều kéo sợi thơm ngậy khiến các bạn nhỏ thích mê khi đi ăn chay cùng gia đình.",
      healthNote: "100% không bơ sữa động vật (không lactose), dễ tiêu hóa cho cả trẻ nhỏ nhạy cảm đường ruột."
    },

    // --- 4. MÓN CHÍNH, NẤM HẦU THỦ & MÓN KHO ĐƯA CƠM (10 món chuẩn bảng Set Cỗ) ---
    {
      id: "nam-hau-thu-sot-tieu-den",
      category: "main",
      name: "Nấm Hầu Thủ Thượng Hạng Sốt Tiêu Đen / Xào Sả Ớt",
      price: 85000,
      inBuffet: true,
      buffetLineOnly: false,
      badge: "Đặc sản Set 750k & 1.100k",
      suitability: "Bổ não & dạ dày • Đậm đà sang trọng",
      tasteTags: ["vip-host", "elder-kids", "clean-zen"],
      image: "./assets/images/food/food-21.webp",
      imageFallback: "./assets/images/food/food-21.jpg",
      ingredients: "Nấm hầu thủ (nấm đầu khỉ) tươi áp chảo vàng hai mặt, sốt tiêu đen Phú Quốc sánh quyện hoặc xào sả ớt Tây Bắc thơm nồng.",
      desc: "Ngôi sao của Mâm Cỗ 750.000đ (Nấm hầu thủ sốt tiêu đen) và Mâm Cỗ 1.100.000đ (Nấm hầu thủ xào sả ớt): từng thớ nấm dày, mềm ngọt đậm đà.",
      healthNote: "Nấm hầu thủ nổi tiếng với hoạt chất Hericenones hỗ trợ trí nhớ, phục hồi niêm mạc dạ dày và tăng cường miễn dịch."
    },
    {
      id: "nam-dui-ga-kho-tieu",
      category: "main",
      name: "Nấm Đông Cô & Đùi Gà Kho Tiêu Xanh Nồi Đất",
      price: 75000,
      inBuffet: true,
      buffetLineOnly: false,
      badge: "Đưa cơm số 1",
      suitability: "Ấm tỳ vị • Món chính mọi Set Cỗ",
      tasteTags: ["vip-host", "elder-kids", "clean-zen"],
      image: "./assets/images/food/food-53.webp",
      imageFallback: "./assets/images/food/food-53.jpg",
      ingredients: "Nấm đông cô tươi khía hoa cúc, nấm đùi gà non, nước dừa xiêm, tương đậu nành ủ chum và chùm tiêu xanh Phú Quốc.",
      desc: "Món kho chủ lực trong các bảng thực đơn Set Cỗ 500k–750k và Đảo Buffet: mũ nấm dày thịt thấm đẫm nước kho dừa xiêm sóng sánh.",
      healthNote: "Nấm đông cô chứa lentinan hỗ trợ miễn dịch và giảm cholesterol; tiêu xanh làm ấm dạ dày ngày mưa lạnh."
    },
    {
      id: "bo-kho-chay-banh-bao",
      category: "main",
      name: "Bò Kho Thuần Chay Thảo Mộc & Bánh Bao Chiên/Hấp",
      price: 75000,
      inBuffet: true,
      buffetLineOnly: false,
      badge: "Món chính Set 500k–1.100k",
      suitability: "Mềm thơm • Chấm bánh bao cực cuốn",
      tasteTags: ["vip-host", "creative-fun", "elder-kids"],
      image: "./assets/images/food/food-32.webp",
      imageFallback: "./assets/images/food/food-32.jpg",
      ingredients: "Chân nấm hương và đạm đậu nành hầm mềm cùng cà rốt, khoai tây, sả cây, quế hồi thảo mộc, nước dừa tươi; dùng kèm bánh bao.",
      desc: "Món hầm sánh đỏ thơm lừng thảo mộc xuất hiện trong thực đơn chính thức từ Set Cỗ 500k đến 1.100k, chấm kèm bánh bao nóng hổi.",
      healthNote: "Giàu đạm thực vật và beta-carotene từ cà rốt hầm mềm, rất dễ nhai nuốt cho cả ông bà và trẻ nhỏ."
    },
    {
      id: "suon-non-chay-chua-ngot",
      category: "main",
      name: "Sườn Non Thuần Chay Rim Sốt Chua Ngọt",
      price: 68000,
      inBuffet: true,
      buffetLineOnly: false,
      badge: "Đậm đà bắt cơm",
      suitability: "Hài hòa chua ngọt • Trẻ nhỏ rất thích",
      tasteTags: ["creative-fun", "elder-kids"],
      image: "./assets/images/food/food-14.webp",
      imageFallback: "./assets/images/food/food-14.jpg",
      ingredients: "Sườn non làm từ váng đậu nành & củ sen áp chảo vàng, rim sốt cà chua, dứa chín, ớt chuông Đà Lạt và vừng trắng.",
      desc: "Một trong 3 lựa chọn món mặn chính của các Set Cỗ Liên Hoa (cùng Nấm kho tiêu xanh và Bò kho), vị chua ngọt hài hòa cực kỳ đưa cơm.",
      healthNote: "Vị chua ngọt tự nhiên từ dứa và cà chua chín cây kích thích vị giác, giàu vitamin C."
    },
    {
      id: "cha-gio-rong-bien-la-lot",
      category: "main",
      name: "Giò Bò Chay & Giò Nấm Hương Hấp Lá Chuối",
      price: 60000,
      inBuffet: true,
      buffetLineOnly: false,
      badge: "Món truyền thống Set Cỗ",
      suitability: "Thơm tiêu sọ • Không thể thiếu trên mâm cúng",
      tasteTags: ["vip-host", "elder-kids", "clean-zen"],
      image: "./assets/images/food/food-58.webp",
      imageFallback: "./assets/images/food/food-58.jpg",
      ingredients: "Chân nấm hương giã tay, phù trúc tươi, tiêu sọ nguyên hạt, lá rong biển cuộn chặt trong lá chuối tươi hấp cách thủy.",
      desc: "Đĩa Giò nấm (Set 500k) và Giò bò chay (Set 600k–1.100k) thái khoanh tròn đầy đặn, giữ trọn độ dai giòn tự nhiên và hương thơm lá chuối.",
      healthNote: "Chế biến hấp cách thủy hạn chế tối đa dầu mỡ, giàu đạm thực vật sạch."
    },
    {
      id: "dau-hu-non-sot-dong-co",
      category: "main",
      name: "Đậu Hũ Non Bỏ Lò Sốt Nấm Đông Cô",
      price: 68000,
      inBuffet: true,
      buffetLineOnly: false,
      badge: "Mềm dịu",
      suitability: "Tuyệt vời cho người cao tuổi",
      tasteTags: ["elder-kids", "clean-zen"],
      image: "./assets/images/food/food-11.webp",
      imageFallback: "./assets/images/food/food-11.jpg",
      ingredients: "Đậu hũ non cắt khoanh tròn áp chảo vàng mặt, sốt nấm đông cô băm nhỏ, ngô non và rau mùi ta.",
      desc: "Khoanh đậu non béo mịn bên trong, xém vàng thơm lừng bên ngoài, ôm trọn phần nhân sốt nấm đậm đà dễ ăn cho cả gia đình.",
      healthNote: "Mềm ấm dễ nhai nuốt, cung cấp canxi và isoflavone thực vật tốt cho xương khớp cô chú trung niên."
    },
    {
      id: "rau-cu-luoc-kho-quet",
      category: "main",
      name: "Rau Củ Luộc Ngũ Sắc & Rau Xào Theo Mùa",
      price: 0,
      priceLabel: "Có trên Buffet & Set 600k–1.100k",
      inBuffet: true,
      buffetLineOnly: true,
      badge: "Thanh đạm đưa cơm",
      suitability: "Thực dưỡng • Ít dầu mỡ",
      tasteTags: ["vip-host", "elder-kids", "clean-zen"],
      image: "./assets/images/food/food-06.webp",
      imageFallback: "./assets/images/food/food-06.jpg",
      ingredients: "Súp lơ xanh, cà rốt, củ cải, su su, đậu bắp luộc giữ màu xanh ngọc hoặc rau xào nấm tươi theo mùa, chấm muối vừng / kho quẹt chay.",
      desc: "Đĩa rau củ luộc / rau xào theo mùa trong các Set Cỗ 600k–1.100k và Đảo Buffet, giữ trọn vị ngọt giòn tự nhiên của nông sản tươi.",
      healthNote: "Giữ trọn gần như 100% vitamin tự nhiên, hỗ trợ kiểm soát đường huyết và mỡ máu."
    },
    {
      id: "mang-tay-xao-nam-quy",
      category: "main",
      name: "Măng Tây Xanh Xào Nấm Bạch Tuyết & Hạt Điều",
      price: 0,
      priceLabel: "Có trên Đảo Buffet",
      inBuffet: true,
      buffetLineOnly: true,
      badge: "Món sang bàn tiệc",
      suitability: "Giòn ngọt • Giàu axit folic",
      tasteTags: ["vip-host", "clean-zen"],
      image: "./assets/images/food/food-38.webp",
      imageFallback: "./assets/images/food/food-38.jpg",
      ingredients: "Đọt măng tây xanh non, nấm bạch tuyết, cà rốt tỉa hoa, đậu Hà Lan và hạt điều Bình Phước rang bùi.",
      desc: "Đọt măng tây xào lửa lớn giữ trọn độ giòn mọng và sắc xanh ngọc bích, hòa cùng nấm tươi ngọt lịm trên bàn tiệc tiếp khách.",
      healthNote: "Măng tây rất giàu glutathione và folate tự nhiên, giúp giải độc gan và bảo vệ hệ tim mạch."
    },
    {
      id: "canh-duong-sinh-nam-sen",
      category: "main",
      name: "Canh Chuối Đậu / Canh Măng / Canh Chua Liên Hoa",
      price: 65000,
      inBuffet: true,
      buffetLineOnly: false,
      badge: "3 Vị canh Set Cỗ",
      suitability: "Ấm bụng • Linh hoạt chọn theo khẩu vị",
      tasteTags: ["vip-host", "elder-kids", "clean-zen"],
      image: "./assets/images/food/food-41.webp",
      imageFallback: "./assets/images/food/food-41.jpg",
      ingredients: "Gia chủ tùy chọn 1 trong 3 vị canh truyền thống: Canh chuối đậu om nghệ tía tô sánh bùi, Canh măng nấm cổ truyền hoặc Canh chua dọc mùng dứa chín thanh mát.",
      desc: "Bộ 3 món canh chuẩn mực khép lại mọi mâm cỗ Liên Hoa từ 500k đến 1.100k cũng như trên quầy nồi Inox giữ nhiệt của Đảo Buffet.",
      healthNote: "Nước canh ninh từ củ quả suốt 8 giờ kết hợp lá tía tô, nghệ tươi giúp ấm tỳ vị và dễ tiêu hóa."
    },

    // --- 5. XÔI XÉO, CƠM SEN, MIẾN XÀO & BÚN (6 món) ---
    {
      id: "xoi-xeo-hat-sen",
      category: "rice",
      name: "Xôi Xéo Đậu Xanh Hạt Sen & Nấm Hương",
      price: 0,
      priceLabel: "Có trên Buffet & Set 600k",
      inBuffet: true,
      buffetLineOnly: true,
      badge: "Đặc sản Set 600k",
      suitability: "Dẻo thơm • Trang nghiêm mâm cúng",
      tasteTags: ["vip-host", "elder-kids"],
      image: "./assets/images/food/food-15.webp",
      imageFallback: "./assets/images/food/food-15.jpg",
      ingredients: "Gạo nếp cái hoa vàng đồ chín dẻo, đậu xanh đồ nắm thái lát mỏng, hạt sen bùi, nấm hương rim và ruốc nấm thơm.",
      desc: "Đĩa xôi xéo vàng óng ả có mặt trong bảng thực đơn Set Cỗ 600.000đ và các mâm cúng Rằm, hạt nếp căng bóng quyện đậu xanh bùi béo.",
      healthNote: "Cung cấp năng lượng bền bỉ từ nếp cái hoa vàng và đạm thực vật từ đậu xanh, hạt sen."
    },
    {
      id: "bi-ngo-hat-sen-bo-lo",
      category: "rice",
      name: "Cơm Hoàng Kim Hạt Sen Đút Lò Trái Ớt Chuông",
      price: 0,
      priceLabel: "Đặt theo bàn / Tiệc",
      inBuffet: true,
      buffetLineOnly: false,
      badge: "Tuyệt phẩm bàn tiệc",
      suitability: "Món tâm điểm Tiếp khách & Gia đình",
      tasteTags: ["vip-host", "creative-fun", "elder-kids"],
      image: "./assets/images/food/food-50.webp",
      imageFallback: "./assets/images/food/food-50.jpg",
      ingredients: "Trái ớt chuông vàng ngọt mọng bỏ lò, gạo tám thơm rang nghệ tươi, hạt sen Huế, nấm đông cô, đậu Hà Lan và hạt điều.",
      desc: "Trái ớt chuông vàng óng đút lò thơm dịu ôm trọn phần cơm hạt sen hoàng kim dẻo bùi bên trong — sắc vàng rực rỡ sang trọng trên bàn tiệc chay.",
      healthNote: "Ớt chuông vàng giàu Vitamin C gấp 3 lần cam tươi, quyện hạt sen bùi giúp dưỡng tâm, đẹp da và rất dễ tiêu hóa."
    },
    {
      id: "com-hat-sen-la-sen",
      category: "rice",
      name: "Cơm Gạo Lứt Đỏ Hạt Sen Ủ Lá Sen Tươi",
      price: 85000,
      inBuffet: true,
      buffetLineOnly: false,
      badge: "Dưỡng tâm",
      suitability: "Thực dưỡng • Tốt cho đường huyết",
      tasteTags: ["vip-host", "elder-kids", "clean-zen"],
      image: "./assets/images/food/food-01.webp",
      imageFallback: "./assets/images/food/food-01.jpg",
      ingredients: "Gạo lứt huyết rồng ngâm mềm đồ chín dẻo, hạt sen tươi, đậu đỏ, nấm hương và lá sen tươi ủ hương.",
      desc: "Hạt cơm gạo lứt tím đỏ dẻo mềm không hề khô cứng, thấm đẫm hương thơm thanh khiết của lá sen đồng nội và vị bùi của hạt sen.",
      healthNote: "Chỉ số đường huyết thấp (GI thấp), giàu vitamin B1 và chất xơ cám gạo, cực kỳ phù hợp cho người ăn thực dưỡng, tiểu đường."
    },
    {
      id: "com-chien-trai-thom",
      category: "rice",
      name: "Cơm Chiên Trái Thơm Hạt Điều Ngũ Sắc",
      price: 79000,
      inBuffet: true,
      buffetLineOnly: false,
      badge: "Tròn vị",
      suitability: "Dễ ăn cho cả gia đình",
      tasteTags: ["creative-fun", "elder-kids"],
      image: "./assets/images/food/food-35.webp",
      imageFallback: "./assets/images/food/food-35.jpg",
      ingredients: "Gạo dẻo chiên tơi, dứa chín cắt hạt lựu, đậu Hà Lan, ngô ngọt, cà rốt, nấm hương và hạt điều rang.",
      desc: "Hạt cơm săn tơi ánh vàng quyện vị chua ngọt tự nhiên của dứa chín tới và độ giòn bùi của hạt điều rang mới.",
      healthNote: "Bromelain tự nhiên trong trái dứa giúp tiêu hóa tốt, mang lại nguồn năng lượng tươi mới."
    },
    {
      id: "mi-xao-gion-nam",
      category: "rice",
      name: "Miến Dong Xào Nấm Quý & Rau Củ Thập Cẩm",
      price: 75000,
      inBuffet: true,
      buffetLineOnly: false,
      badge: "Món chính Set 700k & 800k",
      suitability: "Dai ngon không dính • Đủ rau nấm",
      tasteTags: ["vip-host", "creative-fun", "clean-zen"],
      image: "./assets/images/food/food-33.webp",
      imageFallback: "./assets/images/food/food-33.jpg",
      ingredients: "Miến dong làng So sợi dai trong, nấm hương rừng, mộc nhĩ, nấm đùi gà, cà rốt, cải ngọt, giá đỗ và rau mùi.",
      desc: "Đĩa miến xào thập cẩm nóng hổi trong bảng thực đơn Set Cỗ 700.000đ – 800.000đ và Đảo Buffet: sợi miến săn tơi thấm vị ngọt nấm rừng.",
      healthNote: "Miến nguyên chất từ củ dong riềng có chỉ số đường huyết thấp, mát lành và giàu chất xơ."
    },
    {
      id: "bun-tron-nam-bo-chay",
      category: "rice",
      name: "Bún / Phở Chay Nước Củ Quả Ninh 8 Giờ",
      price: 0,
      priceLabel: "Có trên Đảo Buffet",
      inBuffet: true,
      buffetLineOnly: true,
      badge: "Nước dùng 8 tiếng",
      suitability: "Nóng hổi • Ấm bụng trưa & tối",
      tasteTags: ["creative-fun", "elder-kids", "clean-zen"],
      image: "./assets/images/food/food-60.webp",
      imageFallback: "./assets/images/food/food-60.jpg",
      ingredients: "Bánh phở / bún tươi, giò nấm thái lát, đậu hũ ky, nấm tươi, rau thơm và nước dùng ninh suốt 8 giờ từ củ sen, mía lau, táo đỏ.",
      desc: "Quầy bún phở chan nóng tại chỗ trên Đảo Buffet Suối Sen và cũng là tâm hồn của chương trình Phở Chay 0 Đồng thiện nguyện của quán.",
      healthNote: "Thanh nhẹ không nặng bụng, nước dùng ngọt tự nhiên từ rau củ không gây khát nước."
    },

    // --- 6. LẨU CHAY DƯỠNG SINH SUM VẦY (3 món — Phục vụ cả tuần từ Thứ 2 đến CN) ---
    {
      id: "lau-nam-lien-hoa",
      category: "hotpot",
      name: "Lẩu Nấm Liên Hoa Ninh Củ Quả 8 Giờ (3–4 Người)",
      price: 249000,
      inBuffet: false,
      buffetLineOnly: false,
      badge: "Ninh củ quả 8h",
      suitability: "Phục vụ cả tuần (Thứ 2 – Chủ Nhật)",
      tasteTags: ["vip-host", "elder-kids", "clean-zen"],
      image: "./assets/images/food/food-54.webp",
      imageFallback: "./assets/images/food/food-54.jpg",
      ingredients: "Nước lẩu hầm 8 tiếng từ củ sen, mía lau, táo đỏ, kỷ tử; mẹt nhúng gồm nấm đùi gà, nấm kim châm, nấm bào ngư, đậu hũ non, váng đậu, rau theo mùa và bún/mì.",
      desc: "Nồi lẩu tâm điểm của Liên Hoa phục vụ xuyên suốt các ngày trong tuần (kể cả Thứ 2, 3, 5, 6), càng nhúng nấm tươi nước lẩu càng ngọt thanh.",
      healthNote: "Tổng hợp beta-glucan từ nhiều loại nấm tươi giúp tăng đề kháng, hoàn toàn không gây khát nước sau bữa ăn."
    },
    {
      id: "lau-truong-tho-dong-trung",
      category: "hotpot",
      name: "Lẩu Trường Thọ Đông Trùng & Đại Mẹt Nấm Quý (4–6 Người)",
      price: 0,
      priceLabel: "Đặt theo bàn / Tiệc",
      inBuffet: false,
      buffetLineOnly: false,
      badge: "Đại tiệc bồi bổ",
      suitability: "Tiếp khách quý & Mừng thọ ông bà",
      tasteTags: ["vip-host", "elder-kids", "clean-zen"],
      image: "./assets/images/food/food-16.webp",
      imageFallback: "./assets/images/food/food-16.jpg",
      ingredients: "Nước cốt thảo mộc đông trùng hạ thảo, đẳng sâm nhẹ, táo đỏ, hạt sen; đại mẹt 8 loại nấm quý, đậu hũ tươi, ngô ngọt và rau mầm.",
      desc: "Phiên bản lẩu dưỡng sinh thượng hạng dành cho bàn 4–6 thực khách với đại mẹt nấm tươi đầy đặn bày trí sang trọng.",
      healthNote: "Bồi bổ nguyên khí, ấm thận khỏe phổi, đặc biệt ý nghĩa khi thết đãi cha mẹ, ông bà và đối tác trân quý."
    },
    {
      id: "lau-thai-chay",
      category: "hotpot",
      name: "Lẩu Thái Tomyum Bách Thảo Chua Cay (3–4 Người)",
      price: 229000,
      inBuffet: false,
      buffetLineOnly: false,
      badge: "Ấm nồng bắt vị",
      suitability: "Họp nhóm bạn trẻ ngày se lạnh",
      tasteTags: ["creative-fun"],
      image: "./assets/images/food/food-09.webp",
      imageFallback: "./assets/images/food/food-09.jpg",
      ingredients: "Sả cây đập dập, riềng non, lá chanh Thái, cà chua, dứa thơm, cốt dừa nhẹ cùng mẹt nấm, đậu hũ ky, phù trúc và rau nhúng.",
      desc: "Hương thơm nồng nàn của sả riềng lá chanh hòa cùng vị chua thanh cay nhẹ cuốn hút, quây quần xì xụp cực kỳ ấm cúng.",
      healthNote: "Tinh dầu thảo mộc tự nhiên từ sả, riềng, lá chanh giúp giải cảm, làm ấm cơ thể nhanh chóng."
    },

    // --- 7. TRÀ THIỀN, SINH TỐ XANH & QUẦY CHÈ 9 VỊ (5 món) ---
    {
      id: "tra-man-thao-moc",
      category: "drink",
      name: "Trà Mận Thảo Mộc Liên Hoa",
      price: 39000,
      inBuffet: false,
      buffetLineOnly: false,
      badge: "Đặc chế riêng",
      suitability: "Thanh mát • Giàu Vitamin C",
      tasteTags: ["creative-fun", "clean-zen"],
      image: "./assets/images/drinks/traman-02.webp",
      imageFallback: "./assets/images/drinks/traman-02.jpg",
      ingredients: "Mận hậu chín ngâm đường phèn vàng, cốt trà thảo mộc thanh nhẹ, lát cam tươi và lá bạc hà.",
      desc: "Thức uống giải nhiệt được yêu thích bậc nhất tại quán với sắc đỏ hồng tự nhiên từ trái mận chín và hậu vị trà thơm mát.",
      healthNote: "Hỗ trợ tiêu hóa sau bữa ăn, bổ sung chất chống oxy hóa anthocyanin tự nhiên từ vỏ mận."
    },
    {
      id: "sinh-to-cai-kale-tao-xanh",
      category: "drink",
      name: "Sinh Tố Xanh Cải Kale, Bơ Tươi & Táo Xanh",
      price: 0,
      priceLabel: "Đặt theo bàn / Tiệc",
      inBuffet: false,
      buffetLineOnly: false,
      badge: "Thanh lọc xanh",
      suitability: "Ít ngọt • Sạch lành trẻ hóa",
      tasteTags: ["creative-fun", "clean-zen"],
      image: "./assets/images/drinks/drink-03.webp",
      imageFallback: "./assets/images/drinks/drink-03.jpg",
      ingredients: "Lá cải xoăn (Kale) tươi sạch, bơ sáp, táo xanh giòn, chút mật mía thanh nhẹ xay mịn tươi tại quầy.",
      desc: "Ly sinh tố xanh ngọc mát lành, sánh mịn không hề ngái mùi rau nhờ tỷ lệ phối trộn hài hòa giữa bơ sáp và táo xanh.",
      healthNote: "Dồi dào diệp lục (chlorophyll), vitamin K và chất xơ giúp kiềm hóa cơ thể, thanh lọc nhẹ nhàng."
    },
    {
      id: "che-duong-nhan",
      category: "drink",
      name: "Quầy Chè 9 Vị Tự Chọn (Chè Cốm, Tàu Hũ, Thạch Hoa Đậu Biếc)",
      price: 35000,
      inBuffet: true,
      buffetLineOnly: false,
      badge: "Miễn phí trong Buffet",
      suitability: "Thanh mát • Đẹp da an thần",
      tasteTags: ["vip-host", "creative-fun", "elder-kids", "clean-zen"],
      image: "./assets/images/drinks/drink-02.webp",
      imageFallback: "./assets/images/drinks/drink-02.jpg",
      ingredients: "Chè đỗ đen, Chè cốm hạt sen, Tàu hũ tươi, Thạch găng, Thạch hoa đậu biếc, Trân châu sắc màu, Nước cốt dừa, Nước đường gừng và Chè dưỡng nhan tuyết yến.",
      desc: "Thực khách ăn Buffet được thưởng thức miễn phí không giới hạn tại Quầy Chè 9 món tự chọn với biển tên từng thố rõ ràng (ảnh thực tế IMG_5694).",
      healthNote: "Nấu hoàn toàn bằng đường phèn và nguyên liệu thảo mộc tự nhiên giúp thanh nhiệt, mát gan."
    },
    {
      id: "tra-hoa-cuc-mat-ong",
      category: "drink",
      name: "Ấm Trà Hoa Cúc Kim Cương Táo Đỏ (2–4 Người)",
      price: 45000,
      inBuffet: false,
      buffetLineOnly: false,
      badge: "Thư giãn",
      suitability: "Ấm dịu cho ông bà & sau bữa tối",
      tasteTags: ["vip-host", "elder-kids", "clean-zen"],
      image: "./assets/images/drinks/drink-08.webp",
      imageFallback: "./assets/images/drinks/drink-08.jpg",
      ingredients: "Bông cúc kim cương sấy lạnh nguyên đóa, táo đỏ thái lát, kỷ tử Ninh Hạ và cỏ ngọt/mật ong tùy chọn.",
      desc: "Ấm trà thủy tinh đặt trên đế nến giữ ấm lung linh, hương hoa cúc lan tỏa dịu nhẹ cho cuộc trò chuyện thêm sâu lắng.",
      healthNote: "Giúp sáng mắt, hạ hỏa, làm dịu thần kinh và hỗ trợ giấc ngủ sâu êm ái."
    },
    {
      id: "tra-sen-am-gom-tu-sa",
      category: "drink",
      name: "Ấm Trà Sen Thưởng Thiền Gốm Mộc (2–4 Người)",
      price: 0,
      priceLabel: "Đặt theo bàn / Tiệc",
      inBuffet: false,
      buffetLineOnly: false,
      badge: "Trà đạo tiếp khách",
      suitability: "Đàm đạo Tầng 2 • Sang trọng",
      tasteTags: ["vip-host", "clean-zen"],
      image: "./assets/images/drinks/drink-09.webp",
      imageFallback: "./assets/images/drinks/drink-09.jpg",
      ingredients: "Trà xanh búp cổ thụ ướp gạo sen thơm thanh khiết, pha trong bộ ấm chén gốm mộc giữ nhiệt chuẩn vị.",
      desc: "Chén trà trong xanh ngát hương sen tịnh khiết, lựa chọn hoàn hảo để khép lại buổi tiếp khách đối tác hoặc đàm đạo nơi Tầng 2.",
      healthNote: "Hoạt chất L-theanine trong trà sen giúp tinh thần minh mẫn, tĩnh tại mà không gây bồn chồn."
    }
  ],

  // 08 GÓI MÂM CỖ CHAY CHÍNH THỨC (Chuẩn 100% theo 7 ảnh chụp mâm thật & 5 bảng thực đơn Set Cỗ trong D:\Lienhoa)
  feastAndWedding: {
    weddingVideo: {
      title: "Thực Tế Tiệc Cưới Chay & Đại Tiệc Chay Thanh Tao Tại Liên Hoa",
      src: "./assets/videos/tiec-cuoi-chay.mp4",
      poster: "./assets/images/posters/tiec-cuoi-chay-poster.webp"
    },
    extraEventVideos: [
      {
        title: "Mâm Cỗ Chay Cúng Rằm & Gia Tiên Trang Nghiêm",
        src: "./assets/videos/mam-co-chay.mp4",
        poster: "./assets/images/posters/mam-co-chay-poster.webp"
      },
      {
        title: "Không Khí Đón Khách Ngày Mùng 1 Đầu Tháng",
        src: "./assets/videos/mung-1-lien-hoa.mp4",
        poster: "./assets/images/posters/mung-1-lien-hoa-poster.webp"
      }
    ],
    policies: [
      "Niêm yết minh bạch toàn bộ 08 mức Mâm cỗ trọn gói từ 500.000đ đến 1.100.000đ kèm cả ảnh chụp mâm cỗ thật lẫn bảng thực đơn gốc của nhà hàng.",
      "Mỗi mâm đều có các món linh hoạt lựa chọn (ví dụ chọn Nấm kho tiêu xanh / Sườn chua ngọt / Bò kho + bánh bao; hoặc Canh măng / Canh chua / Canh chuối đậu) và hỗ trợ nấu riêng Không Ngũ Vị Tân.",
      "Nhận tổ chức trọn gói Tiệc cưới chay, Lễ hằng thuận, Đại lễ mừng thọ, Tân gia tại nhà hàng và giao mâm cỗ nóng tận cửa tại TP. Hải Dương.",
      "Đặt cỗ lẻ vui lòng báo trước 3–4 giờ; đặt cỗ ngày Rằm/Mùng 1 hoặc tiệc đoàn từ 3 mâm vui lòng đặt trước tối thiểu 24 giờ qua Hotline/Zalo 0933.286.133 (có xuất hóa đơn VAT 8%)."
    ],
    packages: [
      {
        id: "set-500",
        name: "Set Cỗ Chay An Lạc 500.000đ",
        price: 500000,
        dishCount: "07 món chuẩn bảng thực đơn",
        guests: "4 – 6 thực khách / mâm",
        badge: "Có bảng thực đơn gốc",
        image: "./assets/images/setco/set-500.000.webp",
        imageFallback: "./assets/images/setco/set-500.000.jpg",
        boardImage: "./assets/images/setco/board-set-500.webp",
        boardImageFallback: "./assets/images/setco/board-set-500.jpg",
        desc: "Mâm cỗ 7 món gọn gàng, thanh tịnh đúng theo bảng thực đơn Set Cỗ 500.000đ của Liên Hoa Chay — phù hợp bữa cơm gia đình hoặc mâm cúng gia tiên hàng tháng.",
        sampleDishes: [
          "1. Giò nấm Liên Hoa hấp lá chuối",
          "2. Nem thính Liên Hoa cuốn lá sung",
          "3. Bắp ram chiên cốm giòn ngọt",
          "4. Gỏi cuốn sắc màu (hoặc Phở cuốn)",
          "5. Nộm rong sụn (hoặc Salad theo mùa)",
          "6. Nấm kho tiêu xanh (hoặc Sườn chua ngọt / Bò kho + bánh bao)",
          "7. Canh măng (hoặc Canh chua / Canh chuối đậu)"
        ]
      },
      {
        id: "set-550",
        name: "Set Cỗ Chay Thanh Tịnh 550.000đ",
        price: 550000,
        dishCount: "08 món đầy đặn",
        guests: "5 – 6 thực khách / mâm",
        badge: "Ảnh chụp mâm thật",
        image: "./assets/images/setco/set-550.000.webp",
        imageFallback: "./assets/images/setco/set-550.000.jpg",
        boardImage: "./assets/images/setco/board-set-500.webp",
        boardImageFallback: "./assets/images/setco/board-set-500.jpg",
        desc: "Nâng cấp từ Set 500.000đ với 8 đĩa món bày biện cân đối trên mẹt: bổ sung thêm đĩa Khoai môn Lệ Phố / Chả cốm chiên vàng rụm cho mâm cúng thêm sung túc.",
        sampleDishes: [
          "1. Giò nấm Liên Hoa hấp lá chuối",
          "2. Nem thính Liên Hoa cuốn lá sung",
          "3. Bắp ram chiên cốm giòn ngọt",
          "4. Khoai môn Lệ Phố / Chả cốm chiên vàng (6 viên)",
          "5. Gỏi cuốn sắc màu (hoặc Phở cuốn)",
          "6. Nộm rong sụn thanh mát",
          "7. Nấm kho tiêu xanh (hoặc Sườn chua ngọt / Bò kho + bánh bao)",
          "8. Canh chuối đậu (hoặc Canh măng / Canh chua)"
        ]
      },
      {
        id: "set-600",
        name: "Set Cỗ Chay Viên Mãn 600.000đ",
        price: 600000,
        dishCount: "09 món chuẩn bảng thực đơn",
        guests: "6 thực khách / mâm",
        badge: "Có bảng thực đơn gốc",
        image: "./assets/images/setco/set-600.000.webp",
        imageFallback: "./assets/images/setco/set-600.000.jpg",
        boardImage: "./assets/images/setco/board-set-600.webp",
        boardImageFallback: "./assets/images/setco/board-set-600.jpg",
        desc: "Mâm cỗ 9 món truyền thống chuẩn theo bảng Set Cỗ 600.000đ của nhà hàng: có thêm Xôi xéo (hoặc Bánh bao nấm hương), Giò bò chay và đĩa Rau xào/luộc theo mùa.",
        sampleDishes: [
          "1. Xôi xéo hạt sen (hoặc Bánh bao nấm hương hấp)",
          "2. Giò bò chay Liên Hoa",
          "3. Nem thính cuốn lá sung",
          "4. Bắp ram chiên cốm",
          "5. Gỏi cuốn sắc màu (hoặc Phở cuốn)",
          "6. Salad đồng quê (hoặc Nộm)",
          "7. Rau xào theo mùa (hoặc Rau củ luộc)",
          "8. Nấm kho tiêu xanh (hoặc Sườn chua ngọt / Bò kho + bánh bao)",
          "9. Canh măng (hoặc Canh chua / Canh chuối đậu)"
        ]
      },
      {
        id: "set-650",
        name: "Mâm Cỗ Chay Cúng Rằm Truyền Thống",
        price: 650000,
        dishCount: "09 món đặc tuyển",
        guests: "6 – 7 thực khách / mâm",
        badge: "Đặt nhiều nhất dịp Rằm",
        image: "./assets/images/setco/set-650.000.webp",
        imageFallback: "./assets/images/setco/set-650.000.jpg",
        boardImage: "./assets/images/setco/board-set-600.webp",
        boardImageFallback: "./assets/images/setco/board-set-600.jpg",
        desc: "Gói mâm cỗ 650.000đ rất được ưa chuộng dịp Rằm, Mùng 1 và giỗ chạp: hội tụ cả Bánh bao nấm hương hấp lẫn Chả cốm / Khoai môn chiên vàng cùng món Bò kho chay.",
        sampleDishes: [
          "1. Bánh bao nấm hương hấp tạo hình",
          "2. Khoai môn Lệ Phố / Chả cốm chiên vàng",
          "3. Giò bò chay (hoặc Giò nấm)",
          "4. Nem thính Liên Hoa cuốn lá sung",
          "5. Bắp ram chiên cốm giòn tan",
          "6. Gỏi cuốn sắc màu (hoặc Phở cuốn)",
          "7. Nộm rong sụn & Rau củ luộc ngũ sắc",
          "8. Bò kho chay + bánh bao (hoặc Nấm kho tiêu xanh / Sườn chua ngọt)",
          "9. Canh chuối đậu (hoặc Canh măng / Canh chua)"
        ]
      },
      {
        id: "set-700",
        name: "Set Cỗ Chay Đoàn Viên 700.000đ",
        price: 700000,
        dishCount: "10 món chuẩn bảng thực đơn",
        guests: "6 – 8 thực khách / mâm",
        badge: "Có bảng thực đơn gốc",
        image: "./assets/images/setco/set-700.000.webp",
        imageFallback: "./assets/images/setco/set-700.000.jpg",
        boardImage: "./assets/images/setco/board-set-700.webp",
        boardImageFallback: "./assets/images/setco/board-set-700.jpg",
        desc: "Mâm cỗ 10 món đầy đặn đúng theo bảng Set Cỗ 700.000đ chính chủ: bổ sung đĩa Miến xào thập cẩm (hoặc Nem hoa quả) và Salad hoa quả tươi mát.",
        sampleDishes: [
          "1. Nem thính Liên Hoa",
          "2. Giò bò chay hấp lá chuối",
          "3. Bánh bao nấm hương hấp",
          "4. Bắp ram chiên cốm",
          "5. Miến xào thập cẩm (hoặc Nem hoa quả)",
          "6. Phở cuốn (hoặc Gỏi cuốn sắc màu)",
          "7. Salad hoa quả tươi (hoặc Nộm)",
          "8. Rau xào theo mùa (hoặc Rau củ luộc)",
          "9. Nấm kho tiêu xanh (hoặc Sườn chua ngọt / Bò kho + bánh bao)",
          "10. Canh chua (hoặc Canh măng / Canh chuối đậu)"
        ]
      },
      {
        id: "set-750",
        name: "Set Cỗ Chay Phú Quý 750.000đ",
        price: 750000,
        dishCount: "10 món có Nấm Hầu Thủ",
        guests: "7 – 8 thực khách / mâm",
        badge: "Có bảng thực đơn gốc",
        image: "./assets/images/setco/set-700.000.webp",
        imageFallback: "./assets/images/setco/set-700.000.jpg",
        boardImage: "./assets/images/setco/board-set-750.webp",
        boardImageFallback: "./assets/images/setco/board-set-750.jpg",
        desc: "Chuẩn theo bảng thực đơn Set Cỗ 750.000đ của Liên Hoa Chay: nâng cấp với tuyệt phẩm dưỡng sinh Nấm hầu thủ sốt tiêu đen đậm đà sang trọng.",
        sampleDishes: [
          "1. Nem thính Liên Hoa",
          "2. Giò bò chay hấp lá chuối",
          "3. Bánh bao nấm hương hấp",
          "4. Bắp ram chiên cốm",
          "5. Nấm hầu thủ thượng hạng sốt tiêu đen",
          "6. Phở cuốn (hoặc Gỏi cuốn sắc màu)",
          "7. Salad hoa quả tươi (hoặc Nộm)",
          "8. Rau xào theo mùa (hoặc Rau củ luộc)",
          "9. Nấm kho tiêu xanh (hoặc Sườn chua ngọt / Bò kho + bánh bao)",
          "10. Canh chua (hoặc Canh măng / Canh chuối đậu)"
        ]
      },
      {
        id: "set-800",
        name: "Set Cỗ Chay Hưng Thịnh 800.000đ",
        price: 800000,
        dishCount: "10 – 11 món kèm Sushi chay",
        guests: "8 thực khách / mâm",
        badge: "Ảnh chụp mâm thật",
        image: "./assets/images/setco/set-800.000.webp",
        imageFallback: "./assets/images/setco/set-800.000.jpg",
        boardImage: "./assets/images/setco/board-set-750.webp",
        boardImageFallback: "./assets/images/setco/board-set-750.jpg",
        desc: "Mâm cỗ 800.000đ thịnh soạn (ảnh chụp thực tế set-800.000) nổi bật với đĩa Sushi cuộn sắc cam đặc biệt, Miến xào, Bánh bao nấm hương và Bò kho chay.",
        sampleDishes: [
          "1. Đĩa Sushi cuộn sắc cam thuần chay đặc biệt",
          "2. Bánh bao nấm hương hấp tạo hình",
          "3. Miến dong xào nấm & rau củ",
          "4. Nem thính Liên Hoa cuốn lá sung",
          "5. Giò bò chay hấp lá chuối",
          "6. Bắp ram chiên cốm giòn ngọt",
          "7. Gỏi cuốn sắc màu (hoặc Phở cuốn)",
          "8. Nộm rong sụn thanh mát",
          "9. Rau củ luộc ngũ sắc",
          "10. Bò kho chay + bánh bao (hoặc Nấm kho) & Canh chuối đậu"
        ]
      },
      {
        id: "set-1000",
        name: "Đại Tiệc Cỗ Chay Thượng Hạng 1.000k – 1.100k",
        price: 1100000,
        dishCount: "11 món thượng hạng",
        guests: "8 – 10 thực khách / mâm",
        badge: "Thố đồng Mix Sushi & Nấm hầu thủ",
        image: "./assets/images/setco/set-1.000.000.webp",
        imageFallback: "./assets/images/setco/set-1.000.000.jpg",
        boardImage: "./assets/images/setco/board-set-1100.webp",
        boardImageFallback: "./assets/images/setco/board-set-1100.jpg",
        desc: "Gói yến tiệc chay cao cấp nhất cho Tiệc cưới chay, Lễ hằng thuận, Mừng thọ & Tiếp khách VIP: quy tụ Thố đồng Mix Sushi & Sashimi chay nhiều tầng và Nấm hầu thủ xào sả ớt (Set 1.000.000đ – 1.100.000đ theo bảng thực đơn gốc).",
        sampleDishes: [
          "1. Thố đồng Mix Sushi & Sashimi chay nhiều tầng",
          "2. Nấm hầu thủ thượng hạng xào sả ớt",
          "3. Bánh bao nấm hương hấp tạo hình",
          "4. Nem thính Liên Hoa cuốn lá sung",
          "5. Giò bò chay hấp lá chuối",
          "6. Bắp ram chiên cốm giòn tan",
          "7. Phở cuốn (hoặc Gỏi cuốn sắc màu)",
          "8. Nộm rong sụn (hoặc Salad)",
          "9. Rau củ luộc ngũ sắc (hoặc Rau xào theo mùa)",
          "10. Bò kho + bánh bao (hoặc Sườn chua ngọt / Nấm kho tiêu xanh)",
          "11. Canh chuối đậu (hoặc Canh măng / Canh chua)"
        ]
      }
    ]
  },

  founderAndKitchen: {
    name: "Chị Nguyễn Thị Thạo & Đội Ngũ Căn Bếp Liên Hoa",
    role: "Người gieo duyên sáng lập & Tập thể đầu bếp, nhân viên phục vụ tại Hải Dương",
    quote: "“Mỗi đĩa rau sạch, mỗi nồi nước dùng ninh suốt 8 giờ đều được chuẩn bị bằng tấm lòng hiếu kính như nấu cho chính cha mẹ và người thân trong gia đình.”",
    paragraphs: [
      "Giữa nhịp sống bận rộn tại thành phố Hải Dương, chị Nguyễn Thị Thạo cùng tập thể đầu bếp Liên Hoa Chay luôn giữ vững nguyên tắc: bếp phải sạch từ gốc, nguyên liệu phải tươi mới mỗi sớm mai và lời chào đón khách phải luôn hiền hòa, chu đáo.",
      "Dù là một suất Buffet Thứ 4 hay cuối tuần ấm cúng, một mâm cỗ cúng gia tiên ngày Rằm hay cả trăm bàn tiệc cưới thuần chay trọng đại — từng món ăn bước ra khỏi gian bếp đều gửi gắm ước nguyện mang lại thân khỏe, tâm an và niềm vui đoàn viên cho mọi gia đình."
    ],
    portrait: "./assets/images/staff/staff-12.webp",
    portraitFallback: "./assets/images/staff/staff-12.jpg",
    kitchenPhotos: [
      { src: "./assets/images/staff/staff-01.webp", fallback: "./assets/images/staff/staff-01.jpg", caption: "Tập thể đầu bếp Liên Hoa Chay bên đài sen gỗ" },
      { src: "./assets/images/staff/staff-02.webp", fallback: "./assets/images/staff/staff-02.jpg", caption: "Những người giữ lửa tận tâm đứng sau hơn 35–40+ món chay tươi nóng" },
      { src: "./assets/images/staff/staff-05.webp", fallback: "./assets/images/staff/staff-05.jpg", caption: "Đội ngũ nhân viên phục vụ nhẹ nhàng, lễ phép với người lớn tuổi" }
    ]
  },

  shortReels: [
    {
      id: "reel-buffet-weekend",
      tag: "Buffet Cuối Tuần",
      title: "Đại Tiệc Buffet Chay 35+ Món Nóng Hổi Thứ 7 & CN",
      src: "./assets/videos/buffet-cuoi-tuan.mp4",
      poster: "./assets/images/posters/buffet-cuoi-tuan-poster.webp"
    },
    {
      id: "reel-tra-man",
      tag: "Thức Uống Thảo Mộc",
      title: "Trà Mận Thảo Mộc Thanh Mát Tự Nhiên",
      src: "./assets/videos/video-story-tra-man.mp4",
      poster: "./assets/images/posters/video-story-tra-man-poster.webp"
    },
    {
      id: "reel-pho-0d",
      tag: "Thiện Nguyện",
      title: "Ấm Áp Phở Chay 0 Đồng Sẻ Chia Yêu Thương",
      src: "./assets/videos/pho-chay-0-dong.mp4",
      poster: "./assets/images/posters/pho-chay-0-dong-poster.webp"
    },
    {
      id: "reel-buffet-wed",
      tag: "Buffet Thứ Tư 129k",
      title: "Không Khí Thưởng Chay Thứ Tư Thanh Tịnh",
      src: "./assets/videos/buffet-thu-tu.mp4",
      poster: "./assets/images/posters/buffet-thu-tu-poster.webp"
    },
    {
      id: "reel-zen-space",
      tag: "Khoảng Lặng",
      title: "Góc Thưởng Trà Yên Tĩnh Dịu Mắt",
      src: "./assets/videos/khong-gian-yen-tinh.mp4",
      poster: "./assets/images/posters/khong-gian-yen-tinh-poster.webp"
    },
    {
      id: "reel-moment-01",
      tag: "Thực Tế Quán #01",
      title: "Thực Khách Sum Vầy Thưởng Thức Món Chay",
      src: "./assets/videos/khoanh-khac-thuc-te-01.mp4",
      poster: "./assets/images/posters/khoanh-khac-thuc-te-01-poster.webp"
    },
    {
      id: "reel-moment-02",
      tag: "Thực Tế Quán #02",
      title: "Quầy Món Nóng Bày Trí Tinh Tế Sạch Sẽ",
      src: "./assets/videos/khoanh-khac-thuc-te-02.mp4",
      poster: "./assets/images/posters/khoanh-khac-thuc-te-02-poster.webp"
    },
    {
      id: "reel-moment-03",
      tag: "Thực Tế Quán #03",
      title: "Bữa Cơm Chay Đoàn Viên Ngày Rằm",
      src: "./assets/videos/khoanh-khac-thuc-te-03.mp4",
      poster: "./assets/images/posters/khoanh-khac-thuc-te-03-poster.webp"
    },
    {
      id: "reel-moment-06",
      tag: "Thực Tế Quán #04",
      title: "Bếp Liên Hoa Chăm Chút Món Mới Trong Ngày",
      src: "./assets/videos/khoanh-khac-thuc-te-06.mp4",
      poster: "./assets/images/posters/khoanh-khac-thuc-te-06-poster.webp"
    }
  ],

  testimonials: [
    {
      name: "Cô Minh Tâm",
      role: "Phật tử Chùa Đống Cao • Khách ăn chay trường",
      quote: "Tàu hũ Liên Hoa béo mịn, nước lẩu ngọt thanh tự nhiên không hề có vị mì chính. Ngày Rằm và Mùng 1 quầy Buffet 169k lên hơn 40 món rất phong phú, quán còn chu đáo nấu riêng món không hành tỏi khi đoàn Phật tử dặn trước.",
      rating: 5
    },
    {
      name: "Anh Tuấn Vũ",
      role: "Doanh nhân tại P. Tứ Minh, TP. Hải Dương",
      quote: "Mình thường đặt bàn trà trên Tầng 2 để tiếp đối tác. Không gian gỗ lịch sự, đỗ ô tô ngay cửa, món Nấm hầu thủ sốt tiêu đen, Thố Mix Sushi chay và Lẩu trường thọ ai ăn cũng khen tinh tế.",
      rating: 5
    },
    {
      name: "Gia đình chị Mai Lan",
      role: "Khách quen cuối tuần & Đặt cỗ Rằm tại Hải Dương",
      quote: "Thứ 4 và cuối tuần đưa ông bà cùng hai bé ra ăn Buffet 129k (bé nhà mình cao 1m15 vé chỉ 65k, bé út dưới 1m được miễn phí). Các bé mê tít Bánh bao nấm hương với Bắp ram chiên cốm, ông bà thì ưng quầy chè 9 vị.",
      rating: 5
    }
  ],

  seoArticles: [
    {
      id: "quan-chay-ngon-hai-duong",
      tag: "Điểm Hẹn Hải Dương",
      readTime: "4 phút đọc",
      title: "Lịch & Bảng Giá Buffet Chay Liên Hoa Hải Dương Chuẩn Nhất Cho Cả Gia Đình",
      excerpt: "Cập nhật lịch phục vụ Đảo Buffet Suối Sen Thứ 4, Thứ 7 & Chủ Nhật (129.000đ/người lớn, trẻ em 65.000đ) và Đại Tiệc Buffet Rằm – Mùng 1 (169.000đ) tại Lô 94.7 Trường Chinh.",
      image: "./assets/images/space/space-07.webp",
      imageFallback: "./assets/images/space/space-07.jpg",
      content: [
        "Khi đi ăn cùng đại gia đình ba thế hệ tại Hải Dương, một nhà hàng lý tưởng cần dung hòa được cả 3 yếu tố: món ăn mềm ấm thanh lành cho ông bà, hương vị phong phú hấp dẫn cho các bạn trẻ & trẻ nhỏ, cùng lối đi tầng 1 bằng phẳng và chỗ đỗ xe thuận tiện.",
        "Tọa lạc tại Lô 94.7 đường Trường Chinh (phường Tứ Minh), Nhà hàng Chay Liên Hoa phục vụ Đảo Buffet Suối Sen vào Thứ 4, Thứ 7 & Chủ Nhật với mức vé 129.000đ/người lớn, 65.000đ/trẻ em (1m–1,3m) và miễn phí cho bé dưới 1m. Vào ngày Rằm và Mùng 1 Âm lịch, nhà hàng mở Đại Tiệc Buffet 40+ món với giá 169.000đ/người lớn và 85.000đ/trẻ em.",
        "Vào các ngày Thứ 2, Thứ 3, Thứ 5 và Thứ 6, thực khách có thể thưởng thức không gian yên tĩnh với thực đơn Gọi món nóng tại bàn, Lẩu nấm ninh củ quả 8 giờ và dịch vụ đặt mâm cỗ theo yêu cầu."
      ]
    },
    {
      id: "dat-mam-co-chay-ngay-ram",
      tag: "Mâm Cỗ Truyền Thống",
      readTime: "4 phút đọc",
      title: "Chi Tiết 08 Gói Mâm Cỗ Chay Từ 500.000đ Đến 1.100.000đ Tại Liên Hoa Hải Dương",
      excerpt: "Tham khảo bảng thực đơn gốc từng mâm cỗ 7–11 món (Nem thính, Giò bò chay, Bắp ram chiên cốm, Bánh bao nấm, Nấm hầu thủ, Thố Mix Sushi) giao nóng tận nhà.",
      image: "./assets/images/setco/set-650.000.webp",
      imageFallback: "./assets/images/setco/set-650.000.jpg",
      content: [
        "Mâm cỗ chay dâng cúng Phật và gia tiên ngày Rằm, Mùng 1, lễ Vu Lan hay ngày giỗ thể hiện tấm lòng hiếu kính trọn vẹn của con cháu. Tại Liên Hoa Chay Hải Dương, cả 08 gói mâm cỗ từ 500.000đ đến 1.100.000đ đều có bảng thực đơn đánh số rõ ràng từ 7 đến 11 món.",
        "Ngay từ Set 500.000đ (7 món), mâm cỗ đã đầy đủ Giò nấm, Nem thính, Bắp ram chiên cốm, Gỏi cuốn sắc màu, Nộm rong sụn, Nấm kho tiêu xanh (hoặc Sườn chua ngọt / Bò kho + bánh bao) và Canh măng (hoặc Canh chua / Canh chuối đậu). Các gói 750.000đ – 1.100.000đ nâng cấp thêm Nấm hầu thủ sốt tiêu đen / xào sả ớt và Thố đồng Mix Sushi & Sashimi chay sang trọng.",
        "Nếu gia đình theo nếp chay tịnh nghiêm ngặt kiêng ngũ vị tân (không hành, tỏi, hẹ, kiệu, nén), quý khách chỉ cần ghi chú trong phiếu đặt mâm để bếp trưởng chuẩn bị nồi nấu riêng biệt."
      ]
    },
    {
      id: "dinh-duong-chay-du-dam",
      tag: "Dinh Dưỡng Thực Dưỡng",
      readTime: "4 phút đọc",
      title: "Giá Trị Dưỡng Sinh Của Nấm Hầu Thủ, Rong Sụn & Nước Dùng Ninh Củ Quả 8 Giờ",
      excerpt: "Công thức phối hợp bộ ba Nấm quý – Họ đậu – Các loại hạt giúp bữa ăn thuần chay tại Liên Hoa cung cấp trọn vẹn axit amin thiết yếu cho mọi lứa tuổi.",
      image: "./assets/images/food/food-06.webp",
      imageFallback: "./assets/images/food/food-06.jpg",
      content: [
        "Nhiều người mới bắt đầu ăn chay thường lo ngại thiếu hụt đạm hoặc nhanh đói. Thực tế, khi biết kết hợp đa dạng đạm thực vật từ đậu hũ non, phù trúc cùng các loại nấm quý (nấm hầu thủ, nấm đông cô, nấm đùi gà, tuyết nhĩ) và hạt (hạt sen, hạt điều, vừng), cơ thể nhận đủ toàn bộ axit amin thiết yếu mà không gánh thêm cholesterol.",
        "Tại gian bếp Liên Hoa, các món như Nấm hầu thủ sốt tiêu đen, Nộm rong sụn ngó sen, Bánh bao nấm hương hấp hay Rau củ luộc ngũ sắc luôn giữ lượng dầu ở mức tối thiểu và ưu tiên hấp – hầm chậm.",
        "Nhờ đó sau bữa ăn, thực khách luôn cảm thấy no êm, nhẹ bụng, tinh thần tỉnh táo thay vì cảm giác nặng nề thường gặp ở các bữa tiệc nhiều đạm động vật."
      ]
    },
    {
      id: "tiec-cuoi-chay-hai-duong",
      tag: "Tiệc Cưới & Tiếp Khách",
      readTime: "4 phút đọc",
      title: "Xu Hướng Tiệc Cưới Chay, Lễ Hằng Thuận & Tiếp Khách Quý Tại Hải Dương",
      excerpt: "Vì sao ngày càng nhiều gia đình và doanh nhân lựa chọn bàn tiệc chay thanh lịch để ghi dấu ngày trọng đại và đón tiếp đối tác?",
      image: "./assets/images/space/space-08.webp",
      imageFallback: "./assets/images/space/space-08.jpg",
      content: [
        "Một bàn tiệc sang trọng ngày nay không còn đo bằng sự cầu kỳ quá tải mà đo bằng sự tinh tế, an lành và chu đáo dành cho sức khỏe khách mời. Tiệc cưới thuần chay, Lễ hằng thuận hay Tiệc mừng thọ ông bà tại Liên Hoa mang đến bầu không khí ấm cúng, thanh nhã hiếm có.",
        "Bên cạnh sự kiện lớn, khu vực phòng trà Tầng 2 của nhà hàng cũng trở thành điểm hẹn quen thuộc của giới doanh nhân và chuyên gia tại Hải Dương khi cần không gian yên tĩnh bàn công việc, thưởng thức Súp đông trùng, Thố Mix Sushi chay và ấm trà sen tĩnh tâm.",
        "Nhà hàng hỗ trợ đặt thử mâm trước cho tiệc cưới/sự kiện đoàn lớn và cung cấp đầy đủ chứng từ, hóa đơn VAT 8% của Công ty TNHH Liên Hoa Sinh Thái."
      ]
    }
  ],

  // 6 Câu hỏi giải đáp nhanh (Chuẩn hóa 100% theo bảng giá thật IMG_5694.HEIC)
  faqs: [
    {
      q: "Lịch phục vụ và giá vé Buffet chay tại Liên Hoa Hải Dương như thế nào?",
      a: "Theo bảng giá niêm yết tại quầy: (1) Thứ 4, Thứ 7 & Chủ Nhật: Người lớn 129.000đ/khách, Trẻ em (cao 1m – dưới 1,3m) 65.000đ/khách; (2) Ngày Rằm (15 ÂL) & Mùng 1 (01 ÂL): Người lớn 169.000đ/khách, Trẻ em (1m – dưới 1,3m) 85.000đ/khách; (3) Trẻ em dưới 1m đi kèm người lớn được MIỄN PHÍ 100%. Vào Thứ 2, Thứ 3, Thứ 5 & Thứ 6 (trừ ngày trùng Rằm/Mùng 1), nhà hàng phục vụ Menu Gọi món nóng, Lẩu chay ninh củ quả 8 giờ và Đặt mâm cỗ / tiệc đoàn. Giờ mở cửa: Trưa từ 11h00 (11:00–13:30) và Tối từ 18h00 (18:00–20:30)."
    },
    {
      q: "Giá vé Buffet đã bao gồm quầy Chè, Trà thảo mộc và thuế VAT chưa?",
      a: "Vé Buffet (129.000đ / 169.000đ) ĐÃ BAO GỒM trọn gói toàn bộ các quầy món nóng, món cuốn, súp, bún/phở cùng Quầy Chè 9 món tự chọn (chè đỗ đen, chè cốm, tàu hũ, thạch găng, thạch hoa đậu biếc...) và trà thảo mộc tại quầy. Giá niêm yết chưa bao gồm thuế VAT 8% (quý cơ quan, doanh nghiệp cần xuất hóa đơn đỏ VAT công ty sẽ cộng thêm 8% theo quy định)."
    },
    {
      q: "Nhà hàng có chỗ đỗ ô tô và không gian yên tĩnh để tiếp khách không?",
      a: "Có ạ. Nhà hàng nằm ngay mặt đại lộ Trường Chinh (Lô 94.7, đối diện đường Hoàng Quốc Việt) với mặt tiền thoáng rộng đỗ nhiều xe ô tô 4–45 chỗ miễn phí ngay cửa. Tầng 2 có khu bàn trà thiền và góc ngồi riêng tư rất lịch sự để tiếp đối tác hoặc họp mặt gia đình."
    },
    {
      q: "Quán có phục vụ chay trường kiêng hành tỏi (không ngũ vị tân) và món mềm cho ông bà, trẻ nhỏ không?",
      a: "Dạ hoàn toàn có ạ. Với các món gọi lẻ và 08 gói mâm cỗ đặt trước, bếp Liên Hoa sẵn sàng chế biến riêng KHÔNG hành, tỏi, hẹ, kiệu, nén cho quý Phật tử. Thực đơn cũng có rất nhiều món súp kem, tàu hũ non, bánh bao nấm hương hấp, bắp ram chiên cốm và canh hầm mềm cho ông bà và các bé."
    },
    {
      q: "08 gói Mâm cỗ chay từ 500.000đ đến 1.100.000đ được chọn món như thế nào?",
      a: "Mỗi gói mâm cỗ từ 500k (7 món), 550k (8 món), 600k–650k (9 món), 700k–800k (10 món) đến 1.000k–1.100k (11 món) đều có bảng thực đơn gốc rõ ràng. Gia chủ được tùy chọn món kho/mặn (Nấm kho tiêu xanh / Sườn chua ngọt / Bò kho + bánh bao) và món canh (Canh măng / Canh chua / Canh chuối đậu) theo đúng sở thích gia đình."
    },
    {
      q: "Đặt mâm cỗ chay giao tận nhà hoặc đặt Tiệc cưới chay cần báo trước bao lâu?",
      a: "Với ngày thường (1–2 mâm), quý khách chỉ cần đặt trước 3–4 tiếng để bếp nấu mới nóng hổi. Vào cao điểm ngày Mùng 1, ngày Rằm hoặc đặt từ 3 mâm trở lên, quý khách vui lòng đặt trước tối thiểu 24 giờ qua Zalo/Hotline 0933.286.133 (Ms. Thạo) để nhà hàng chuẩn bị chu toàn và giao đúng giờ cúng lễ."
    }
  ],

  // Cổng kết nối nhận đơn tự động qua Google Trang Tính (Tùy chọn: dán URL Apps Script vào đây khi cần)
  bookingWebhookUrl: "",

  // Từ điển chuyển ngữ nhanh Việt – Trung – Anh phục vụ thực khách & chuyên gia tại Hải Dương
  i18n: {
    vi: {
      navBuffet: "ĐẢO BUFFET",
      navMenu: "THỰC ĐƠN CHAY",
      navFeast: "08 MÂM CỖ",
      navSpace: "TRẢI NGHIỆM",
      navBlog: "CẨM NANG",
      btnBookHeader: "Đặt bàn",
      cartLabel: "Giỏ món",
      heroEyebrow: "Đệ Nhất Buffet Chay Suối Sen Tại Hải Dương • 129.000đ (Thứ 4, 7, CN) & 169.000đ (Rằm, Mùng 1)",
      heroLine1: "Đảo Buffet Chay Suối Sen",
      heroLine2: "Thưởng Thức 35+ Món Tươi Nóng,",
      heroLine3: "Trọn Vị Ngọt Lành Ninh 8 Giờ.",
      heroSub: "Điểm hẹn ẩm thực thuần chay hàng đầu tại Lô 94.7 đại lộ Trường Chinh (P. Tứ Minh, TP. Hải Dương) — Đảo Buffet Suối Sen 35+ món Thứ 4, Thứ 7 & Chủ Nhật chỉ 129.000đ/người lớn (Trẻ em 65.000đ), Đại Tiệc Buffet Rằm & Mùng 1 (169.000đ), thực đơn Gọi món – Lẩu chay Thứ 2, 3, 5, 6 và 08 gói Mâm cỗ – Tiệc cưới chay trọn gói.",
      heroCtaBuffet: "Đặt vé Buffet 129k ngay",
      heroCtaExplore: "Xem lịch & 06 quầy Buffet",
      heroFilm: "Xem phim quán",
      buffetSectionTitle: "Đảo Buffet Suối Sen Khói Sương — Đại Tiệc 35+ Món Chay Tươi Nóng",
      menuSectionTitle: "41+ Món Chay Đặc Sắc Trên Đảo Buffet & Thực Đơn Gọi Thêm",
      feastSectionTitle: "Trọn Vẹn Hiếu Kính Với 08 Gói Mâm Cỗ Có Bảng Thực Đơn Gốc",
      bookingSectionTitle: "Giữ Bàn Buffet & Đặt Mâm Cỗ Nhanh Gọn Không Cần Tài Khoản",
      btnDriverCard: "🚕 Thẻ Đưa Tài Xế / 问路卡",
      btnPrintQuote: "🖨️ In thực đơn & báo giá",
      fabCall: "Gọi ngay",
      fabZalo: "Nhắn Zalo",
      fabBook: "Đặt Buffet",
      fabMap: "Chỉ đường"
    },
    zh: {
      navBuffet: "莲花素食自助",
      navMenu: "精选素食菜单",
      navFeast: "08款素食宴席",
      navSpace: "雅致空间",
      navBlog: "养生指南",
      btnBookHeader: "立即订座",
      cartLabel: "已选餐单",
      heroEyebrow: "海阳市首选素食自助餐厅 • 周三/六/日 129,000盾 • 初一/十五 169,000盾",
      heroLine1: "莲花雾泉素食自助岛",
      heroLine2: "畅享 35+ 道现做热素菜，",
      heroLine3: "八小时慢熬蔬果清甜高汤。",
      heroSub: "坐落于海阳市长征大道 94.7 号（四明坊，近大安与 VSIP 工业园）— 周三、周六、周日供应 35+ 道纯素自助餐（成人 129,000 越盾，1m-1.3m儿童 65,000 越盾，1m以下免费）；农历初一、十五盛大自助（成人 169,000 越盾）；周一、二、四、五供应单点热菜、养生火锅及 8 款素食宴席（50万-110万盾），支持开具 8% VAT 发票。",
      heroCtaBuffet: "预订 129k 自助餐位",
      heroCtaExplore: "查看时间表与 06 大餐台",
      heroFilm: "观看餐厅实景",
      buffetSectionTitle: "莲花雾泉自助餐岛 — 35+ 道新鲜热素食与 9 款养生甜品台",
      menuSectionTitle: "41+ 道招牌素食（官方自助餐票、猴头菇、素寿司与养生火锅）",
      feastSectionTitle: "08 款官方素食宴席套餐（500,000盾至 1,100,000盾附原版菜单）",
      bookingSectionTitle: "一触快速预订餐位与宴席（支持 Zalo / 短信直发 / 打印报价单）",
      btnDriverCard: "🚕 出租车司机问路卡",
      btnPrintQuote: "🖨️ 打印餐单与报价",
      fabCall: "电话联系",
      fabZalo: "Zalo 咨询",
      fabBook: "预订自助",
      fabMap: "地图导航"
    },
    en: {
      navBuffet: "LOTUS BUFFET",
      navMenu: "VEGAN MENU",
      navFeast: "08 BANQUET SETS",
      navSpace: "OUR SPACES",
      navBlog: "WELLNESS",
      btnBookHeader: "Book Table",
      cartLabel: "Selection",
      heroEyebrow: "Hai Duong's Premier Vegan Buffet • 129k (Wed, Sat, Sun) & 169k (Lunar 1st & 15th)",
      heroLine1: "Misty Lotus Vegan Buffet",
      heroLine2: "Enjoy 35+ Fresh Daily Dishes,",
      heroLine3: "8-Hour Slow-Simmered Broth.",
      heroSub: "Located at Lot 94.7 Truong Chinh Blvd, Tu Minh Ward, Hai Duong City — enjoy our 35+ dish vegan buffet every Wed, Sat & Sun for 129,000 VND/adult (Kids 1m–1.3m: 65,000 VND, under 1m Free), Grand Lunar 1st & 15th Buffet (169,000 VND), Mon/Tue/Thu/Fri à-la-carte & hotpot dining, private 2nd-floor tea rooms, and 8 official banquet packages (500k–1,100k VND).",
      heroCtaBuffet: "Book 129k Buffet Now",
      heroCtaExplore: "Schedule & 6 Buffet Stations",
      heroFilm: "Watch Film",
      buffetSectionTitle: "Misty Lotus Stream Buffet — 35+ Fresh Hot Dishes & 9-Dessert Bar",
      menuSectionTitle: "41+ Signature Dishes Across Our Buffet Line, Sushi & Hotpot Menu",
      feastSectionTitle: "08 Official Vegan Banquet Packages (500k – 1,100k VND With Menu Boards)",
      bookingSectionTitle: "1-Tap Table & Banquet Reservation (Zalo, Pre-filled SMS & Printable Quote)",
      btnDriverCard: "🚕 Show Taxi Driver Card",
      btnPrintQuote: "🖨️ Print Menu & Quote",
      fabCall: "Call Now",
      fabZalo: "Zalo Chat",
      fabBook: "Book Buffet",
      fabMap: "Directions"
    }
  }
};
