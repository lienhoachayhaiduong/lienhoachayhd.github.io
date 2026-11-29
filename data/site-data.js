/**
 * DỮ LIỆU TRUNG TÂM DUY NHẤT — NHÀ HÀNG CHAY LIÊN HOA HẢI DƯƠNG
 * ============================================================================
 * Hướng dẫn dành cho Chủ quán / Quản lý:
 * - Chỉ cần mở tệp này bằng Notepad để đổi giá, sửa tên món hoặc thêm món mới.
 * - Tất cả đường dẫn ảnh & video đều dùng tương đối "./assets/..." để chạy mượt
 *   cả khi mở trực tiếp trên máy tính lẫn khi đăng lên https://lienhoachayhaiduong.vn/.
 * - Các mục ghi chú [CHỜ ĐIỀN THỰC TẾ...] được hệ thống tự ẩn phần ngoặc vuông
 *   trên giao diện khách xem để trang luôn sang trọng, chỉn chu.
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
    subtitle: "Chốn dừng chân an yên tại Lô 94.7 đại lộ Trường Chinh với Buffet chay 35+ món hàng ngày 119.000đ, nồi lẩu nấm củ quả ninh chậm 8 giờ và dịch vụ Mâm cỗ – Tiệc cưới chay trọn gói.",
    heroImage: "./assets/images/space/space-10.webp",
    heroImageFallback: "./assets/images/space/space-10.jpg",
    filmSrc: "./assets/videos/video-lien-hoa-chay.mp4",
    filmPoster: "./assets/images/posters/video-lien-hoa-chay-poster.webp",
    filmTitle: "Phim Giới Thiệu Toàn Cảnh Nhà Hàng Chay Liên Hoa Hải Dương"
  },

  coreValues: [
    {
      icon: "🪷",
      title: "Không Gian Thanh Tịnh",
      desc: "Kiến trúc gỗ mái ngói cổ ấm cúng, có sảnh gia đình tầng 1 dễ đi lại, góc trà thiền tầng 2 và bãi đỗ xe ô tô rộng rãi."
    },
    {
      icon: "🌱",
      title: "Nguyên Liệu Thuần Lành",
      desc: "Tuyển chọn 100% rau củ quả thu hoạch trong ngày cùng hơn 8 loại nấm quý, nói không với phụ gia điều vị độc hại."
    },
    {
      icon: "🍲",
      title: "Hương Vị Tinh Tế",
      desc: "Nước dùng ninh chậm suốt 8 tiếng từ củ sen, mía lau, ngô ngọt và táo đỏ — vị ngọt hậu tự nhiên, nhẹ bụng cho mọi lứa tuổi."
    }
  ],

  experienceRows: [
    {
      badge: "Hành Trình Vị Giác Tự Nhiên",
      title: "Chậm Lại Giữa Lòng Phố Thị Để Thưởng Thức Bữa Cơm Lành",
      text: "Tại Liên Hoa Chay, mỗi mâm cơm được chăm chút như bữa ăn ấm áp nơi quê nhà. Thực khách có thể thong thả dạo quanh quầy Buffet hơn 35 món nóng hổi mỗi trưa và tối, hoặc quây quần bên nồi lẩu nấm nghi ngút khói cùng ông bà, cha mẹ và con trẻ.",
      imageMain: "./assets/images/buffet/buffet-02.webp",
      imageMainFallback: "./assets/images/buffet/buffet-02.jpg",
      imageSub: "./assets/images/food/food-54.webp",
      imageSubFallback: "./assets/images/food/food-54.jpg"
    },
    {
      badge: "Nếp Sống Sẻ Chia Tại Hải Dương",
      title: "Từ Bàn Ăn Gia Đình Đến Những Bát Phở Chay 0 Đồng Ấm Áp",
      text: "Không chỉ giữ lửa cho những bữa tiệc chay sum họp, mâm cỗ cúng Rằm hay lễ hằng thuận trang nghiêm, tập thể Liên Hoa Chay còn đều đặn duy trì những buổi sáng trao tặng Phở Chay 0 Đồng để kết nối tình thân ái cùng bà con địa phương.",
      imageMain: "./assets/images/moments/moment-01.webp",
      imageMainFallback: "./assets/images/moments/moment-01.jpg",
      imageSub: "./assets/images/space/space-03.webp",
      imageSubFallback: "./assets/images/space/space-03.jpg"
    }
  ],

  spaces: {
    floor2Video: {
      title: "Tham Quan Thực Tế Không Gian Tầng 2 & Phòng Riêng Ấm Cúng",
      src: "./assets/videos/khong-gian-tang-2.mp4",
      poster: "./assets/images/posters/khong-gian-tang-2-poster.webp"
    },
    zones: [
      {
        id: "tang-1",
        name: "Sảnh Gỗ Mái Ngói Cổ — Tầng 1",
        capacity: "Bàn 4 – 10 khách linh hoạt • [CHỜ ĐIỀN THỰC TẾ: Tổng số ghế Tầng 1]",
        desc: "Không gian mở thoáng đãng dưới nếp mái ngói truyền thống, sát quầy Buffet nóng, lối đi phẳng cực kỳ thuận tiện cho các cụ cao tuổi và gia đình có trẻ nhỏ.",
        images: [
          { src: "./assets/images/space/space-10.webp", fallback: "./assets/images/space/space-10.jpg", caption: "Sảnh chính Tầng 1 dưới nếp mái ngói gỗ ấm áp" },
          { src: "./assets/images/space/space-02.webp", fallback: "./assets/images/space/space-02.jpg", caption: "Dãy bàn gỗ rộng rãi đón tiếp gia đình tại Tầng 1" },
          { src: "./assets/images/space/space-04.webp", fallback: "./assets/images/space/space-04.jpg", caption: "Ánh đèn lồng dịu nhẹ tạo cảm giác thư thái" }
        ]
      },
      {
        id: "tang-2",
        name: "Không Gian Tĩnh Lạc & Bàn Trà Thiền — Tầng 2",
        capacity: "Khu bàn bệt đệm êm & hành lang vòm trăng • [CHỜ ĐIỀN THỰC TẾ: Sức chứa Tầng 2]",
        desc: "Tách biệt yên tĩnh với khu bàn trà bệt bên kệ sách dưỡng sinh và dãy bàn gỗ hành lang nhìn xuống mái cổ, lý tưởng cho buổi trò chuyện tri kỷ, thưởng trà hoa cúc.",
        images: [
          { src: "./assets/images/space/space-01.webp", fallback: "./assets/images/space/space-01.jpg", caption: "Phòng bàn trà bệt và kệ sách tĩnh tâm trên Tầng 2" },
          { src: "./assets/images/space/space-18.webp", fallback: "./assets/images/space/space-18.jpg", caption: "Hành lang gỗ Tầng 2 cùng khung cửa vòm trăng" },
          { src: "./assets/images/space/space-06.webp", fallback: "./assets/images/space/space-06.jpg", caption: "Góc ngồi riêng tư tĩnh tại dành cho nhóm nhỏ" }
        ]
      },
      {
        id: "phong-tiec",
        name: "Không Gian Đặt Tiệc Gia Đình, Họp Đoàn & Sự Kiện Chay",
        capacity: "Nhận đặt tiệc đoàn, mừng thọ, tiệc cưới chay • [CHỜ ĐIỀN THỰC TẾ: Sức chứa tối đa sự kiện]",
        desc: "Hỗ trợ ghép bàn tiệc trang trọng cho lễ mừng thọ, sinh nhật chay, họp mặt đạo tràng Phật tử và tiệc cưới thuần chay thanh tao với bãi đỗ xe ô tô lớn ngay mặt đường.",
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
    "lau-nam-lien-hoa",
    "com-hat-sen-la-sen"
  ],

  categories: [
    { id: "all", name: "Tất cả món" },
    { id: "buffet", name: "Buffet hàng ngày" },
    { id: "signature", name: "Khai vị & Ký danh" },
    { id: "hotpot", name: "Lẩu chay sum vầy" },
    { id: "rice", name: "Cơm & Bún/Mì" },
    { id: "main", name: "Món chính & Canh" },
    { id: "drink", name: "Thức uống & Tráng miệng" }
  ],

  menu: [
    {
      id: "buffet-hang-ngay",
      category: "buffet",
      name: "Suất Buffet Chay Liên Hoa Hàng Ngày (35+ Món)",
      price: 119000,
      badge: "Bán chạy số 1",
      image: "./assets/images/buffet/buffet-01.webp",
      imageFallback: "./assets/images/buffet/buffet-01.jpg",
      desc: "Đại tiệc hơn 35 món chay thanh tịnh thay đổi theo ngày phục vụ cả tuần, bao gồm quầy chè dưỡng sinh và tráng miệng miễn phí.",
      healthNote: "Đa dạng đạm thực vật, chất xơ và vitamin từ rau củ nấm tươi thu hoạch trong ngày."
    },
    {
      id: "tau-hu-lien-hoa",
      category: "signature",
      name: "Tàu Hũ Liên Hoa Sốt Nấm Tuyết",
      price: 65000,
      badge: "Món ký danh",
      image: "./assets/images/food/food-55.webp",
      imageFallback: "./assets/images/food/food-55.jpg",
      desc: "Đậu hũ non mềm mịn tạo hình thanh tao, rưới nước sốt nấm tuyết sánh nhẹ thơm dịu độc quyền tại bếp Liên Hoa.",
      healthNote: "Đạm đậu nành lành tính mềm mượt, nấm tuyết giúp thanh nhiệt và rất dễ tiêu hóa cho người lớn tuổi."
    },
    {
      id: "com-cuon-ngu-sac",
      category: "signature",
      name: "Cơm Cuộn Ngũ Sắc & Sushi Chay",
      price: 75000,
      badge: "Thực dưỡng",
      image: "./assets/images/food/food-15.webp",
      imageFallback: "./assets/images/food/food-15.jpg",
      desc: "Cuộn thủ công từ gạo dẻo và 5 sắc rau củ tươi giòn ngọt tự nhiên, dùng kèm sốt mè rang bùi béo.",
      healthNote: "Bổ sung chất chống oxy hóa và vitamin tự nhiên từ rau củ đa sắc màu."
    },
    {
      id: "cha-gio-nam",
      category: "signature",
      name: "Chả Giò Nấm Liên Hoa Giòn Rụm",
      price: 60000,
      badge: "Ưa chuộng",
      image: "./assets/images/food/food-20.webp",
      imageFallback: "./assets/images/food/food-20.jpg",
      desc: "Chả giò cuốn nhân nấm hương rừng, mộc nhĩ và khoai môn dẻo bùi, chiên vàng ráo dầu chấm sốt mè rang.",
      healthNote: "Khoai môn cung cấp tinh bột chậm tốt cho năng lượng bền bỉ, giòn thơm không ngấy."
    },
    {
      id: "goi-ngo-sen",
      category: "signature",
      name: "Gỏi Ngó Sen Hoa Chuối Phù Trúc",
      price: 69000,
      badge: "Thanh mát",
      image: "./assets/images/food/food-17.webp",
      imageFallback: "./assets/images/food/food-17.jpg",
      desc: "Ngó sen non giòn ngọt trộn hoa chuối vườn, phù trúc vàng cùng nước mắm chay ủ dứa chua ngọt thanh dịu.",
      healthNote: "Ngó sen giúp thanh tâm mát huyết, hoa chuối giàu chất xơ hỗ trợ tiêu hóa nhẹ nhàng."
    },
    {
      id: "lau-nam-lien-hoa",
      category: "hotpot",
      name: "Lẩu Nấm Liên Hoa Thập Cẩm Quý (3–4 Người)",
      price: 249000,
      badge: "Ninh củ quả 8h",
      image: "./assets/images/food/food-54.webp",
      imageFallback: "./assets/images/food/food-54.jpg",
      desc: "Nồi lẩu ấm cúng cho 3–4 người với nước dùng ninh suốt 8 tiếng từ củ sen, ngô ngọt, mía lau cùng mẹt nấm quý tươi xanh.",
      healthNote: "Các loại nấm quý tự nhiên giúp tăng cường sức đề kháng, vị ngọt thanh không gây khát nước."
    },
    {
      id: "lau-thai-chay",
      category: "hotpot",
      name: "Lẩu Thái Chay Chua Cay Bách Thảo (3–4 Người)",
      price: 229000,
      badge: "Ấm bụng",
      image: "./assets/images/food/food-09.webp",
      imageFallback: "./assets/images/food/food-09.jpg",
      desc: "Hương vị chua cay hài hòa từ sả tươi, riềng non, lá chanh Thái, đậu hũ ky và rổ rau nấm bách thảo.",
      healthNote: "Tinh dầu thảo mộc tự nhiên giúp làm ấm cơ thể và kích thích vị giác ngày se lạnh."
    },
    {
      id: "com-hat-sen-la-sen",
      category: "rice",
      name: "Cơm Hạt Sen Gói Lá Sen Tươi",
      price: 85000,
      badge: "Dưỡng tâm",
      image: "./assets/images/food/food-01.webp",
      imageFallback: "./assets/images/food/food-01.jpg",
      desc: "Cơm dẻo hấp thơm ngát trong lá sen tươi cùng hạt sen bùi, nấm đông cô, cà rốt và đậu Hà Lan.",
      healthNote: "Hạt sen giúp dưỡng tâm an thần, ngủ ngon giấc; hương lá sen hỗ trợ thanh lọc cơ thể."
    },
    {
      id: "com-chien-trai-thom",
      category: "rice",
      name: "Cơm Chiên Trái Thơm Hạt Điều",
      price: 79000,
      badge: "",
      image: "./assets/images/food/food-35.webp",
      imageFallback: "./assets/images/food/food-35.jpg",
      desc: "Hạt cơm tơi săn chiên vàng cùng dứa chín chua ngọt dịu, rau củ hạt lựu và hạt điều rang bùi.",
      healthNote: "Hạt điều giàu chất béo thực vật tốt cho tim mạch; dứa hỗ trợ tiêu hóa tự nhiên."
    },
    {
      id: "mi-xao-gion-nam",
      category: "rice",
      name: "Mì Xào Giòn Nấm Hoàng Kim",
      price: 75000,
      badge: "",
      image: "./assets/images/food/food-33.webp",
      imageFallback: "./assets/images/food/food-33.jpg",
      desc: "Sợi mì vàng giòn rưới sốt nấm tươi sệt đậm đà cùng cải ngọt và cà rốt xào vừa chín tới.",
      healthNote: "Cung cấp năng lượng hài hòa cùng nguồn chất xơ tươi từ rau xanh và nấm."
    },
    {
      id: "nam-dui-ga-kho-tieu",
      category: "main",
      name: "Nấm Đùi Gà Kho Tiêu Xanh Nồi Đất",
      price: 75000,
      badge: "Đưa cơm",
      image: "./assets/images/food/food-53.webp",
      imageFallback: "./assets/images/food/food-53.jpg",
      desc: "Nấm đùi gà tươi săn chắc kho liu riu trong nồi đất giữ nhiệt cùng tiêu xanh thơm nồng nhẹ.",
      healthNote: "Giàu đạm thực vật ít béo bão hòa, vị ấm của tiêu xanh rất tốt cho tỳ vị."
    },
    {
      id: "dau-hu-non-sot-dong-co",
      category: "main",
      name: "Đậu Hũ Non Sốt Nấm Đông Cô",
      price: 68000,
      badge: "Mềm dịu",
      image: "./assets/images/food/food-11.webp",
      imageFallback: "./assets/images/food/food-11.jpg",
      desc: "Đậu hũ non mềm mượt om cùng nấm đông cô dày thịt thơm lừng, đặc biệt hợp với ông bà và trẻ nhỏ.",
      healthNote: "Mềm ấm dễ nhai nuốt, giàu axit amin và protein thực vật thuần khiết."
    },
    {
      id: "nam-rau-cu-chien-gion",
      category: "main",
      name: "Nấm & Rau Củ Chiên Giòn Sốt Mè",
      price: 55000,
      badge: "Dân dã",
      image: "./assets/images/food/food-14.webp",
      imageFallback: "./assets/images/food/food-14.jpg",
      desc: "Nấm tươi và rau củ theo mùa áo lớp bột mỏng chiên vàng giòn rụm, chấm sốt mè rang thơm bùi.",
      healthNote: "Giữ trọn độ ngọt mọng bên trong thớ nấm, bổ sung canxi từ hạt mè."
    },
    {
      id: "canh-duong-sinh-nam-sen",
      category: "main",
      name: "Canh Dưỡng Sinh Củ Sen & Nấm Tươi",
      price: 65000,
      badge: "Bồi bổ",
      image: "./assets/images/food/food-41.webp",
      imageFallback: "./assets/images/food/food-41.jpg",
      desc: "Nước canh trong vắt hầm chậm từ củ sen hồng, táo đỏ, kỷ tử và các loại nấm tươi ngọt thanh.",
      healthNote: "Bồi bổ khí huyết, thanh nhiệt và giúp bữa cơm gia đình thêm êm dịu."
    },
    {
      id: "tra-man-thao-moc",
      category: "drink",
      name: "Trà Mận Thảo Mộc Liên Hoa",
      price: 39000,
      badge: "Món mới",
      image: "./assets/images/drinks/traman-02.webp",
      imageFallback: "./assets/images/drinks/traman-02.jpg",
      desc: "Thức uống giải nhiệt chua ngọt thanh mát từ mận chín tự nhiên hòa quyện hương trà thảo mộc.",
      healthNote: "Giàu vitamin C tự nhiên, giải nhiệt và mang lại cảm giác sảng khoái."
    },
    {
      id: "che-duong-nhan",
      category: "drink",
      name: "Chè Dưỡng Nhan Tuyết Yến Hạt Sen",
      price: 35000,
      badge: "Ít ngọt",
      image: "./assets/images/drinks/drink-02.webp",
      imageFallback: "./assets/images/drinks/drink-02.jpg",
      desc: "Tuyết yến, hạt sen bùi, táo đỏ và kỷ tử hầm chậm với đường phèn thanh nhẹ, mát lành.",
      healthNote: "Bổ sung collagen thực vật, dưỡng nhan và làm dịu cơ thể nhẹ nhàng."
    },
    {
      id: "tra-hoa-cuc-mat-ong",
      category: "drink",
      name: "Ấm Trà Hoa Cúc Mật Ong Thảo Mộc (2–4 Người)",
      price: 45000,
      badge: "Thư giãn",
      image: "./assets/images/drinks/drink-08.webp",
      imageFallback: "./assets/images/drinks/drink-08.jpg",
      desc: "Ấm trà hoa cúc vàng ấm áp thoảng hương táo đỏ kỷ tử, thích hợp thưởng trà đàm đạo sau bữa ăn.",
      healthNote: "Hoa cúc giúp thư thái tinh thần, dịu cổ họng và hỗ trợ giấc ngủ sâu."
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
      "Niêm yết minh bạch đủ 07 mức mâm cỗ trọn gói từ 500.000đ đến 1.000.000đ — không phụ thu ngày Rằm hay lễ Tết.",
      "Nhận tổ chức Tiệc cưới chay, Lễ hằng thuận, Mừng thọ, Tân gia tại quán hoặc giao mâm nóng tận nhà tại TP. Hải Dương.",
      "Đặt cỗ lẻ vui lòng báo trước 3–4 giờ; đặt cỗ ngày Rằm/Mùng 1 hoặc tiệc trên 3 mâm vui lòng đặt trước tối thiểu 24 giờ.",
      "Chính sách ưu đãi đoàn đặt nhiều mâm • [CHỜ ĐIỀN THỰC TẾ: Quà tặng kèm hoặc mức ưu đãi khi đặt từ 5 mâm trở lên]"
    ],
    packages: [
      {
        id: "set-500",
        name: "Mâm Cỗ Chay An Lạc",
        price: 500000,
        dishCount: "6 – 7 món chọn lọc",
        guests: "4 – 6 thực khách",
        badge: "Gọn gàng ấm cúng",
        image: "./assets/images/setco/set-500.000.webp",
        imageFallback: "./assets/images/setco/set-500.000.jpg",
        desc: "Phù hợp bữa cơm gia đình nhỏ hoặc mâm cúng gia tiên thanh tịnh, đầy đủ khai vị, kho, xào và canh dưỡng sinh."
      },
      {
        id: "set-550",
        name: "Mâm Cỗ Chay Thanh Tịnh",
        price: 550000,
        dishCount: "7 món hài hòa",
        guests: "5 – 6 thực khách",
        badge: "Cân đối tròn vị",
        image: "./assets/images/setco/set-550.000.webp",
        imageFallback: "./assets/images/setco/set-550.000.jpg",
        desc: "Thực đơn 7 món chay truyền thống tươi ngon, bày biện trang nhã cho mâm cơm sum họp cuối tuần hoặc cúng lễ."
      },
      {
        id: "set-600",
        name: "Mâm Cỗ Chay Viên Mãn",
        price: 600000,
        dishCount: "7 – 8 món hài hòa",
        guests: "6 thực khách",
        badge: "Gia đình sum vầy",
        image: "./assets/images/setco/set-600.000.webp",
        imageFallback: "./assets/images/setco/set-600.000.jpg",
        desc: "Kết hợp gỏi thanh mát, nem nấm giòn rụm, món kho nồi đất, xào ngũ sắc, xôi/cơm sen và canh củ quả ngọt lành."
      },
      {
        id: "set-650",
        name: "Mâm Cỗ Chay Cúng Rằm Truyền Thống",
        price: 650000,
        dishCount: "8 món truyền thống",
        guests: "6 – 8 thực khách",
        badge: "Đặt nhiều nhất dịp Rằm",
        image: "./assets/images/setco/set-650.000.webp",
        imageFallback: "./assets/images/setco/set-650.000.jpg",
        desc: "Mâm cỗ 8 món chuẩn nếp truyền thống Bắc Bộ dành cho ngày Rằm, Mùng 1, giỗ chạp — giao nóng đúng giờ cúng lễ."
      },
      {
        id: "set-700",
        name: "Mâm Cỗ Chay Đoàn Viên",
        price: 700000,
        dishCount: "8 món đặc tuyển",
        guests: "7 – 8 thực khách",
        badge: "Đầy đặn trang trọng",
        image: "./assets/images/setco/set-700.000.webp",
        imageFallback: "./assets/images/setco/set-700.000.jpg",
      desc: "Nâng cấp với các món nấm quý và tàu hũ ký danh của Liên Hoa, rất được ưa chuộng trong dịp họp mặt họ hàng."
      },
      {
        id: "set-800",
        name: "Mâm Cỗ Chay Hưng Thịnh",
        price: 800000,
        dishCount: "8 – 9 món đặc sắc",
        guests: "8 – 10 thực khách",
        badge: "Tiếp khách & Tân gia",
        image: "./assets/images/setco/set-800.000.webp",
        imageFallback: "./assets/images/setco/set-800.000.jpg",
        desc: "Thực đơn thịnh soạn gồm các món ký danh đặc sắc kèm lẩu nấm hoặc canh bát bảo ninh 8 giờ cho bàn tiệc 8–10 người."
      },
      {
        id: "set-1000",
        name: "Mâm Cỗ Chay Đại Cát Thượng Hạng",
        price: 1000000,
        dishCount: "9 – 10 món thượng hạng",
        guests: "10 thực khách",
        badge: "Tiệc cưới & Mừng thọ",
        image: "./assets/images/setco/set-1.000.000.webp",
        imageFallback: "./assets/images/setco/set-1.000.000.jpg",
        desc: "Gói tiệc chay cao cấp nhất hội tụ nấm quý, hạt sen, tuyết yến trình bày nghệ thuật cho Tiệc cưới chay và Đại lễ mừng thọ."
      }
    ]
  },

  founderAndKitchen: {
    name: "Chị Nguyễn Thị Thạo & Đội Ngũ Căn Bếp Liên Hoa",
    role: "Người gieo duyên sáng lập & Tập thể đầu bếp, nhân viên phục vụ tại Hải Dương",
    quote: "“Mỗi đĩa rau sạch, mỗi nồi nước dùng ninh suốt 8 giờ đều được chuẩn bị bằng tấm lòng hiếu kính như nấu cho chính cha mẹ và người thân trong gia đình.”",
    paragraphs: [
      "Giữa nhịp sống bận rộn tại thành phố Hải Dương, chị Nguyễn Thị Thạo cùng tập thể đầu bếp Liên Hoa Chay luôn giữ vững nguyên tắc: bếp phải sạch, nguyên liệu phải tươi mới mỗi sớm và nụ cười đón khách phải luôn ấm áp, chân thành.",
      "Từ khâu nhặt từng cọng rau ngót, ngâm hạt sen tươi cho tới cách bài trí mâm cỗ cúng gia tiên trang nghiêm — tất cả đều gửi gắm mong ước mang lại sự an tâm trọn vẹn cho mọi thực khách ghé thăm. [CHỜ ĐIỀN THỰC TẾ: Lời nhắn nhủ riêng của chị Nguyễn Thị Thạo]"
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
      role: "Phật tử Chùa Đống Cao",
      quote: "Tàu hũ Liên Hoa béo mịn, nước lẩu ngọt thanh tự nhiên. Không gian yên tĩnh, rất hợp đi lễ chùa xong ghé ăn.",
      rating: 5
    },
    {
      name: "Anh Tuấn Vũ",
      role: "Phường Tứ Minh, TP. Hải Dương",
      quote: "Buffet 35+ món, món nào cũng tươi và đậm vị, nhân viên nhiệt tình. Bãi xe rộng, dễ đỗ ô tô.",
      rating: 5
    },
    {
      name: "Gia đình chị Mai Lan",
      role: "TP. Hải Dương • [CHỜ CẬP NHẬT ĐÁNH GIÁ THẬT BỔ SUNG TỪ GOOGLE MAPS / FANPAGE]",
      quote: "Đặt mâm cỗ chay cúng Rằm cho cả nhà, trình bày trang nghiêm, ai cũng khen ngon.",
      rating: 5
    }
  ],

  seoArticles: [
    {
      id: "quan-chay-ngon-hai-duong",
      tag: "Điểm Hẹn Hải Dương",
      readTime: "4 phút đọc",
      title: "Kinh Nghiệm Chọn Quán Chay Ngon Hải Dương Ấm Cúng Cho Cả Gia Đình",
      excerpt: "Gợi ý không gian thưởng chay thanh tịnh trên đường Trường Chinh với thực đơn mềm dịu cho ông bà, giàu dinh dưỡng cho trẻ nhỏ và bãi đỗ ô tô rộng rãi.",
      image: "./assets/images/space/space-07.webp",
      imageFallback: "./assets/images/space/space-07.jpg",
      content: [
        "Khi đi ăn cùng đại gia đình nhiều thế hệ tại Hải Dương, tiêu chí quan trọng nhất không chỉ nằm ở hương vị món ăn thanh ngọt tự nhiên mà còn ở sự thuận tiện đi lại, chỗ đỗ xe rộng và không gian yên tĩnh dễ trò chuyện.",
        "Tọa lạc tại Lô 94.7 đường Trường Chinh (phường Tứ Minh), Nhà hàng Chay Liên Hoa sở hữu sảnh tầng 1 thoáng rộng dưới mái ngói gỗ truyền thống cùng khu phòng trà bệt tầng 2 tĩnh lặng. Thực đơn kết hợp linh hoạt giữa Buffet 35+ món (119.000đ/người) và các món gọi nóng hổi như Tàu hũ sốt nấm tuyết, Cơm hạt sen lá sen, Lẩu nấm ninh củ quả 8 giờ.",
        "Nhờ nói không với phụ gia điều vị gắt cổ và ưu tiên rau nấm tươi thu hoạch mỗi ngày, bữa cơm chay tại Liên Hoa luôn mang lại cảm giác nhẹ bụng, thư thái cho cả người cao tuổi lẫn các bạn trẻ."
      ]
    },
    {
      id: "dat-mam-co-chay-ngay-ram",
      tag: "Mâm Cỗ Truyền Thống",
      readTime: "3 phút đọc",
      title: "Đặt Mâm Cỗ Chay Ngày Rằm & Giỗ Chạp Tại Hải Dương Cần Lưu Ý Gì?",
      excerpt: "Cách chọn gói mâm cỗ chay từ 500.000đ đến 1.000.000đ cân đối đủ món khai vị, giò nấm, món kho, xào và canh dưỡng sinh giao nóng tận nhà.",
      image: "./assets/images/setco/set-650.000.webp",
      imageFallback: "./assets/images/setco/set-650.000.jpg",
      content: [
        "Mâm cỗ chay dâng cúng gia tiên ngày Rằm, Mùng 1, lễ Vu Lan hay dịp giỗ chạp thể hiện tấm lòng thành kính và ước nguyện bình an cho gia đạo. Một mâm cỗ chuẩn vị cần hài hòa cả sắc – hương – vị từ 6 đến 10 món mà không lạm dụng đồ chiên rán nhiều dầu mỡ.",
        "Tại Liên Hoa Chay Hải Dương, 07 gói mâm cỗ từ 500.000đ, 550.000đ, 600.000đ, 650.000đ, 700.000đ, 800.000đ đến 1.000.000đ đều được bếp trưởng lên thực đơn cân đối, nấu mới hoàn toàn và đóng hộp giữ nhiệt sạch đẹp giao tận cửa đúng giờ cúng lễ.",
        "Gia chủ chỉ cần chọn gói mâm trên website và bấm gửi qua Zalo 0933.286.133 trước 1 ngày vào dịp lễ lớn để nhà hàng chuẩn bị chu toàn nhất."
      ]
    },
    {
      id: "tiec-cuoi-chay-hai-duong",
      tag: "Tiệc Cưới & Hằng Thuận",
      readTime: "4 phút đọc",
      title: "Xu Hướng Tổ Chức Tiệc Cưới Chay & Lễ Mừng Thọ Thanh Tao Tại Hải Dương",
      excerpt: "Không gian gỗ Á Đông trang trọng cùng thực đơn tiệc chay thượng hạng giúp ngày vui trọng đại thêm nhẹ nhàng, ý nghĩa và trọn niềm hoan hỷ.",
      image: "./assets/images/space/space-08.webp",
      imageFallback: "./assets/images/space/space-08.jpg",
      content: [
        "Ngày càng nhiều cặp đôi trẻ và các gia đình tại Hải Dương lựa chọn tổ chức Tiệc cưới thuần chay, Lễ hằng thuận hoặc Tiệc mừng thọ ông bà như một cách gieo duyên lành và chăm sóc sức khỏe khách mời.",
        "Với kinh nghiệm phục vụ thực tế nhiều bàn tiệc cưới chay và tiệc đoàn quy mô, Liên Hoa Chay thiết kế sẵn các thực đơn bàn 10 người tinh tế, kết hợp súp dưỡng sinh, gỏi ngó sen, tàu hũ ký danh, cơm lá sen và lẩu nấm quý.",
        "Đội ngũ phục vụ tận tâm cùng hệ thống sảnh gỗ ấm cúng giúp buổi lễ diễn ra trang nhã, ấm tình thân và để lại ấn tượng đẹp khó quên trong lòng quan khách."
      ]
    },
    {
      id: "nuoc-dung-cu-qua-8-gio",
      tag: "Bí Quyết Dưỡng Sinh",
      readTime: "3 phút đọc",
      title: "Bí Mật Nồi Nước Dùng Rau Củ Ninh Chậm 8 Tiếng & Phở Chay 0 Đồng",
      excerpt: "Vị ngọt thanh khiết chắt lọc từ củ sen, mía lau, ngô ngọt, củ cải trắng làm nên linh hồn nồi lẩu nấm và những bát phở sẻ chia ấm lòng.",
      image: "./assets/images/moments/moment-01.webp",
      imageFallback: "./assets/images/moments/moment-01.jpg",
      content: [
        "Để tạo nên vị ngọt sâu tự nhiên mà không cần hạt nêm hóa học, gian bếp Liên Hoa đỏ lửa từ sáng sớm, ninh nhỏ lửa củ sen, ngô ngọt, mía lau, táo đỏ và nấm hương khô suốt 8 giờ đồng hồ.",
        "Cũng chính từ nồi nước dùng thanh khiết ấy, những buổi sáng thiện nguyện Phở Chay 0 Đồng tại Liên Hoa Chay đã trao gửi hàng trăm bát phở nóng hổi, trọn vẹn sự trân trọng tới bà con cô bác tại Hải Dương."
      ]
    }
  ]
};
