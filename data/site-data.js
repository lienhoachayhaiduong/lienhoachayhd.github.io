/**
 * DỮ LIỆU TRUNG TÂM DUY NHẤT — NHÀ HÀNG CHAY LIÊN HOA HẢI DƯƠNG
 * ============================================================================
 * Hướng dẫn dành cho Chủ quán / Quản lý:
 * - Chỉ cần mở tệp này bằng Notepad để đổi giá, sửa tên món hoặc thay ảnh mới.
 * - Khi có bộ ảnh chụp mới từ quán, chỉ cần chép ảnh vào ./assets/images/food/
 *   rồi đổi đường dẫn ở dòng "image" của món tương ứng.
 * - Tất cả đường dẫn ảnh & video đều dùng tương đối "./assets/..." để chạy mượt
 *   cả trên máy tính lẫn trên https://lienhoachayhaiduong.vn/.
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
      hours: "Trưa 11:00 – 13:30 & Tối 18:00 – 20:30 (Phục vụ tất cả các ngày trong tuần)",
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
    eyebrow: "Không Gian Ẩm Thực Thuần Chay & Tiệc Chay Thanh Tịnh • TP. Hải Dương",
    manifestoLines: [
      "Dưỡng Thân Bằng Vị Ngọt Thuần Khiết Của Đất Mẹ,",
      "An Tâm Giữa Nếp Gỗ Trầm Ấm Dịu Êm,",
      "Sáng Trí Trong Từng Khoảnh Khắc Sum Vầy."
    ],
    subtitle: "Chốn dừng chân thanh lịch tại Lô 94.7 đại lộ Trường Chinh — nơi hội tụ Đảo Buffet Suối Sen 35+ món hàng ngày 119.000đ, thực đơn 41+ món chay dưỡng sinh ninh củ quả 8 giờ và dịch vụ Mâm cỗ – Tiệc cưới chay trọn gói.",
    heroImage: "./assets/images/space/space-10.webp",
    heroImageFallback: "./assets/images/space/space-10.jpg",
    filmSrc: "./assets/videos/video-lien-hoa-chay.mp4",
    filmPoster: "./assets/images/posters/video-lien-hoa-chay-poster.webp",
    filmTitle: "Phim Giới Thiệu Toàn Cảnh Nhà Hàng Chay Liên Hoa Hải Dương",
    orbitalDishes: [
      {
        dishId: "com-cuon-ngu-sac",
        label: "Cơm Cuộn Ngũ Sắc",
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
        label: "Gỏi Ngó Sen Tươi",
        image: "./assets/images/food/food-17.webp",
        fallback: "./assets/images/food/food-17.jpg",
        pos: "bottom-right"
      },
      {
        dishId: "nam-dui-ga-kho-tieu",
        label: "Nấm Đông Cô Khía Hoa",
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
        label: "Đảo Buffet Suối Sen 119.000đ"
      },
      {
        num: "41",
        sup: "+",
        value: "41+ Thực Đơn",
        label: "Món Ký Danh & Thực Dưỡng"
      },
      {
        num: "08",
        sup: "giờ",
        value: "Ninh Củ Quả 8h",
        label: "Ngọt Thanh Không Mì Chính"
      },
      {
        num: "07",
        sup: "gói",
        value: "07 Gói Mâm Cỗ",
        label: "Cúng Rằm & Tiệc Cưới Trọn Gói"
      }
    ]
  },

  // 4 Thẻ hành trình nhu cầu (Ngầm tối ưu trọn vẹn cho 4 nhóm tâm lý thực khách)
  journeyCards: [
    {
      id: "journey-vip",
      icon: "🍵",
      tag: "Nhanh Gọn • Riêng Tư • Chuẩn Mực",
      title: "Tiếp Khách Quý & Họp Mặt Tinh Tế",
      desc: "Không gian bàn trà Tầng 2 tĩnh lặng, lên món ký danh chuẩn giờ (Súp Đông Trùng, Cơm Bí Ngô Hạt Sen, Lẩu Trường Thọ), đỗ ô tô rộng ngay mặt đại lộ và xuất hóa đơn công ty đầy đủ.",
      ctaText: "Giữ bàn Tầng 2 trong 30 giây",
      actionType: "book-preset",
      presetZone: "Không Gian Tĩnh Lạc & Bàn Trà Thiền — Tầng 2",
      presetGuests: "4 người",
      presetNote: "Đặt bàn tiếp khách yên tĩnh trên Tầng 2, nhờ quán chuẩn bị thực đơn món ký danh."
    },
    {
      id: "journey-buffet",
      icon: "🪷",
      tag: "119.000đ • Đảo Suối Sen Khói Sương",
      title: "Hẹn Hò Bạn Bè & Thưởng Thức Buffet",
      desc: "Dạo bước quanh đảo suối sen làn sương mát lành với hơn 35 món đổi mới mỗi ngày: từ Phở cuốn, Nem sen, Nấm rang muối, Pizza đút lò tới quầy Chè dưỡng nhan 8 vị.",
      ctaText: "Khám phá Đảo Buffet 35+ món",
      actionType: "scroll-target",
      targetSelector: "#buffetShowcaseSection"
    },
    {
      id: "journey-family",
      icon: "💛",
      tag: "Ấm Áp Gia Đình • Hiếu Kính Ông Bà",
      title: "Sum Vầy Đa Thế Hệ & Cỗ Cúng Gia Tiên",
      desc: "Sảnh gỗ Tầng 1 phẳng rộng dễ đi lại cho các cụ cao tuổi, ghế em bé chu đáo, nhiều món hầm mềm ấm bụng dễ tiêu và 07 gói mâm cỗ Rằm – Mùng 1 giao nóng đúng giờ lễ.",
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
      desc: "Kiến trúc gỗ mái ngói Á Đông trầm ấm với đảo suối sen tầng 1 thoáng rộng, phòng trà vòm trăng tầng 2 yên tĩnh và bãi đỗ xe ô tô ngay cửa quán."
    },
    {
      icon: "🌱",
      title: "Nguyên Liệu Tươi Sạch Mỗi Sớm",
      desc: "Tuyển chọn 100% rau củ quả theo mùa tại nông trại uy tín cùng hơn 10 loại nấm quý, hạt dinh dưỡng — tuyệt đối không dùng chất bảo quản hay phẩm màu."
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
      title: "Không Giả Mặn Phẩm Màu",
      detail: "Tôn vinh trọn vẹn cấu trúc và sắc màu nguyên bản của nấm, đậu hũ non, củ sen, hạt sen."
    },
    {
      code: "03",
      title: "Hỗ Trợ Không Ngũ Vị Tân",
      detail: "Quý Phật tử ăn chay trường kiêng hành, tỏi, hẹ, kiệu, nén chỉ cần dặn trước — bếp nấu riêng tinh tịnh."
    },
    {
      code: "04",
      title: "Nấu Nóng Theo Khung Giờ",
      detail: "Thực phẩm sơ chế tươi mới mỗi ca Trưa (11h00) và Tối (18h00), không để món qua ngày."
    },
    {
      code: "05",
      title: "Giá Niêm Yết & Hóa Đơn VAT",
      detail: "Không tăng giá hay thu phụ phí dịp Rằm, Mùng 1, Lễ Tết; hỗ trợ xuất hóa đơn đỏ doanh nghiệp."
    }
  ],

  experienceRows: [
    {
      badge: "Nghệ Thuật Dưỡng – Vị – Thị",
      title: "Chậm Lại Giữa Lòng Phố Thị Để Thưởng Thức Bữa Cơm Lành",
      text: "Mỗi món ăn tại Liên Hoa Chay là sự cân bằng hài hòa giữa ba yếu tố: Dưỡng (bổ sung đạm thực vật và vi chất lành mạnh), Vị (đậm đà thanh thoát hợp khẩu vị người miền Bắc) và Thị (trình bày trang nhã trên gốm mộc, lá sen và tre đan).",
      imageMain: "./assets/images/buffet/buffet-88.webp",
      imageMainFallback: "./assets/images/buffet/buffet-88.jpg",
      imageSub: "./assets/images/food/food-50.webp",
      imageSubFallback: "./assets/images/food/food-50.jpg"
    },
    {
      badge: "Nếp Sống Sẻ Chia Tại Hải Dương",
      title: "Từ Bàn Cơm Đoàn Viên Đến Những Bát Phở Chay 0 Đồng Ấm Áp",
      text: "Hơn cả một nhà hàng ẩm thực chay, Liên Hoa mong muốn là mái nhà an lành cho các gia đình ba thế hệ mỗi dịp cuối tuần, nơi tổ chức Lễ hằng thuận – Mừng thọ trang nghiêm và duy trì đều đặn những buổi sáng trao gửi Phở Chay 0 Đồng ấm tình người.",
      imageMain: "./assets/images/buffet/buffet-84.webp",
      imageMainFallback: "./assets/images/buffet/buffet-84.jpg",
      imageSub: "./assets/images/moments/moment-01.webp",
      imageSubFallback: "./assets/images/moments/moment-01.jpg"
    }
  ],

  // Phân khu điểm nhấn số 1: Đảo Buffet Suối Sen 35+ Món (Mô hình chủ lực hàng đầu của quán)
  buffetShowcase: {
    eyebrow: "Đệ Nhất Buffet Chay Hải Dương • Trưa 11:00–13:30 & Tối 18:00–20:30",
    title: "Đảo Buffet Suối Sen Khói Sương — Đại Tiệc 35+ Món Chay Tươi Nóng",
    priceAdult: "119.000đ / thực khách",
    priceNote: "Phục vụ xuyên suốt Thứ 2 – Chủ Nhật (cả ngày thường lẫn Rằm, Mùng 1 — không phụ thu) • Đã bao gồm quầy Chè dưỡng sinh & Trà thảo mộc",
    lead: "Tâm điểm của Liên Hoa Chay là đảo suối sen uốn lượn tỏa làn sương thanh mát ngay sảnh Tầng 1, nơi thực khách thưởng thức không giới hạn hơn 35 món chay tươi nóng xoay vòng mỗi ngày trên 06 quầy bếp.",
    ticketTiers: [
      {
        id: "tier-adult",
        badge: "Vé tiêu chuẩn cả tuần",
        title: "Vé Buffet Người Lớn",
        priceText: "119.000đ / khách",
        detail: "Thưởng thức trọn gói không giới hạn 35+ món tại 06 quầy nóng – lạnh, phở/bún chan nước củ quả 8 giờ, chè dưỡng nhan & trà thảo mộc."
      },
      {
        id: "tier-kids",
        badge: "Thân thiện cho bé",
        title: "Ưu Đãi Trẻ Em Đi Cùng",
        priceText: "Tính theo chiều cao tại quầy",
        detail: "Miễn phí cho bé nhỏ bế tay, mức vé ưu đãi riêng cho trẻ em; có sẵn ghế em bé, Pizza đút lò, Bánh bao nấm & Cơm cuộn ngũ sắc."
      },
      {
        id: "tier-group",
        badge: "Đoàn 10 – 150+ khách",
        title: "Đặt Đoàn, Công Ty & Đạo Tràng",
        priceText: "Giữ khu riêng & Hóa đơn VAT",
        detail: "Xếp bàn dài sum họp hoặc khu riêng yên tĩnh, lên món nóng liên tục không chờ đợi, xuất đầy đủ hóa đơn đỏ doanh nghiệp."
      }
    ],
    rotationNote: "Thực đơn hơn 35 món trên Đảo Buffet được bếp trưởng luân phiên đổi mới mỗi ngày (vào ngày Mùng 1 & Rằm tăng cường lên 40+ món đặc sắc) để thực khách ghé ăn thường xuyên luôn thấy ngon miệng, mới lạ.",
    mainPhoto: {
      src: "./assets/images/buffet/buffet-34.webp",
      fallback: "./assets/images/buffet/buffet-34.jpg",
      caption: "Toàn cảnh Đảo Buffet Suối Sen tỏa khói sương thanh mát tại sảnh chính Liên Hoa Chay"
    },
    gallery: [
      {
        src: "./assets/images/buffet/buffet-89.webp",
        fallback: "./assets/images/buffet/buffet-89.jpg",
        caption: "Đông đảo gia đình và các bạn trẻ thưởng thức quầy Buffet chay ấm cúng"
      },
      {
        src: "./assets/images/buffet/buffet-40.webp",
        fallback: "./assets/images/buffet/buffet-40.jpg",
        caption: "Đĩa đại tiệc Phở cuốn ngũ sắc thanh mát cuốn tươi liên tục trong ngày"
      },
      {
        src: "./assets/images/buffet/buffet-62.webp",
        fallback: "./assets/images/buffet/buffet-62.jpg",
        caption: "Quầy Chè dưỡng nhan, chè sen cốm, sương sáo hạt chia và trà thảo mộc miễn phí"
      },
      {
        src: "./assets/images/buffet/buffet-67.webp",
        fallback: "./assets/images/buffet/buffet-67.jpg",
        caption: "Dãy thố sứ ủ nóng các món kho tộ, nấm xào và thức ăn kèm cơm dẻo"
      }
    ],
    stations: [
      {
        icon: "🥗",
        name: "Quầy Cuốn & Gỏi Thanh Mát",
        items: "Phở cuốn ngũ sắc, Nem Phùng chay lá sung, Gỏi ngó sen, Nộm đu đủ nấm đùi gà, Salad hoa quả sốt chanh dây."
      },
      {
        icon: "🥟",
        name: "Quầy Quà Quê & Món Chiên Ráo Dầu",
        items: "Nem sen giòn rụm, Phù trúc cuộn nấm, Nấm tươi rang muối tuyết, Nấm đậu xúc bánh đa, Khoai môn tẩm vừng, Bánh bao nấm."
      },
      {
        icon: "🍲",
        name: "Quầy Thố Nóng & Món Kho Đưa Cơm",
        items: "Nấm đùi gà kho tiêu xanh, Cà tím om chuối đậu, Đậu non sốt nấm đông cô, Rau củ luộc chấm kho quẹt, Cơm gạo lứt hạt sen."
      },
      {
        icon: "🍜",
        name: "Quầy Bún – Phở & Súp Nóng Tại Chỗ",
        items: "Phở chay & Bún nấm chan nước dùng củ quả ninh 8 giờ, Súp kem bí đỏ hoàng kim, Cháo nấm đông cô ấm bụng."
      },
      {
        icon: "🍕",
        name: "Quầy Giao Thoa Á – Âu Trẻ Trung",
        items: "Pizza rau củ phô mai thuần chay nướng giòn, Cơm cuộn rong biển bơ tươi, Mì xào giòn hoàng kim — các bé đặc biệt mê thích."
      },
      {
        icon: "🍧",
        name: "Quầy Chè Dưỡng Sinh & Trà Hoa",
        items: "Chè dưỡng nhan tuyết yến, Tàu hũ nước đường gừng ấm, Chè cốm hạt sen, Trái cây tươi theo mùa & Trà thảo mộc."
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

  // Bộ lọc nhanh theo nhu cầu thực tế (Ngầm khớp 4 nhóm tâm lý khách hàng)
  tasteFilters: [
    { id: "all", label: "Tất cả khẩu vị" },
    { id: "vip-host", label: "✨ Món ký danh tiếp khách" },
    { id: "creative-fun", label: "🎨 Đổi vị & Bạn trẻ mê thích" },
    { id: "elder-kids", label: "💛 Mềm ấm cho Ông Bà & Bé" },
    { id: "clean-zen", label: "🌿 Thực dưỡng ít dầu mỡ" }
  ],

  categories: [
    { id: "all", name: "Tất cả món" },
    { id: "buffet", name: "Buffet hàng ngày" },
    { id: "signature", name: "Súp, Gỏi & Khai vị" },
    { id: "artisan", name: "Món cuốn & Ăn chơi" },
    { id: "main", name: "Món chính & Kho tộ" },
    { id: "rice", name: "Cơm sen, Bún & Mì" },
    { id: "hotpot", name: "Lẩu chay dưỡng sinh" },
    { id: "drink", name: "Trà thiền & Chè dưỡng nhan" }
  ],

  // THỰC ĐƠN ĐẦY ĐỦ 39 MÓN TINH HOA (100% ghép ảnh thật tại bếp Liên Hoa)
  menu: [
    // --- 1. BUFFET CHỦ LỰC ---
    {
      id: "buffet-hang-ngay",
      category: "buffet",
      name: "Suất Buffet Chay Liên Hoa Hàng Ngày (35+ Món)",
      price: 119000,
      inBuffet: true,
      buffetLineOnly: false,
      badge: "Bán chạy số 1",
      suitability: "Phù hợp mọi lứa tuổi",
      tasteTags: ["vip-host", "creative-fun", "elder-kids", "clean-zen"],
      image: "./assets/images/buffet/buffet-01.webp",
      imageFallback: "./assets/images/buffet/buffet-01.jpg",
      ingredients: "Hơn 35 món nóng & lạnh đổi mới mỗi ngày: súp dưỡng sinh, phở cuốn, gỏi ngó sen, nem sen, nấm rang muối, kho tộ, pizza chay, chè tuyết yến và trà thảo mộc.",
      desc: "Thưởng thức không giới hạn đại tiệc hơn 35 món thuần chay trên đảo suối sen khói sương, phục vụ cả trưa và tối xuyên suốt tuần.",
      healthNote: "Cân bằng trọn vẹn 4 nhóm dưỡng chất thực vật từ rau xanh, củ quả, các loại hạt và nấm tươi trong ngày."
    },

    // --- 2. SÚP, GỎI & KHAI VỊ (10 món) ---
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
      priceLabel: "Có trong Buffet 119k",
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
      name: "Gỏi Ngó Sen Hoa Chuối Phù Trúc",
      price: 69000,
      inBuffet: true,
      buffetLineOnly: false,
      badge: "Thanh mát",
      suitability: "Giàu chất xơ • Kích thích vị giác",
      tasteTags: ["vip-host", "clean-zen"],
      image: "./assets/images/food/food-17.webp",
      imageFallback: "./assets/images/food/food-17.jpg",
      ingredients: "Ngó sen non trắng giòn, bắp chuối hột thái mỏng, phù trúc chiên phồng, lạc rang, rau răm và mắm chay ủ dứa.",
      desc: "Sự hòa quyện giòn tan giữa ngó sen non và hoa chuối đồng quê trong làn sốt mắm dứa chua ngọt thanh dịu, ăn kèm phồng chay.",
      healthNote: "Ngó sen giúp thanh tâm mát huyết; hoa chuối cung cấp chất xơ hòa tan hỗ trợ đường ruột khỏe mạnh."
    },
    {
      id: "nem-thinh-la-sung",
      category: "signature",
      name: "Nem Phùng Chay Trộn Thính Gạo Rang",
      price: 0,
      priceLabel: "Có trong Buffet 119k",
      inBuffet: true,
      buffetLineOnly: true,
      badge: "Đặc sản Bắc Bộ",
      suitability: "Hương vị truyền thống",
      tasteTags: ["vip-host", "creative-fun"],
      image: "./assets/images/food/food-07.webp",
      imageFallback: "./assets/images/food/food-07.jpg",
      ingredients: "Nấm đùi gà và nấm bào ngư hấp xé sợi, miến dong, thính gạo nếp cái hoa vàng rang tay, lá chanh non và lá sung tươi.",
      desc: "Phiên bản thuần chay tinh tế của thức quà Kinh Bắc: sợi nấm dai ngọt quyện thính gạo thơm lừng, cuốn lá sung chấm tương ớt chua ngọt.",
      healthNote: "Ít chất béo, giàu đạm nấm tự nhiên; lá sung và đinh lăng ăn kèm giúp tiêu thực, ấm bụng."
    },
    {
      id: "nom-du-du-nam-dui-ga",
      category: "signature",
      name: "Nộm Đu Đủ Xanh & Nấm Đùi Gà Áp Chảo",
      price: 0,
      priceLabel: "Có trong Buffet 119k",
      inBuffet: true,
      buffetLineOnly: true,
      badge: "Giòn mát",
      suitability: "Thanh lọc • Ít năng lượng",
      tasteTags: ["creative-fun", "clean-zen"],
      image: "./assets/images/buffet/buffet-50.webp",
      imageFallback: "./assets/images/buffet/buffet-50.jpg",
      ingredients: "Đu đủ xanh bào sợi ướp đá giòn, cà rốt, nấm đùi gà áp chảo, kinh giới, vừng rang và nước trộn chanh tắc.",
      desc: "Món nộm giòn sần sật đánh thức vị giác đầu bữa ăn với vị chua thanh tự nhiên từ trái tắc tươi và nấm áp chảo thơm bùi.",
      healthNote: "Enzyme papain tự nhiên trong đu đủ xanh giúp tiêu hóa đạm thực vật nhẹ nhàng, không đầy hơi."
    },
    {
      id: "salad-hoa-qua-bo-tuoi",
      category: "signature",
      name: "Salad Trái Cây Bơ Sáp & Hạt Điều Sốt Chanh Dây",
      price: 0,
      priceLabel: "Có trong Buffet 119k",
      inBuffet: true,
      buffetLineOnly: true,
      badge: "Tươi trẻ",
      suitability: "Đẹp da • Giàu vitamin",
      tasteTags: ["vip-host", "creative-fun", "clean-zen"],
      image: "./assets/images/food/food-23.webp",
      imageFallback: "./assets/images/food/food-23.jpg",
      ingredients: "Bơ sáp chín tới, táo đỏ, lê Hàn Quốc, xà lách thủy canh, ngô ngọt, hạt điều rang và sốt kem chanh dây tươi.",
      desc: "Đĩa salad rực rỡ sắc màu kết hợp độ béo mịn của bơ tươi và vị chua thơm thanh khiết của sốt chanh dây đánh thủ công.",
      healthNote: "Cung cấp chất béo tốt Omega-9 từ quả bơ cùng nguồn vitamin C, E dồi dào giúp sáng da, chống oxy hóa."
    },
    {
      id: "salad-rau-mam-me-rang",
      category: "signature",
      name: "Salad Rau Mầm Hữu Cơ Sốt Mè Rang Nhật",
      price: 0,
      priceLabel: "Có trong Buffet 119k",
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
    {
      id: "dau-nanh-long-hap-muoi",
      category: "signature",
      name: "Đậu Nành Lông Nhật Hấp Muối Biển",
      price: 0,
      priceLabel: "Có trong Buffet 119k",
      inBuffet: true,
      buffetLineOnly: true,
      badge: "Khai vị nhẹ",
      suitability: "Thuần khiết • Không dầu mỡ",
      tasteTags: ["clean-zen", "elder-kids"],
      image: "./assets/images/food/food-12.webp",
      imageFallback: "./assets/images/food/food-12.jpg",
      ingredients: "Đậu nành lông (Edamame) tuyển hạt non xanh mướt hấp cách thủy cùng chút muối biển hạt.",
      desc: "Món khai vị mộc mạc giữ trọn vị ngọt bùi nguyên bản trong từng hạt đậu non nóng hổi vừa nhâm nhi vừa trò chuyện.",
      healthNote: "Nguồn protein thực vật hoàn chỉnh và folate tự nhiên, 0% dầu chiên, tốt cho tim mạch."
    },

    // --- 3. MÓN CUỐN & ĂN CHƠI NGHỆ THUẬT (9 món) ---
    {
      id: "pho-cuon-ngu-sac",
      category: "artisan",
      name: "Phở Cuốn Ngũ Sắc Chấm Mắm Dứa Ủ",
      price: 0,
      priceLabel: "Có trong Buffet 119k",
      inBuffet: true,
      buffetLineOnly: true,
      badge: "Thanh tao",
      suitability: "Không chiên rán • Dễ ăn",
      tasteTags: ["creative-fun", "elder-kids", "clean-zen"],
      image: "./assets/images/food/food-48.webp",
      imageFallback: "./assets/images/food/food-48.jpg",
      ingredients: "Bánh phở tươi tráng mỏng, nấm đùi gà xào sả, đậu phụ rán vàng, cà rốt, dưa leo, xà lách và rau thơm.",
      desc: "Những cuốn phở trắng mềm ôm trọn sắc màu rau nấm tươi giòn, chấm đẫm bát mắm chay ủ từ dứa chín dịu ngọt.",
      healthNote: "Mềm mát, ít calo, cân bằng hài hòa tinh bột nhẹ và chất xơ tươi cho cả bữa trưa lẫn bữa tối."
    },
    {
      id: "com-cuon-ngu-sac",
      category: "artisan",
      name: "Cơm Cuộn Ngũ Sắc & Sushi Bơ Tươi",
      price: 75000,
      inBuffet: true,
      buffetLineOnly: false,
      badge: "Thực dưỡng",
      suitability: "Trẻ nhỏ & Bạn trẻ yêu thích",
      tasteTags: ["creative-fun", "elder-kids"],
      image: "./assets/images/food/food-15.webp",
      imageFallback: "./assets/images/food/food-15.jpg",
      ingredients: "Gạo Nhật dẻo trộn giấm táo nhẹ, lá rong biển Nori, bơ sáp, cà rốt, dưa chuột, củ cải vàng và vừng rang.",
      desc: "Cuộn thủ công chắc tay với lớp nhân rau củ 5 màu tươi giòn cùng lát bơ béo mịn, bày trí tinh tế đẹp mắt.",
      healthNote: "Rong biển giàu i-ốt tự nhiên tốt cho tuyến giáp; khẩu phần vừa miệng giúp các bé ăn ngon hào hứng."
    },
    {
      id: "cha-gio-nam",
      category: "artisan",
      name: "Nem Sen & Chả Giò Nấm Liên Hoa Giòn Rụm",
      price: 60000,
      inBuffet: true,
      buffetLineOnly: false,
      badge: "Ưa chuộng",
      suitability: "Món đinh bàn tiệc & mâm cỗ",
      tasteTags: ["vip-host", "creative-fun", "elder-kids"],
      image: "./assets/images/food/food-20.webp",
      imageFallback: "./assets/images/food/food-20.jpg",
      ingredients: "Hạt sen tươi giã dập, nấm hương rừng, mộc nhĩ, khoai môn Lệ Phố, miến dong và vỏ bánh đa nem mỏng giòn.",
      desc: "Cuốn nem vàng ươm ráo dầu, cắn nhẹ lớp vỏ giòn tan là vị bùi thơm của hạt sen hòa quyện khoai môn và nấm rừng.",
      healthNote: "Hạt sen và khoai môn cung cấp tinh bột chậm cùng khoáng chất magie, chiên kiểm soát nhiệt nên không ngấy dầu."
    },
    {
      id: "phu-truc-cuon-nam",
      category: "artisan",
      name: "Phù Trúc Cuộn Nấm Quý Áp Chảo",
      price: 0,
      priceLabel: "Có trong Buffet 119k",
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
      priceLabel: "Có trong Buffet 119k",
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
      priceLabel: "Có trong Buffet 119k",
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
      name: "Củ Sen Non & Nấm Chiên Sả Ớt Tây Bắc",
      price: 0,
      priceLabel: "Có trong Buffet 119k",
      inBuffet: true,
      buffetLineOnly: true,
      badge: "Giòn bùi",
      suitability: "Lạ miệng • Đưa chuyện",
      tasteTags: ["creative-fun"],
      image: "./assets/images/food/food-18.webp",
      imageFallback: "./assets/images/food/food-18.jpg",
      ingredients: "Củ sen hồng thái con chì, nấm tươi, sả non băm nhuyễn, vừng trắng và gia vị thảo mộc vùng cao.",
      desc: "Củ sen bùi giòn kết hợp sả non thơm nức bày trên tàu lá chuối xanh mướt, là món nhâm nhi tuyệt vời trên bàn tiệc chay.",
      healthNote: "Củ sen giàu vitamin C, chất xơ và sắt thực vật, giúp an thần và bền thành mạch."
    },
    {
      id: "pizza-rau-cu-thuan-chay",
      category: "artisan",
      name: "Pizza Rau Củ Phô Mai Thuần Chay Đút Lò",
      price: 0,
      priceLabel: "Có trong Buffet 119k",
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
    {
      id: "banh-bao-nam-nghe-thuat",
      category: "artisan",
      name: "Bánh Bao Nấm Hương Tạo Hình Thủ Công",
      price: 0,
      priceLabel: "Có trong Buffet 119k",
      inBuffet: true,
      buffetLineOnly: true,
      badge: "Khéo tay",
      suitability: "Mềm xốp cho ông bà & trẻ em",
      tasteTags: ["creative-fun", "elder-kids"],
      image: "./assets/images/buffet/buffet-52.webp",
      imageFallback: "./assets/images/buffet/buffet-52.jpg",
      ingredients: "Vỏ bột mì hữu cơ nhuộm màu tự nhiên từ bột ca cao, lá dứa, củ dền; nhân nấm hương, mộc nhĩ, đậu xanh bùi.",
      desc: "Những chiếc bánh bao hấp nóng xốp mềm được nghệ nhân bếp nặn tay thành hình cây nấm hương sinh động, thơm dịu tự nhiên.",
      healthNote: "Món hấp 100% không dầu mỡ, màu sắc hoàn toàn từ rau củ tự nhiên an toàn tuyệt đối cho trẻ nhỏ."
    },

    // --- 4. MÓN CHÍNH & KHO TỘ ĐƯA CƠM (8 món) ---
    {
      id: "rau-cu-luoc-kho-quet",
      category: "main",
      name: "Ngũ Quả Theo Mùa Hấp Chấm Kho Quẹt Chay",
      price: 0,
      priceLabel: "Có trong Buffet 119k",
      inBuffet: true,
      buffetLineOnly: true,
      badge: "Thanh đạm đưa cơm",
      suitability: "Thực dưỡng • Ít dầu mỡ",
      tasteTags: ["vip-host", "elder-kids", "clean-zen"],
      image: "./assets/images/food/food-06.webp",
      imageFallback: "./assets/images/food/food-06.jpg",
      ingredients: "Súp lơ xanh, súp lơ trắng, cà rốt, củ cải đường, đậu bắp hấp giữ màu xanh, chấm niêu kho quẹt nấm tóp đậu hũ tiêu sọ.",
      desc: "Đĩa củ quả hấp chín tới ngọt giòn nguyên bản, quệt cùng niêu nước chấm kho quẹt sệt sánh đậm đà vị nấm rim và tiêu xanh.",
      healthNote: "Giữ trọn gần như 100% vitamin tự nhiên nhờ phương pháp hấp nhanh, hỗ trợ kiểm soát đường huyết và mỡ máu."
    },
    {
      id: "nam-dui-ga-kho-tieu",
      category: "main",
      name: "Nấm Đông Cô & Đùi Gà Kho Tiêu Xanh Nồi Đất",
      price: 75000,
      inBuffet: true,
      buffetLineOnly: false,
      badge: "Đưa cơm số 1",
      suitability: "Ấm tỳ vị • Đậm đà cơm nhà",
      tasteTags: ["vip-host", "elder-kids", "clean-zen"],
      image: "./assets/images/food/food-53.webp",
      imageFallback: "./assets/images/food/food-53.jpg",
      ingredients: "Nấm đông cô tươi khía hoa cúc, nấm đùi gà non, nước dừa xiêm, tương đậu nành ủ chum và chùm tiêu xanh Phú Quốc.",
      desc: "Mũ nấm dày thịt khía hoa thấm đẫm nước kho dừa xiêm sóng sánh trong nồi đất giữ nhiệt, dậy mùi thơm cay dịu của tiêu xanh.",
      healthNote: "Nấm đông cô chứa lentinan hỗ trợ miễn dịch và giảm cholesterol; tiêu xanh làm ấm dạ dày ngày mưa lạnh."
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
      id: "dau-phu-me-den-miso",
      category: "main",
      name: "Đậu Phụ Mè Đen Thủ Công Sốt Tương Nhật",
      price: 0,
      priceLabel: "Có trong Buffet 119k",
      inBuffet: true,
      buffetLineOnly: true,
      badge: "Ký danh thực dưỡng",
      suitability: "Bổ thận • Dưỡng tóc & xương",
      tasteTags: ["vip-host", "clean-zen"],
      image: "./assets/images/food/food-21.webp",
      imageFallback: "./assets/images/food/food-21.jpg",
      ingredients: "Đậu phụ xay thủ công cùng mè đen (hắc chi ma) rang thơm, sốt tương Miso lên men tự nhiên và vừng trắng.",
      desc: "Miếng đậu mè đen sánh mịn mang sắc trầm sang trọng trên lá chuối tươi, quyện vị bùi sâu của vừng đen và tương lên men dịu ngọt.",
      healthNote: "Theo Đông y, mè đen giúp bổ can thận, đen tóc, nhuận tràng; tương Miso bổ sung lợi khuẩn đường ruột."
    },
    {
      id: "mang-tay-xao-nam-quy",
      category: "main",
      name: "Măng Tây Xanh Xào Nấm Bạch Tuyết & Hạt Điều",
      price: 0,
      priceLabel: "Có trong Buffet 119k",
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
      id: "cha-gio-rong-bien-la-lot",
      category: "main",
      name: "Giò Nấm Rong Biển & Chả Lá Lốt Hấp Thanh Đạm",
      price: 0,
      priceLabel: "Có trong Buffet 119k",
      inBuffet: true,
      buffetLineOnly: true,
      badge: "Ít dầu mỡ",
      suitability: "Thơm mộc • Dễ tiêu hóa",
      tasteTags: ["elder-kids", "clean-zen"],
      image: "./assets/images/food/food-58.webp",
      imageFallback: "./assets/images/food/food-58.jpg",
      ingredients: "Chân nấm hương giã tay, đậu xanh cà vỏ, lá rong biển cuộn chặt hấp chín cùng lá lốt vườn thơm ấm.",
      desc: "Đĩa giò nấm cuộn rong biển thái lát đều tăm tắp, giữ độ dai giòn tự nhiên từ chân nấm và hương thơm mộc mạc của tiêu sọ, lá lốt.",
      healthNote: "Chế biến hấp cách thủy hạn chế tối đa dầu mỡ, lá lốt giúp trừ phong thấp và ấm khớp cho người lớn tuổi."
    },
    {
      id: "nam-rau-cu-chien-gion",
      category: "main",
      name: "Tempura Nấm & Rau Củ Theo Mùa Chiên Giòn",
      price: 55000,
      inBuffet: true,
      buffetLineOnly: false,
      badge: "Giòn xốp",
      suitability: "Các bé ăn rau ngon miệng",
      tasteTags: ["creative-fun", "elder-kids"],
      image: "./assets/images/food/food-14.webp",
      imageFallback: "./assets/images/food/food-14.jpg",
      ingredients: "Nấm kim châm, khoai lang mật, bí đỏ, lá tía tô áo lớp bột gạo lạnh mỏng tang, dùng kèm sốt mè & tương cà.",
      desc: "Lớp áo bột mỏng nhẹ như ren giữ nguyên vị ngọt mọng của nấm và rau củ bên trong, giúp các bé hào hứng ăn nhiều rau hơn.",
      healthNote: "Lá tía tô giúp giải cảm tự nhiên; khoai lang mật giàu chất xơ và vitamin nhóm B."
    },
    {
      id: "canh-duong-sinh-nam-sen",
      category: "main",
      name: "Canh Dưỡng Sinh Củ Sen Hồng & Nấm Tươi",
      price: 65000,
      inBuffet: true,
      buffetLineOnly: false,
      badge: "Bồi bổ",
      suitability: "Thanh nhiệt • Ngủ ngon giấc",
      tasteTags: ["vip-host", "elder-kids", "clean-zen"],
      image: "./assets/images/food/food-41.webp",
      imageFallback: "./assets/images/food/food-41.jpg",
      ingredients: "Củ sen hồng, hạt sen tươi, táo đỏ Tân Cương, kỷ tử, nấm kim châm và nước cốt rau củ ninh chậm 8 tiếng.",
      desc: "Bát canh trong vắt thanh tao khép lại mâm cơm gia đình bằng vị ngọt dịu dàng, bùi bở của củ sen và hạt sen hầm mềm.",
      healthNote: "Dưỡng tâm an thần, thanh nhiệt giải độc và làm dịu dạ dày sau bữa ăn."
    },

    // --- 5. CƠM SEN, BÚN & MÌ (6 món) ---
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
      id: "ca-ri-do-thuan-chay",
      category: "rice",
      name: "Cà Ri Thảo Mộc Cốt Dừa Dùng Kèm Cơm Trắng",
      price: 0,
      priceLabel: "Có trong Buffet 119k",
      inBuffet: true,
      buffetLineOnly: true,
      badge: "Thơm béo thanh",
      suitability: "Ấm nồng • Đổi vị lạ miệng",
      tasteTags: ["creative-fun", "elder-kids"],
      image: "./assets/images/food/food-32.webp",
      imageFallback: "./assets/images/food/food-32.jpg",
      ingredients: "Khoai lang Nhật, cà rốt, đậu hũ non, nấm đùi gà hầm cùng sả cây, nghệ tươi, bột cà ri thảo mộc và nước cốt dừa non.",
      desc: "Phần sốt cà ri vàng ươm thơm dịu mùi sả nghệ, béo thanh vừa phải không ngấy, dùng kèm cơm gạo tám nóng dẻo và ngô nướng.",
      healthNote: "Hoạt chất curcumin từ nghệ tươi kết hợp cốt dừa giúp bảo vệ niêm mạc dạ dày và tăng cường trao đổi chất."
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
      name: "Mì Xào Giòn Nấm Hoàng Kim Rau Cải",
      price: 75000,
      inBuffet: true,
      buffetLineOnly: false,
      badge: "Nóng giòn",
      suitability: "Đậm đà • Đủ rau nấm",
      tasteTags: ["creative-fun"],
      image: "./assets/images/food/food-33.webp",
      imageFallback: "./assets/images/food/food-33.jpg",
      ingredients: "Vắt mì trứng chay chiên giòn ráo dầu, nấm đông cô, nấm bào ngư, cải thìa, cà rốt và nước sốt nấm sánh.",
      desc: "Sợi mì vàng giòn thấm dần làn sốt nấm rau củ nóng hổi vừa xào trên chảo lửa lớn, giòn mềm đan xen thú vị.",
      healthNote: "Cân đối tinh bột năng lượng cùng lượng rau cải xanh tươi giàu canxi và chất xơ."
    },
    {
      id: "bun-tron-nam-bo-chay",
      category: "rice",
      name: "Bún Trộn Nam Bộ Giò Nấm & Rau Thơm",
      price: 0,
      priceLabel: "Có trong Buffet 119k",
      inBuffet: true,
      buffetLineOnly: true,
      badge: "Bữa trưa thanh nhẹ",
      suitability: "Tươi mát • Nhanh gọn",
      tasteTags: ["creative-fun", "clean-zen"],
      image: "./assets/images/food/food-60.webp",
      imageFallback: "./assets/images/food/food-60.jpg",
      ingredients: "Bún tươi sợi nhỏ, giò nấm thái chỉ, chả giò giòn, giá đỗ, xà lách, kinh giới, lạc rang và nước mắm chay chua ngọt.",
      desc: "Tô bún trộn đầy ắp rau sống xanh mướt rưới nước mắm dứa thanh nhẹ, lựa chọn tuyệt vời cho bữa trưa nhanh gọn mà đủ chất.",
      healthNote: "Thanh nhẹ không nặng bụng buổi trưa, giúp cơ thể tỉnh táo làm việc suốt buổi chiều."
    },

    // --- 6. LẨU CHAY DƯỠNG SINH SUM VẦY (3 món) ---
    {
      id: "lau-nam-lien-hoa",
      category: "hotpot",
      name: "Lẩu Nấm Liên Hoa Ninh Củ Quả 8 Giờ (3–4 Người)",
      price: 249000,
      inBuffet: false,
      buffetLineOnly: false,
      badge: "Ninh củ quả 8h",
      suitability: "Sum họp gia đình • Ngọt thanh",
      tasteTags: ["vip-host", "elder-kids", "clean-zen"],
      image: "./assets/images/food/food-54.webp",
      imageFallback: "./assets/images/food/food-54.jpg",
      ingredients: "Nước lẩu hầm 8 tiếng từ củ sen, mía lau, táo đỏ, kỷ tử; mẹt nhúng gồm nấm đùi gà, nấm kim châm, nấm bào ngư, đậu hũ non, váng đậu, rau theo mùa và bún/mì.",
      desc: "Nồi lẩu tâm điểm của Liên Hoa với vị ngọt trong trẻo từ củ quả ninh chậm, càng nhúng nấm tươi nước lẩu càng ngọt đậm tự nhiên.",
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

    // --- 7. TRÀ THIỀN, SINH TỐ XANH & CHÈ DƯỠNG NHAN (5 món) ---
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
      name: "Chè Dưỡng Nhan Tuyết Yến Hạt Sen",
      price: 35000,
      inBuffet: true,
      buffetLineOnly: false,
      badge: "Ít ngọt",
      suitability: "Thanh mát • Đẹp da an thần",
      tasteTags: ["vip-host", "creative-fun", "elder-kids", "clean-zen"],
      image: "./assets/images/drinks/drink-02.webp",
      imageFallback: "./assets/images/drinks/drink-02.jpg",
      ingredients: "Tuyết yến thực vật, nhựa đào, hạt sen bùi, táo đỏ, kỷ tử, long nhãn và đường phèn kết tinh tự nhiên.",
      desc: "Món tráng miệng thanh tao hầm chậm nhiều giờ với độ ngọt thanh rất nhẹ, mát lành dịu cổ họng.",
      healthNote: "Bổ sung dưỡng chất giữ ẩm làn da, thanh tâm nhuận phế cho phái đẹp và cô chú lớn tuổi."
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
      "Niêm yết minh bạch đủ 07 mức mâm cỗ trọn gói từ 500.000đ đến 1.000.000đ — tuyệt đối không phụ thu ngày Rằm hay lễ Tết.",
      "Mỗi mâm đều có thực đơn gợi ý rõ ràng, gia chủ được linh hoạt đổi món theo khẩu vị hoặc dặn nấu riêng Không Ngũ Vị Tân (không hành tỏi).",
      "Nhận tổ chức trọn gói Tiệc cưới chay, Lễ hằng thuận, Đại lễ mừng thọ, Tân gia tại nhà hàng và giao mâm cỗ nóng tận cửa tại TP. Hải Dương.",
      "Đặt cỗ lẻ vui lòng báo trước 3–4 giờ; đặt cỗ ngày Rằm/Mùng 1 hoặc tiệc đoàn từ 3 mâm vui lòng đặt trước tối thiểu 24 giờ (có xuất hóa đơn VAT công ty)."
    ],
    packages: [
      {
        id: "set-500",
        name: "Mâm Cỗ Chay An Lạc",
        price: 500000,
        dishCount: "7 món chọn lọc",
        guests: "4 – 6 thực khách",
        badge: "Gọn gàng ấm cúng",
        image: "./assets/images/setco/set-500.000.webp",
        imageFallback: "./assets/images/setco/set-500.000.jpg",
        desc: "Phù hợp bữa cơm gia đình nhỏ hoặc mâm cúng gia tiên thanh tịnh hàng tháng, cân đối đủ gỏi, nem, giò, kho, xào và canh.",
        sampleDishes: [
          "Gỏi ngó sen hoa chuối thanh mát",
          "Nem nấm Liên Hoa chiên giòn",
          "Giò nấm rong biển hấp lá lốt",
          "Đậu hũ non sốt nấm đông cô",
          "Rau củ ngũ sắc xào nấm tươi",
          "Xôi hoa cau / Cơm tám dẻo",
          "Canh dưỡng sinh củ quả hầm ngọt"
        ]
      },
      {
        id: "set-550",
        name: "Mâm Cỗ Chay Thanh Tịnh",
        price: 550000,
        dishCount: "7 – 8 món hài hòa",
        guests: "5 – 6 thực khách",
        badge: "Cân đối tròn vị",
        image: "./assets/images/setco/set-550.000.webp",
        imageFallback: "./assets/images/setco/set-550.000.jpg",
        desc: "Thực đơn truyền thống tươi ngon bổ sung súp khai vị ấm bụng, bày biện trang nhã cho mâm cơm sum họp cuối tuần hoặc cúng lễ.",
        sampleDishes: [
          "Súp kem bí đỏ hoàng kim",
          "Nộm đu đủ nấm đùi gà áp chảo",
          "Nem sen Liên Hoa giòn rụm",
          "Phù trúc cuộn nấm sốt tương mè",
          "Nấm đùi gà kho tiêu xanh nồi đất",
          "Ngũ quả luộc chấm kho quẹt chay",
          "Xôi gấc / Cơm hạt sen & Canh củ sen"
        ]
      },
      {
        id: "set-600",
        name: "Mâm Cỗ Chay Viên Mãn",
        price: 600000,
        dishCount: "8 món hài hòa",
        guests: "6 thực khách",
        badge: "Gia đình sum vầy",
        image: "./assets/images/setco/set-600.000.webp",
        imageFallback: "./assets/images/setco/set-600.000.jpg",
        desc: "Kết hợp đầy đặn các món truyền thống Bắc Bộ cùng Tàu hũ ký danh mềm mịn, rất hợp mâm cơm có cả ông bà và trẻ nhỏ.",
        sampleDishes: [
          "Súp nấm tuyết nhĩ hạt sen",
          "Gỏi ngó sen phù trúc giòn tan",
          "Nem sen & Chả giò nấm rừng",
          "Tàu hũ Liên Hoa sốt nấm tuyết",
          "Nấm tươi rang muối tuyết lá chanh",
          "Nấm đông cô kho tiêu xanh",
          "Cơm gạo lứt lá sen & Canh dưỡng sinh"
        ]
      },
      {
        id: "set-650",
        name: "Mâm Cỗ Chay Cúng Rằm Truyền Thống",
        price: 650000,
        dishCount: "8 – 9 món truyền thống",
        guests: "6 – 8 thực khách",
        badge: "Đặt nhiều nhất dịp Rằm",
        image: "./assets/images/setco/set-650.000.webp",
        imageFallback: "./assets/images/setco/set-650.000.jpg",
        desc: "Mâm cỗ chuẩn mực dành cho ngày Rằm, Mùng 1, Vu Lan và giỗ chạp gia tiên — trình bày trang nghiêm, giao nóng đúng giờ cúng.",
        sampleDishes: [
          "Súp nấm đông trùng tuyết nhĩ",
          "Nem Phùng chay trộn thính lá sung",
          "Nem sen Liên Hoa giòn vàng",
          "Giò lụa nấm & Chả quế thuần chay",
          "Tàu hũ non bỏ lò sốt đông cô",
          "Cà ri thảo mộc cốt dừa kèm bánh mì/cơm",
          "Măng tây xào nấm tươi",
          "Xôi hạt sen & Canh củ sen táo đỏ"
        ]
      },
      {
        id: "set-700",
        name: "Mâm Cỗ Chay Đoàn Viên",
        price: 700000,
        dishCount: "9 món đặc tuyển",
        guests: "7 – 8 thực khách",
        badge: "Đầy đặn trang trọng",
        image: "./assets/images/setco/set-700.000.webp",
        imageFallback: "./assets/images/setco/set-700.000.jpg",
        desc: "Nâng cấp với các món nấm quý, đậu phụ mè đen và chè dưỡng nhan tráng miệng, được ưa chuộng trong dịp họp mặt đại gia đình.",
        sampleDishes: [
          "Súp kem bí đỏ hạt thông",
          "Salad trái cây bơ sáp sốt chanh dây",
          "Phở cuốn ngũ sắc & Nem sen giòn",
          "Đậu phụ mè đen sốt tương Nhật",
          "Nấm tươi rang muối tuyết sả non",
          "Nấm đông cô khía hoa kho nồi đất",
          "Măng tây xanh xào nấm bạch tuyết",
          "Cơm hạt sen ủ lá sen & Canh dưỡng sinh",
          "Tráng miệng: Chè dưỡng nhan tuyết yến"
        ]
      },
      {
        id: "set-800",
        name: "Mâm Cỗ Chay Hưng Thịnh",
        price: 800000,
        dishCount: "9 món kèm Lẩu nấm",
        guests: "8 – 10 thực khách",
        badge: "Tiếp khách & Tân gia",
        image: "./assets/images/setco/set-800.000.webp",
        imageFallback: "./assets/images/setco/set-800.000.jpg",
        desc: "Thực đơn thịnh soạn hội tụ các món ký danh đặc sắc kết hợp Nồi lẩu nấm ninh củ quả 8 giờ nghi ngút khói cho bàn 8–10 người.",
        sampleDishes: [
          "Súp nấm đông trùng thảo mộc",
          "Gỏi ngó sen hoa chuối & Cơm cuộn bơ tươi",
          "Phù trúc cuộn nấm quý áp chảo",
          "Tàu hũ Liên Hoa sốt nấm tuyết",
          "Củ sen non & Nấm chiên sả ớt",
          "Nấm đùi gà & Đông cô kho tiêu xanh",
          "Cơm hạt sen hấp trái bí ngô hoàng kim",
          "Nồi Lẩu Nấm Liên Hoa ninh củ quả 8 giờ",
          "Tráng miệng: Chè dưỡng nhan & Trà hoa cúc"
        ]
      },
      {
        id: "set-1000",
        name: "Mâm Cỗ Chay Đại Cát Thượng Hạng",
        price: 1000000,
        dishCount: "10 món thượng hạng",
        guests: "10 thực khách",
        badge: "Tiệc cưới & Mừng thọ",
        image: "./assets/images/setco/set-1.000.000.webp",
        imageFallback: "./assets/images/setco/set-1.000.000.jpg",
        desc: "Gói yến tiệc chay cao cấp nhất quy tụ đông trùng hạ thảo, bí ngô hấp hạt sen, lẩu trường thọ cho Tiệc cưới chay & Đại lễ mừng thọ.",
        sampleDishes: [
          "Súp thượng phẩm đông trùng tuyết nhĩ",
          "Khai vị tam phúc (Phở cuốn, Gỏi sen, Nem thính)",
          "Salad bơ sáp hạt điều sốt chanh dây",
          "Nem sen Liên Hoa & Phù trúc cuộn nấm",
          "Tàu hũ Liên Hoa sốt nấm tuyết ký danh",
          "Đậu phụ mè đen thủ công sốt Miso",
          "Măng tây xanh xào nấm quý & hạt điều",
          "Tuyệt phẩm Cơm hạt sen hấp trái bí ngô",
          "Lẩu Trường Thọ đông trùng & đại mẹt nấm quý",
          "Chè dưỡng nhan tuyết yến & Ấm trà sen"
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
      "Dù là một suất Buffet buổi trưa giản dị, một mâm cỗ cúng gia tiên ngày Rằm hay cả trăm bàn tiệc cưới thuần chay trọng đại — từng món ăn bước ra khỏi gian bếp đều gửi gắm ước nguyện mang lại thân khỏe, tâm an và niềm vui đoàn viên cho mọi gia đình."
    ],
    portrait: "./assets/images/staff/staff-12.webp",
    portraitFallback: "./assets/images/staff/staff-12.jpg",
    kitchenPhotos: [
      { src: "./assets/images/staff/staff-01.webp", fallback: "./assets/images/staff/staff-01.jpg", caption: "Tập thể đầu bếp Liên Hoa Chay bên đài sen gỗ" },
      { src: "./assets/images/staff/staff-02.webp", fallback: "./assets/images/staff/staff-02.jpg", caption: "Những người giữ lửa tận tâm đứng sau hơn 35 món chay mỗi ngày" },
      { src: "./assets/images/staff/staff-05.webp", fallback: "./assets/images/staff/staff-05.jpg", caption: "Đội ngũ nhân viên phục vụ nhẹ nhàng, lễ phép với người lớn tuổi" }
    ]
  },

  shortReels: [
    {
      id: "reel-buffet-weekend",
      tag: "Buffet Cuối Tuần",
      title: "Đại Tiệc Buffet Chay 35+ Món Nóng Hổi",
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
      tag: "Bếp Chay Hàng Ngày",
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
      quote: "Tàu hũ Liên Hoa béo mịn, nước lẩu ngọt thanh tự nhiên không hề có vị mì chính. Quán còn chu đáo nấu riêng món không hành tỏi khi đoàn Phật tử dặn trước.",
      rating: 5
    },
    {
      name: "Anh Tuấn Vũ",
      role: "Doanh nhân tại P. Tứ Minh, TP. Hải Dương",
      quote: "Mình thường đặt bàn trà trên Tầng 2 để tiếp đối tác. Không gian gỗ lịch sự, đỗ ô tô ngay cửa, món Cơm hạt sen hấp bí ngô và Lẩu trường thọ ai ăn cũng khen tinh tế.",
      rating: 5
    },
    {
      name: "Gia đình chị Mai Lan",
      role: "Khách quen cuối tuần & Đặt cỗ Rằm tại Hải Dương",
      quote: "Cuối tuần đưa ông bà và hai bé ra ăn Buffet 119k, các bé mê tít Pizza chay với Bánh bao nấm, ông bà thì ưng súp bí đỏ và chè dưỡng nhan. Đặt cỗ cúng Rằm giao rất đúng giờ.",
      rating: 5
    }
  ],

  seoArticles: [
    {
      id: "quan-chay-ngon-hai-duong",
      tag: "Điểm Hẹn Hải Dương",
      readTime: "4 phút đọc",
      title: "Kinh Nghiệm Chọn Quán Chay Ngon Hải Dương Ấm Cúng Cho Cả Gia Đình",
      excerpt: "Gợi ý không gian thưởng chay thanh tịnh trên đại lộ Trường Chinh với thực đơn mềm dịu cho ông bà, món ngon bắt mắt cho trẻ nhỏ và bãi đỗ ô tô rộng rãi.",
      image: "./assets/images/space/space-07.webp",
      imageFallback: "./assets/images/space/space-07.jpg",
      content: [
        "Khi đi ăn cùng đại gia đình ba thế hệ tại Hải Dương, một nhà hàng lý tưởng cần dung hòa được cả 3 yếu tố: món ăn mềm ấm thanh lành cho ông bà, hương vị phong phú hấp dẫn cho các bạn trẻ & trẻ nhỏ, cùng lối đi tầng 1 bằng phẳng và chỗ đỗ xe thuận tiện.",
        "Tọa lạc tại Lô 94.7 đường Trường Chinh (phường Tứ Minh), Nhà hàng Chay Liên Hoa thiết kế đảo Buffet suối sen hơn 35 món (119.000đ/người) ngay sảnh tầng 1 thoáng rộng, đồng thời mở ra không gian trà thiền vòm trăng tĩnh lặng nơi tầng 2.",
        "Thực khách có thể vừa chọn súp kem bí đỏ, tàu hũ sốt nấm tuyết mềm mượt cho người cao tuổi, vừa gọi thêm pizza rau củ đút lò, cơm cuộn ngũ sắc hay bánh bao nấm tạo hình để các bé ăn chay thật vui vẻ."
      ]
    },
    {
      id: "dat-mam-co-chay-ngay-ram",
      tag: "Mâm Cỗ Truyền Thống",
      readTime: "4 phút đọc",
      title: "Đặt Mâm Cỗ Chay Ngày Rằm & Giỗ Chạp Tại Hải Dương Cần Lưu Ý Gì?",
      excerpt: "Cách chọn gói mâm cỗ chay từ 500.000đ đến 1.000.000đ hài hòa sắc – hương – vị, không lạm dụng đồ chiên rán và giao nóng đúng giờ cúng lễ.",
      image: "./assets/images/setco/set-650.000.webp",
      imageFallback: "./assets/images/setco/set-650.000.jpg",
      content: [
        "Mâm cỗ chay dâng cúng Phật và gia tiên ngày Rằm, Mùng 1, lễ Vu Lan hay ngày giỗ thể hiện tấm lòng hiếu kính trọn vẹn của con cháu. Một mâm cỗ khéo chọn nên kết hợp hài hòa giữa món súp ấm, món gỏi thanh, món cuốn giòn, món kho nồi đất và canh củ quả hầm.",
        "Tại Liên Hoa Chay Hải Dương, cả 07 gói mâm cỗ từ 500.000đ đến 1.000.000đ đều công khai danh sách món gợi ý rõ ràng, chế biến hoàn toàn từ rau nấm tươi trong ngày không dùng đồ giả mặn phẩm màu, đóng hộp giữ nhiệt trang nhã giao tận nhà.",
        "Nếu gia đình theo nếp chay tịnh nghiêm ngặt kiêng ngũ vị tân (không hành, tỏi, hẹ, kiệu, nén), quý khách chỉ cần ghi chú trong phiếu đặt mâm để bếp trưởng chuẩn bị nồi nấu riêng biệt."
      ]
    },
    {
      id: "dinh-duong-chay-du-dam",
      tag: "Dinh Dưỡng Thực Dưỡng",
      readTime: "4 phút đọc",
      title: "Bí Quyết Ăn Chay Đủ Đạm, Nhẹ Bụng & Tràn Đầy Năng Lượng Mỗi Ngày",
      excerpt: "Công thức phối hợp bộ ba Nấm quý – Họ đậu – Các loại hạt giúp bữa ăn thuần chay cung cấp trọn vẹn axit amin thiết yếu cho mọi lứa tuổi.",
      image: "./assets/images/food/food-06.webp",
      imageFallback: "./assets/images/food/food-06.jpg",
      content: [
        "Nhiều người mới bắt đầu ăn chay thường lo ngại thiếu hụt đạm hoặc nhanh đói. Thực tế, khi biết kết hợp đa dạng đạm thực vật từ đậu hũ non, phù trúc, đậu nành lông cùng các loại nấm (đông cô, đùi gà, tuyết nhĩ) và hạt (hạt sen, hạt điều, mè đen, hạt thông), cơ thể nhận đủ toàn bộ các axit amin thiết yếu mà không gánh thêm cholesterol xấu.",
        "Tại gian bếp Liên Hoa, các món như Đậu phụ mè đen sốt tương, Cơm gạo lứt đỏ hạt sen, Măng tây xào nấm hạt điều hay Ngũ quả hấp chấm kho quẹt luôn giữ lượng dầu ở mức tối thiểu và ưu tiên hấp – hầm chậm.",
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
        "Bên cạnh sự kiện lớn, khu vực phòng trà Tầng 2 của nhà hàng cũng trở thành điểm hẹn quen thuộc của giới doanh nhân và cơ quan tại Hải Dương khi cần không gian yên tĩnh bàn công việc, thưởng thức Súp đông trùng, Cơm bí ngô hạt sen và ấm trà sen tĩnh tâm.",
        "Nhà hàng hỗ trợ đặt thử mâm trước cho tiệc cưới/sự kiện đoàn lớn và cung cấp đầy đủ chứng từ, hóa đơn VAT của Công ty TNHH Liên Hoa Sinh Thái."
      ]
    }
  ],

  // 6 Câu hỏi giải đáp nhanh (Phục vụ cả khách quyết đoán lẫn khách kỹ tính)
  faqs: [
    {
      q: "Buffet chay 119.000đ phục vụ vào những ngày nào trong tuần?",
      a: "Đảo Buffet Suối Sen 35+ món mức giá 119.000đ/người phục vụ đều đặn TẤT CẢ các buổi Trưa (11:00 – 13:30) và Tối (18:00 – 20:30) từ Thứ 2 đến Chủ Nhật, bao gồm cả ngày Rằm và Mùng 1 mà không thu thêm phụ phí."
    },
    {
      q: "Nhà hàng có chỗ đỗ ô tô và không gian yên tĩnh để tiếp khách không?",
      a: "Có ạ. Nhà hàng nằm ngay mặt đại lộ Trường Chinh (Lô 94.7, đối diện đường Hoàng Quốc Việt) với mặt tiền thoáng rộng đỗ nhiều xe ô tô 4–45 chỗ thuận tiện. Tầng 2 có khu bàn trà thiền và góc ngồi riêng tư rất lịch sự để tiếp đối tác hoặc họp mặt gia đình."
    },
    {
      q: "Quán có phục vụ chay trường kiêng hành tỏi (không ngũ vị tân) và món mềm cho ông bà, trẻ nhỏ không?",
      a: "Dạ hoàn toàn có ạ. Với các món gọi lẻ và mâm cỗ đặt trước, bếp Liên Hoa sẵn sàng chế biến riêng KHÔNG hành, tỏi, hẹ, kiệu, nén cho quý Phật tử. Thực đơn cũng có rất nhiều món súp kem, tàu hũ non, canh củ sen hầm mềm và bánh bao nấm, pizza chay cho ông bà và các bé."
    },
    {
      q: "Đặt mâm cỗ chay cúng Rằm / giỗ chạp giao tận nhà cần báo trước bao lâu?",
      a: "Với ngày thường (1–2 mâm), quý khách chỉ cần đặt trước 3–4 tiếng để bếp nấu mới nóng hổi. Vào cao điểm ngày Mùng 1, ngày Rằm hoặc đặt từ 3 mâm trở lên, quý khách vui lòng đặt trước tối thiểu 24 giờ qua Zalo/Hotline 0933.286.133 để nhà hàng chuẩn bị chu toàn và giao đúng giờ cúng lễ."
    },
    {
      q: "Nhà hàng có xuất hóa đơn đỏ (VAT) cho cơ quan, công ty đặt tiệc không?",
      a: "Dạ có đầy đủ ạ. Nhà hàng trực thuộc Công ty TNHH Liên Hoa Sinh Thái, hỗ trợ thanh toán chuyển khoản VietQR ACB minh bạch và xuất hóa đơn giá trị gia tăng (VAT) nhanh chóng cho cơ quan, doanh nghiệp."
    },
    {
      q: "Nếu đặt Tiệc cưới chay, Lễ hằng thuận hoặc đoàn đông có được điều chỉnh thực đơn không?",
      a: "Dạ được ạ. Bếp trưởng cùng Ms. Thạo (0933.286.133) sẽ tư vấn trực tiếp để cân chỉnh món ăn hợp ngân sách, khẩu vị vùng miền của hai họ và hỗ trợ đặt bàn dùng thử trước ngày tổ chức sự kiện."
    }
  ],

  // Cổng kết nối nhận đơn tự động qua Google Trang Tính (Tùy chọn: dán URL Apps Script vào đây khi cần)
  bookingWebhookUrl: "",

  // Từ điển chuyển ngữ nhanh Việt – Trung – Anh phục vụ thực khách & chuyên gia tại Hải Dương
  i18n: {
    vi: {
      navBuffet: "ĐẢO BUFFET",
      navMenu: "THỰC ĐƠN CHAY",
      navFeast: "MÂM CỖ",
      navSpace: "TRẢI NGHIỆM",
      navBlog: "CẨM NANG",
      btnBookHeader: "Đặt bàn",
      cartLabel: "Giỏ món",
      heroEyebrow: "Đệ Nhất Buffet Chay Suối Sen Tại Hải Dương • 119.000đ / Thực Khách",
      heroLine1: "Đảo Buffet Chay Suối Sen",
      heroLine2: "Thưởng Thức 35+ Món Tươi Nóng,",
      heroLine3: "Trọn Vị Ngọt Lành Ninh 8 Giờ.",
      heroSub: "Điểm hẹn Buffet chay hàng đầu tại Lô 94.7 đại lộ Trường Chinh (P. Tứ Minh, TP. Hải Dương) — thưởng thức không giới hạn hơn 35 món chay nóng hổi trên đảo suối sen khói sương chỉ 119.000đ/người, cùng phòng trà Tầng 2 tiếp khách và 07 gói Mâm cỗ – Tiệc cưới chay trọn gói.",
      heroCtaBuffet: "Đặt vé Buffet 119k ngay",
      heroCtaExplore: "Khám phá 06 quầy Buffet",
      heroFilm: "Xem phim quán",
      buffetSectionTitle: "Đảo Buffet Suối Sen Khói Sương — Đại Tiệc 35+ Món Chay Tươi Nóng",
      menuSectionTitle: "41+ Món Chay Đặc Sắc Trên Đảo Buffet & Thực Đơn Gọi Thêm",
      bookingSectionTitle: "Giữ Bàn Buffet & Đặt Mâm Cỗ Nhanh Gọn Không Cần Tài Khoản",
      fabCall: "Gọi ngay",
      fabZalo: "Nhắn Zalo",
      fabBook: "Đặt Buffet",
      fabMap: "Chỉ đường"
    },
    zh: {
      navBuffet: "莲花素食自助",
      navMenu: "精选素食菜单",
      navFeast: "素食宴席",
      navSpace: "雅致空间",
      navBlog: "养生指南",
      btnBookHeader: "立即订座",
      cartLabel: "已选餐单",
      heroEyebrow: "海阳市首选素食自助餐厅 • 每位仅 119,000 越盾",
      heroLine1: "莲花雾泉素食自助岛",
      heroLine2: "畅享 35+ 道现做热素菜，",
      heroLine3: "八小时慢熬蔬果清甜高汤。",
      heroSub: "坐落于海阳市长征大道 94.7 号（四明坊，近大安与 VSIP 工业园）— 每日午晚供应 35+ 道纯素自助餐（119,000 越盾/位，含养生甜品与花草茶），二楼设静谧茶席包间，支持开具公司 VAT 增值税发票及无五辛纯素定制。",
      heroCtaBuffet: "预订 119k 自助餐位",
      heroCtaExplore: "浏览 06 大自助餐台",
      heroFilm: "观看餐厅实景",
      buffetSectionTitle: "莲花雾泉自助餐岛 — 每日 35+ 道新鲜热素食盛会",
      menuSectionTitle: "41+ 道招牌素食（自助餐台轮换菜品 & 单点火锅）",
      bookingSectionTitle: "一触快速预订餐位与宴席（支持 Zalo / 短信直发）",
      fabCall: "电话联系",
      fabZalo: "Zalo 咨询",
      fabBook: "预订自助",
      fabMap: "地图导航"
    },
    en: {
      navBuffet: "LOTUS BUFFET",
      navMenu: "VEGAN MENU",
      navFeast: "BANQUET SETS",
      navSpace: "OUR SPACES",
      navBlog: "WELLNESS",
      btnBookHeader: "Book Table",
      cartLabel: "Selection",
      heroEyebrow: "Hai Duong's Premier Vegan Buffet • 119,000 VND / Guest",
      heroLine1: "Misty Lotus Vegan Buffet",
      heroLine2: "Enjoy 35+ Fresh Daily Dishes,",
      heroLine3: "8-Hour Slow-Simmered Broth.",
      heroSub: "Located at Lot 94.7 Truong Chinh Blvd, Tu Minh Ward, Hai Duong City — savor an unlimited 35+ dish pure plant-based buffet every lunch & dinner for just 119,000 VND/person, private 2nd-floor tea dining for VIP guests, VAT invoices, and full banquet catering.",
      heroCtaBuffet: "Book 119k Buffet Now",
      heroCtaExplore: "Explore 6 Buffet Stations",
      heroFilm: "Watch Film",
      buffetSectionTitle: "Misty Lotus Stream Buffet — 35+ Fresh Hot Plant-Based Dishes",
      menuSectionTitle: "41+ Signature Dishes Across Our Buffet Line & Hotpot Menu",
      bookingSectionTitle: "1-Tap Table & Banquet Reservation (No Account Needed)",
      fabCall: "Call Now",
      fabZalo: "Zalo Chat",
      fabBook: "Book Buffet",
      fabMap: "Directions"
    }
  }
};
