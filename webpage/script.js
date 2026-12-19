const cafeNames = [
  "โรงไม้ คาเฟ่",
  "สภากาแฟ 36",
  "Draft Coffee Space",
  "Feeldesign Coffee",
  "Roller Roaster",
  "K COFF",
  "กาแฟคุรุ (พี่หลวง)",
  "BLACK BLOOD Roastery",
  "ATTICO Cafe",
  "COMMON CAFE YALA",
  "Walk Co.",
  "Root Cafe Yala",
  "Copper Beans Coffee",
  "หลง สโลว์บาร์",
  "RATSADORN",
  "WAWEE COFFEE ยะลา",
  "Soulbrew Cafe & Bistro",
  "Moon Cafe",
  "BonBon Matcha Tea Lab",
  "Banoffee' Yala",
  "Brew Brothers Coffee Yala",
  "Remind Coffee & Roastery",
  "APE Coffee & Roastery",
  "Tujohbelas.1",
  "LUPIN",
  "Sao Cafe Yala",
  "Million Yala",
  "FangThon",
  "iKKO",
  "Cafe Relax",
  "Front Coffee & Roti x Garden",
  "Cat Cafe Yala",
  "Crema Cloud",
  "Cafe de Yanni",
  "Soulbar.café",
  "Craftfee Bar",
  "Rest Mood Cafe",
  "Vagabond Roastery",
  "Coffee Garage",
  "Littlewhite Gelatohouse",
  "Why Coffee Cafe",
  "Tu Cafe Yala",
  "RayRon Cafe",
  "ปิติ Speciality Coffee Society",
  "Friend Coffee",
  "Sasuk Coffee",
  "BOB Slowbar",
  "The Secret Coff",
  "FALSETTO BISTRO",
  "Root Cafe",
  "Lobby Cafe",
  "Theory café",
  "GAM",
  "Vagabond Coffee Shop สาย 15",
  "Nous.homecafe",
  "CLOVE cafe",
  "Que Sera Sera",
  "Noklok Cafe (นอกโลกคาเฟ่)",
  "ร้านตู้กาแฟ",
  "ประชาชง",
  "SAFE ZONE COFFEE",
  "ร้านสนทนา",
  "Make Cafe’",
  "Piccolo cafe’",
  "Oxycafe",
  "สุวรรณรส",
  "Maki Cafe",
  "Nhai Cafe",
  "ข้าว คาเฟ่ (Rice Kafe’)",
  "The Wood Yala",
  "I Like Cheese Yala",
  "Monte Home Cafe",
  "Cha Ceylon",
  "ร้านใส่นม สาขายะลา",
  "Share Coffee ยะลา",
  "Marzano",
  "กันเอง",
  "Balloon",
  "Sana Matcha"
];

const cafeDetails = {
  "K COFF": {
    zone: "สวนขวัญเมือง",
    detail: "คาเฟ่ลอฟท์สองชั้น ชั้นบนเห็นวิวสวนสาธารณะ มีกาแฟ ชา เค้ก และครัวซองต์",
    tags: ["นั่งชิว", "กาแฟ", "วิว", "เบเกอรี่"],
    hours: "ทุกวัน 07:30–19:00 น.",
    phone: "097 329 1562",
    map: "https://maps.app.goo.gl/pvuHQbTLH41C9wEb6"
  },
  "Soulbrew Cafe & Bistro": {
    zone: "ริมแม่น้ำปัตตานี",
    detail: "บ้านไม้โมเดิร์นริมแม่น้ำ มีโซนแคมปิ้งและซุ้มไผ่ร่มรื่น กาแฟซิกเนเจอร์ เบเกอรี่ และโทสต์อะโวคาโด",
    tags: ["นั่งชิว", "กาแฟ", "วิว", "ธรรมชาติ"],
    hours: "ทุกวัน 08:00–19:00 น.",
    phone: "098 724 1508",
    map: "https://maps.app.goo.gl/preLnaMB91uUsvBm8"
  },
  "Crema Cloud": {
    zone: "เมืองยะลา",
    detail: "ร้านกว้างอบอุ่น นั่งชิลล์ได้นาน มีเค้กโฮมเมด มัฟฟิน บราวนี่ และกาแฟเงาะ",
    tags: ["นั่งชิว", "กาแฟ", "เบเกอรี่", "ถ่ายรูป"],
    hours: "ทุกวัน 07:00–22:00 น.",
    phone: "087 294 2216",
    map: "https://maps.app.goo.gl/FfD8KvV5XUrk5P4j9"
  },
  "Cafe de Yanni": {
    zone: "สะเตงนอก",
    detail: "ร้านสองชั้น เดินทางสะดวก มุมถ่ายรูปเพียบ มีกาแฟ มะม่วงแช่อิ่มปั่น และช็อกโกแลตดูไบ",
    tags: ["นั่งชิว", "กาแฟ", "ของหวาน", "ถ่ายรูป"],
    hours: "ทุกวัน 07:00–18:00 น.",
    phone: "089 979 7947",
    map: "https://maps.app.goo.gl/xH6g6HzXBkr5pdDn6"
  },
  "Soulbar.café": {
    zone: "ผังเมืองสี่",
    detail: "คาเฟ้สไตล์ญี่ปุ่นมินิมอล งานไม้สีอ่อน แอร์เย็นสบาย มีสปาเก็ตตี้ ชา และโซดาอิตาเลียน",
    tags: ["นั่งชิว", "กาแฟ", "มินิมอล", "อาหาร"],
    hours: "ทุกวัน 08:00–23:00 น.",
    phone: "092 486 0209",
    map: "https://maps.app.goo.gl/Tqjunie5oKMrXfxk7"
  },
  "Craftfee Bar": {
    zone: "ตัวเมืองยะลา",
    detail: "บ้านไม้เก่ารีโนเวทเป็นคาเฟ่สวน โอเพ่นแอร์ร่มรื่น มีมัทฉะสตอเบอรี่ เบเกอรี่ และข้าวหน้าเนื้อ",
    tags: ["นั่งชิว", "กาแฟ", "สวน", "ทำงาน"],
    hours: "ทุกวัน 10:00–22:00 น.",
    phone: "095 879 1341",
    map: "https://maps.app.goo.gl/RXkxwQi1oNDoBkMt8"
  },
  "Rest Mood Cafe": {
    zone: "ธนพล",
    detail: "ร้านเล็กสไตล์เมดิเตอริเนียน เงียบสงบ มีมุมถ่ายรูป เมนูเด่นคือมัทฉะมะพร้าวสดและลาเต้น้ำตาลโตนด",
    tags: ["นั่งชิว", "กาแฟ", "มัทฉะ", "ถ่ายรูป"],
    hours: "ทุกวัน 09:00–19:00 น.",
    phone: "083 653 5280",
    map: "https://maps.app.goo.gl/6PmDvW72BfbuRZKYA"
  },
  "Theory café": {
    zone: "ตัวเมืองยะลา",
    detail: "ร้านตกแต่งสวย มุมถ่ายรูปเยอะ โปร่งสบาย ที่นั่งเพียงพอทั้งมาเดี่ยวและมาเป็นกลุ่ม",
    tags: ["นั่งชิว", "กาแฟ", "ถ่ายรูป"],
    hours: "จันทร์–ศุกร์ 08:00–22:00 น. / เสาร์–อาทิตย์ 09:00–22:00 น.",
    phone: "096 824 4888",
    map: "https://maps.app.goo.gl/ta71Qxv1pSyyKNnZ9"
  },
  "GAM": {
    zone: "ตลาดเก่า",
    detail: "คาเฟ่โคซี่ โปร่งโล่ง แสงสวยถ่ายรูปขึ้น เหมาะนั่งทำงาน มีกาแฟ มัจฉะ และบานอฟฟี่",
    tags: ["นั่งชิว", "กาแฟ", "ทำงาน", "มัทฉะ"],
    hours: "ทุกวัน 09:00–21:00 น.",
    phone: "082 376 5759",
    map: "https://maps.app.goo.gl/NCnjGLfC2qdfhUNV7"
  },
  "Vagabond Coffee Shop สาย 15": {
    zone: "สะเตงนอก",
    detail: "เดิมเป็นโรงคั่วกาแฟมาก่อน ตกแต่งแนวแกลเลอรี่โทนครีม เหมาะนั่งอ่านหนังสือ มีเก้าอี้แคมปิ้งหน้าร้าน",
    tags: ["นั่งชิว", "กาแฟ", "คั่วเอง", "อ่านหนังสือ"],
    map: "https://google.com/maps/search/?api=1&query=VAGABOND%20COFFEE%20SHOP%20SAI%2015%206.514843%2C101.271522"
  },
  "Nous.homecafe": {
    zone: "ตลาดเก่า เมืองยะลา",
    detail: "คาเฟ่และเบเกอรี่โทนอบอุ่นเหมือนบ้าน เครื่องดื่มและขนมรสละมุน นั่งจิบกาแฟได้ยาวๆ",
    tags: ["นั่งชิว", "กาแฟ", "เบเกอรี่"],
    map: "https://www.google.com/maps/search/?api=1&query=Nous.homecafe%20ยะลา"
  },
  "CLOVE cafe": {
    zone: "เมืองยะลา",
    detail: "ร้านสองชั้น ชั้นล่างมินิมอลโทนขาว ชั้นบนโทนชมพูมีลายการ์ตูน ถูกใจสายถ่ายรูป",
    tags: ["นั่งชิว", "กาแฟ", "ถ่ายรูป"],
    map: "https://www.google.com/maps/search/?api=1&query=CLOVE%20cafe%20ยะลา"
  },
  "Que Sera Sera": {
    zone: "เมืองยะลา",
    detail: "ร้านเล็กอาคารทรงจั่วสไตล์โมเดิร์น โปร่งสบาย เด่นที่เค้กและกาแฟ เหมาะแวะพักสั้นๆ",
    tags: ["นั่งชิว", "กาแฟ", "เค้ก"],
    map: "https://www.google.com/maps/search/?api=1&query=Que%20Sera%20Sera%20ยะลา"
  },
  "Noklok Cafe (นอกโลกคาเฟ่)": {
    zone: "เมืองยะลา",
    detail: "คาเฟ่ฮาลาล มีทั้งอาหารและเครื่องดื่มครบในร้านเดียว บรรยากาศสบาย เหมาะมากับเพื่อนและครอบครัว",
    tags: ["นั่งชิว", "ฮาลาล", "อาหาร"],
    map: "https://www.google.com/maps/search/?api=1&query=Noklok%20Cafe%20ยะลา"
  },
  "ร้านตู้กาแฟ": {
    zone: "เมืองยะลา",
    detail: "ร้านกาแฟเล็กในบรรยากาศร่มรื่น คัดเมล็ดและใส่ใจการชง มีเค้กหลายรสให้กินคู่",
    tags: ["นั่งชิว", "กาแฟ", "สายกาแฟ"],
    map: "https://www.google.com/maps/search/?api=1&query=ร้านตู้กาแฟ%20ยะลา"
  },
  "ประชาชง": {
    zone: "เมืองยะลา",
    detail: "ร้านเครื่องดื่มสไตล์วัยรุ่น เมนูหลากหลาย บรรยากาศสนุกเหมาะมานั่งคุยกับเพื่อน",
    tags: ["นั่งชิว", "เครื่องดื่ม", "วัยรุ่น"],
    map: "https://www.google.com/maps/search/?api=1&query=ประชาชง%20ยะลา"
  },
  "SAFE ZONE COFFEE": {
    zone: "สะเตง",
    detail: "ร้านกาแฟบรรยากาศดี ถ่ายรูปสวยทุกมุม นั่งทำงานได้ยาวๆ ชาเงาะและชาเย็นเป็นเมนูเด่น",
    tags: ["นั่งชิว", "กาแฟ", "ทำงาน", "ถ่ายรูป"],
    hours: "ทุกวัน 10:00–24:00 น.",
    phone: "065 320 0120",
    map: "https://www.google.com/maps/place?q=place_id:ChIJaXSVo6J1szERaJJzsse5_qY"
  },
  "ร้านสนทนา": {
    zone: "ห้าแยกยะลา",
    detail: "ร้านน้ำชาฮาลาลใจกลางเมือง นั่งเก้าอี้แคมป์กลางแจ้ง เมนูอาหารและเครื่องดื่มเยอะ นั่งชิลได้ทั้งวัน",
    tags: ["นั่งชิว", "ฮาลาล", "อาหาร"],
    map: "https://www.google.com/maps/search/?api=1&query=ร้านสนทนา%20ยะลา"
  },
  "Make Cafe’": {
    zone: "ยะลา",
    detail: "คาเฟ่ในเมืองยะลา บรรยากาศสบายเหมาะนั่งจิบกาแฟและถ่ายรูป",
    tags: ["นั่งชิว", "กาแฟ", "ถ่ายรูป"],
    map: "https://www.google.com/maps/search/?api=1&query=Make%20Cafe%20ยะลา"
  },
  "Piccolo cafe’": {
    zone: "ยะลา",
    detail: "คาเฟ่ขนาดกะทัดรัดในยะลา เมนูกาแฟและเครื่องดื่มได้รับการแนะนำจากคนในพื้นที่",
    tags: ["นั่งชิว", "กาแฟ"],
    map: "https://www.google.com/maps/search/?api=1&query=Piccolo%20cafe%20ยะลา"
  },
  "Oxycafe": {
    zone: "ยะลา",
    detail: "คาเฟ่ในยะลาที่มีทั้งอาหารฮาลาลและเครื่องดื่ม เหมาะแวะพักและนั่งชิล",
    tags: ["นั่งชิว", "ฮาลาล", "อาหาร"],
    map: "https://www.google.com/maps/search/?api=1&query=Oxycafe%20ยะลา"
  },
  "สุวรรณรส": {
    zone: "ยะลา",
    detail: "ร้านอาหารและคาเฟ่ในยะลา บรรยากาศสบาย เหมาะมานั่งพักและหาของกินพื้นเมือง",
    tags: ["นั่งชิว", "อาหาร", "ของกินพื้นเมือง"],
    map: "https://www.google.com/maps/search/?api=1&query=สุวรรณรส%20ยะลา"
  },
  "Maki Cafe": {
    zone: "สะเตง",
    detail: "คาเฟ่และร้านอาหารสไตล์มินิมอลโทนขาว มีทั้งอาหารไทย อาหารญี่ปุ่น สเต๊ก และสปาเก็ตตี้",
    tags: ["นั่งชิว", "กาแฟ", "อาหาร", "มินิมอล"],
    hours: "ทุกวัน 10:00–21:00 น.",
    phone: "083 193 7979",
    map: "https://www.google.com/maps/search/?api=1&query=Maki%20Cafe%20ยะลา"
  },
  "Nhai Cafe": {
    zone: "ยะลา",
    detail: "คาเฟ่ในยะลาที่มีทั้งกาแฟและอาหารจานเดียว เหมาะแวะทานและนั่งพัก",
    tags: ["นั่งชิว", "กาแฟ", "อาหาร"],
    map: "https://www.google.com/maps/search/?api=1&query=Nhai%20Cafe%20ยะลา"
  },
  "ข้าว คาเฟ่ (Rice Kafe’)": {
    zone: "เมืองยะลา",
    detail: "ร้านกาแฟในเมืองยะลาที่คนแนะนำ เหมาะแวะนั่งชิมกาแฟและพักผ่อน",
    tags: ["นั่งชิว", "กาแฟ"],
    map: "https://www.google.com/maps/search/?api=1&query=ข้าว%20คาเฟ่%20ยะลา"
  },
  "The Wood Yala": {
    zone: "ถนนสุขยางค์ 2",
    detail: "บ้านพักอาศัยที่ดัดแปลงเป็นคาเฟ่ ตกแต่งด้วยตุ๊กตาน่ารักและสวนหย่อม มุมถ่ายรูปเยอะ มีลาเต้ น้ำส้มสูตรเฉพาะ และเค้กช็อกโกแลตทำเอง",
    tags: ["นั่งชิว", "กาแฟ", "ถ่ายรูป", "เค้ก"],
    map: "https://www.google.com/maps/search/?api=1&query=The%20Wood%20yala%206.536175%2C101.278141"
  },
  "I Like Cheese Yala": {
    zone: "กลางเมืองยะลา",
    detail: "คาเฟ่เค้กน่ารักกลางเมืองยะลา เหมาะแวะนั่งจิบกาแฟคู่เค้กและถ่ายรูป",
    tags: ["นั่งชิว", "กาแฟ", "เค้ก", "ถ่ายรูป"],
    map: "https://www.google.com/maps/search/?api=1&query=I%20Like%20Cheese%20Yala"
  },
  "Monte Home Cafe": {
    zone: "เมืองยะลา",
    detail: "คาเฟ่โทนอบอุ่นเหมือนบ้าน จิบกาแฟและขนมได้สบายๆ เหมาะนั่งพักผ่อน",
    tags: ["นั่งชิว", "กาแฟ", "เบเกอรี่"],
    map: "https://www.google.com/maps/search/?api=1&query=Monte%20Home%20Cafe%20ยะลา"
  },
  "Cha Ceylon": {
    zone: "ถนนปางม่วง 5 สะเตง",
    detail: "ร้านชาเล็กๆ ข้างโรงเรียนพัฒนาฯ คนแวะต่อคิวซื้อทุกวัน เมนูเด่นคือมัทฉะโกโก้ หอมเข้มข้น มีทั้งชาไทย ชาเขียว และโกโก้",
    tags: ["นั่งชิว", "ชา", "มัทฉะ", "ฮิต"],
    map: "https://www.google.com/maps/search/?api=1&query=Chaceylon%20By%20kruwaasah%206.541331%2C101.285527"
  },
  "ร้านใส่นม สาขายะลา": {
    zone: "ตลาดเดินเล่น สะเตง",
    detail: "คาเฟ่ในตลาดเดินเล่น ป้ายเด่นหาง่าย เมนูเยอะทั้งเครื่องดื่มนม ขนมปัง บิงซู และอาหารคาว",
    tags: ["นั่งชิว", "ของหวาน", "บิงซู", "ตลาด"],
    map: "https://www.google.com/maps/search/?api=1&query=ร้านใส่นม%20สาขายะลา"
  },
  "Share Coffee ยะลา": {
    zone: "เมืองยะลา",
    detail: "คาเฟ่สายนั่งทำงาน มีปลั๊กและ Wi-Fi รองรับ บรรยากาศเงียบสงบ เหมาะนั่งยาวๆ",
    tags: ["นั่งชิว", "กาแฟ", "ทำงาน", "wifi"],
    map: "https://www.google.com/maps/search/?api=1&query=Share%20Coffee%20ยะลา"
  },
  "Marzano": {
    zone: "ถนนสุขยางค์ 1 สะเตง",
    detail: "คาเฟ่และร้านอาหารฮาลาลเปิดใหม่ บรรยากาศอบอุ่นเท่ๆ โต๊ะไม้จัดวางโล่ง เด่นที่สเต๊ก ผัดไทย เบอร์เกอร์ และชาไทย",
    tags: ["นั่งชิว", "ฮาลาล", "อาหาร", "ถ่ายรูป"],
    hours: "ทุกวัน 10:30–21:00 น.",
    phone: "092 465 8877",
    map: "https://www.google.com/maps/place?q=place_id:ChIJW7SjEZJ1szERt7ZnRp1xhDM"
  },
  "กันเอง": {
    zone: "เมืองยะลา",
    detail: "คาเฟ่ในเมืองยะลา บรรยากาศเป็นกันเอง เหมาะนั่งพักผ่อนและแวะชิมเครื่องดื่ม",
    tags: ["นั่งชิว", "กาแฟ"],
    map: "https://www.google.com/maps/search/?api=1&query=กันเอง%20คาเฟ่%20ยะลา"
  },
  "Balloon": {
    zone: "เมืองยะลา",
    detail: "คาเฟ่ในเมืองยะลา บรรยากาศสบาย เหมาะมานั่งชิลและถ่ายรูป",
    tags: ["นั่งชิว", "กาแฟ", "ถ่ายรูป"],
    map: "https://www.google.com/maps/search/?api=1&query=Balloon%20คาเฟ่%20ยะลา"
  },
  "Sana Matcha": {
    zone: "ถนนปางม่วง 4 สะเตง",
    detail: "คาเฟ่มัทฉะมินิมอลโทนเอิร์ธ มีต้นไม้ใหญ่กลางร้าน ที่นั่งวงกลม และกระจกคลื่น ทุกมุมถ่ายรูปสวย ใช้ชงมัทฉะด้วยอุปกรณ์และวิธีญี่ปุ่น",
    tags: ["นั่งชิว", "มัทฉะ", "มินิมอล", "ถ่ายรูป"],
    hours: "ทุกวัน 09:30–19:00 น.",
    phone: "082 991 9656",
    map: "https://www.google.com/maps/place?q=place_id:ChIJNamZ5uR1szERdy04R_NBtD0"
  }
};

const estimatedHours = {
  "โรงไม้ คาเฟ่": "โดยประมาณ · ทุกวัน 08:00–18:00 น.",
  "สภากาแฟ 36": "โดยประมาณ · ทุกวัน 06:00–17:00 น.",
  "Draft Coffee Space": "โดยประมาณ · ทุกวัน 08:00–18:00 น.",
  "Feeldesign Coffee": "โดยประมาณ · ทุกวัน 09:00–19:00 น.",
  "Roller Roaster": "โดยประมาณ · ทุกวัน 08:00–17:00 น.",
  "กาแฟคุรุ (พี่หลวง)": "โดยประมาณ · ทุกวัน 07:00–17:00 น.",
  "BLACK BLOOD Roastery": "โดยประมาณ · ทุกวัน 08:00–18:00 น.",
  "ATTICO Cafe": "โดยประมาณ · ทุกวัน 10:00–22:00 น.",
  "COMMON CAFE YALA": "โดยประมาณ · ทุกวัน 08:00–20:00 น.",
  "Walk Co.": "โดยประมาณ · ทุกวัน 08:00–18:00 น.",
  "Root Cafe Yala": "โดยประมาณ · ทุกวัน 08:00–18:00 น.",
  "Copper Beans Coffee": "โดยประมาณ · ทุกวัน 08:00–17:00 น.",
  "หลง สโลว์บาร์": "โดยประมาณ · ทุกวัน 10:00–22:00 น.",
  "RATSADORN": "โดยประมาณ · ทุกวัน 10:00–21:00 น.",
  "WAWEE COFFEE ยะลา": "โดยประมาณ · ทุกวัน 08:00–18:00 น.",
  "Moon Cafe": "โดยประมาณ · ทุกวัน 09:00–19:00 น.",
  "BonBon Matcha Tea Lab": "โดยประมาณ · ทุกวัน 09:00–19:00 น.",
  "Banoffee' Yala": "โดยประมาณ · ทุกวัน 09:00–19:00 น.",
  "Brew Brothers Coffee Yala": "โดยประมาณ · ทุกวัน 08:00–18:00 น.",
  "Remind Coffee & Roastery": "โดยประมาณ · ทุกวัน 08:00–18:00 น.",
  "APE Coffee & Roastery": "โดยประมาณ · ทุกวัน 08:00–18:00 น.",
  "Tujohbelas.1": "โดยประมาณ · ทุกวัน 10:00–21:00 น.",
  "LUPIN": "โดยประมาณ · ทุกวัน 09:00–19:00 น.",
  "Sao Cafe Yala": "โดยประมาณ · ทุกวัน 08:00–18:00 น.",
  "Million Yala": "โดยประมาณ · ทุกวัน 10:00–22:00 น.",
  "FangThon": "โดยประมาณ · ทุกวัน 10:00–21:00 น.",
  "iKKO": "โดยประมาณ · ทุกวัน 09:00–19:00 น.",
  "Cafe Relax": "โดยประมาณ · ทุกวัน 09:00–19:00 น.",
  "Front Coffee & Roti x Garden": "โดยประมาณ · ทุกวัน 07:00–18:00 น.",
  "Cat Cafe Yala": "โดยประมาณ · ทุกวัน 10:00–20:00 น.",
  "Vagabond Roastery": "โดยประมาณ · ทุกวัน 08:00–17:00 น.",
  "Coffee Garage": "โดยประมาณ · ทุกวัน 08:00–18:00 น.",
  "Littlewhite Gelatohouse": "โดยประมาณ · ทุกวัน 11:00–21:00 น.",
  "Why Coffee Cafe": "โดยประมาณ · ทุกวัน 08:00–18:00 น.",
  "Tu Cafe Yala": "โดยประมาณ · ทุกวัน 08:00–18:00 น.",
  "RayRon Cafe": "โดยประมาณ · ทุกวัน 08:00–19:00 น.",
  "ปิติ Speciality Coffee Society": "โดยประมาณ · ทุกวัน 08:00–17:00 น.",
  "Friend Coffee": "โดยประมาณ · ทุกวัน 08:00–19:00 น.",
  "Sasuk Coffee": "โดยประมาณ · ทุกวัน 08:00–18:00 น.",
  "BOB Slowbar": "โดยประมาณ · ทุกวัน 10:00–22:00 น.",
  "The Secret Coff": "โดยประมาณ · ทุกวัน 09:00–19:00 น.",
  "FALSETTO BISTRO": "โดยประมาณ · ทุกวัน 11:00–22:00 น.",
  "Root Cafe": "โดยประมาณ · ทุกวัน 08:00–18:00 น.",
  "Lobby Cafe": "โดยประมาณ · ทุกวัน 08:00–18:00 น.",
  "Vagabond Coffee Shop สาย 15": "โดยประมาณ · ทุกวัน 08:00–18:00 น.",
  "Nous.homecafe": "โดยประมาณ · ทุกวัน 08:00–18:00 น.",
  "CLOVE cafe": "โดยประมาณ · ทุกวัน 09:00–19:00 น.",
  "Que Sera Sera": "โดยประมาณ · ทุกวัน 09:00–18:00 น.",
  "Noklok Cafe (นอกโลกคาเฟ่)": "โดยประมาณ · ทุกวัน 09:00–21:00 น.",
  "ร้านตู้กาแฟ": "โดยประมาณ · ทุกวัน 07:00–17:00 น.",
  "ประชาชง": "โดยประมาณ · ทุกวัน 10:00–20:00 น.",
  "ร้านสนทนา": "โดยประมาณ · ทุกวัน 09:00–21:00 น.",
  "Make Cafe’": "โดยประมาณ · ทุกวัน 08:00–18:00 น.",
  "Piccolo cafe’": "โดยประมาณ · ทุกวัน 08:00–18:00 น.",
  "Oxycafe": "โดยประมาณ · ทุกวัน 09:00–20:00 น.",
  "สุวรรณรส": "โดยประมาณ · ทุกวัน 08:00–18:00 น.",
  "Nhai Cafe": "โดยประมาณ · ทุกวัน 09:00–20:00 น.",
  "ข้าว คาเฟ่ (Rice Kafe’)": "โดยประมาณ · ทุกวัน 08:00–17:00 น.",
  "The Wood Yala": "โดยประมาณ · ทุกวัน 08:00–18:00 น.",
  "I Like Cheese Yala": "โดยประมาณ · ทุกวัน 09:00–19:00 น.",
  "Monte Home Cafe": "โดยประมาณ · ทุกวัน 08:00–18:00 น.",
  "Cha Ceylon": "โดยประมาณ · ทุกวัน 08:00–18:00 น.",
  "ร้านใส่นม สาขายะลา": "โดยประมาณ · ทุกวัน 10:00–21:00 น.",
  "Share Coffee ยะลา": "โดยประมาณ · ทุกวัน 08:00–18:00 น.",
  "กันเอง": "โดยประมาณ · ทุกวัน 08:00–18:00 น.",
  "Balloon": "โดยประมาณ · ทุกวัน 10:00–21:00 น."
};

const igLinks = {
  "Crema Cloud": "https://www.instagram.com/cremacloud.yala/",
  "Cafe de Yanni": "https://www.instagram.com/cafedeyanni/",
  "Soulbar.café": "https://www.instagram.com/soulbar.cafe/",
  "Theory café": "https://www.instagram.com/theory.cafe782/",
  "GAM": "https://www.instagram.com/gam.planet/",
  "K COFF": "https://www.instagram.com/k__coff/",
  "Craftfee Bar": "https://www.instagram.com/craftfee.bar/",
  "Soulbrew Cafe & Bistro": "https://www.instagram.com/soulbrew.cafe.yala/",
  "The Secret Coff": "https://www.instagram.com/thesecret.coff",
  "SAFE ZONE COFFEE": "https://www.instagram.com/safezone_coffee.07/",
  "Sana Matcha": "https://www.instagram.com/sanamatcha.yala",
  "Draft Coffee Space": "https://www.instagram.com/draft.coffeespace/",
  "Feeldesign Coffee": "https://www.instagram.com/feeldesigncoffee/",
  "Million Yala": "https://www.instagram.com/million.yala/"
};

const imageLinks = {
  "The Wood Yala": "https://pub-fe156f921552457ea366c2008a983282.r2.dev/wp-content/uploads/2026/08/12003052/the-wood-yala-cover-1.webp",
  "I Like Cheese Yala": "https://pub-fe156f921552457ea366c2008a983282.r2.dev/wp-content/uploads/2026/08/18232409/i-like-cheese-cover.webp",
  "Vagabond Coffee Shop สาย 15": "https://pub-fe156f921552457ea366c2008a983282.r2.dev/wp-content/uploads/2026/08/10041618/vagabond-coffee-shop-sai-15-cover.webp",
  "BLACK BLOOD Roastery": "https://pub-fe156f921552457ea366c2008a983282.r2.dev/wp-content/uploads/2026/08/19213522/black-blood-roastery-cover.webp",
  "Soulbrew Cafe & Bistro": "https://pub-fe156f921552457ea366c2008a983282.r2.dev/wp-content/uploads/2026/08/10040346/soulbrew-specialty-cafe-bistro-cover.webp",
  "ร้านใส่นม สาขายะลา": "https://pub-fe156f921552457ea366c2008a983282.r2.dev/wp-content/uploads/2026/08/10035419/ransainm-sakhayala-cover.webp",
  "Cha Ceylon": "https://pub-fe156f921552457ea366c2008a983282.r2.dev/wp-content/uploads/2026/08/10031206/chaceylon-by-kruwaasah-cover.webp",
  "Rest Mood Cafe": "https://www.paknaidi.com/wp-content/uploads/2026/08/Rest_Mood_Cafe.webp",
  "Crema Cloud": "https://www.paknaidi.com/wp-content/uploads/2026/08/Crema_Cloud.webp",
  "Cafe de Yanni": "https://www.paknaidi.com/wp-content/uploads/2026/08/Cafe_de_yanni.webp",
  "Soulbar.café": "https://www.paknaidi.com/wp-content/uploads/2026/08/Soul_bar.webp",
  "Theory café": "https://www.paknaidi.com/wp-content/uploads/2026/08/Theory_cafe.webp",
  "GAM": "https://www.paknaidi.com/wp-content/uploads/2026/08/GAM.webp",
  "Noklok Cafe (นอกโลกคาเฟ่)": "https://www.paknaidi.com/wp-content/uploads/2026/08/NokLok_cafe.webp",
  "Craftfee Bar": "https://www.paknaidi.com/wp-content/uploads/2026/08/Craftfee_Bar.webp",
  "Littlewhite Gelatohouse": "https://pub-fe156f921552457ea366c2008a983282.r2.dev/wp-content/uploads/2024/11/06161128/Little-White-%E0%B8%84%E0%B8%B2%E0%B9%80%E0%B8%9F%E0%B9%88%E0%B8%A1%E0%B8%B4%E0%B8%99%E0%B8%B4%E0%B8%A1%E0%B8%AD%E0%B8%A5-%E0%B9%83%E0%B8%88%E0%B8%81%E0%B8%A5%E0%B8%B2%E0%B8%87%E0%B9%80%E0%B8%A1%E0%B8%B7%E0%B8%AD%E0%B8%87%E0%B8%A2%E0%B8%B0%E0%B8%A5%E0%B8%B2-%E0%B8%96%E0%B9%88%E0%B8%B2%E0%B8%A2%E0%B8%A3%E0%B8%B9%E0%B8%9B%E0%B8%AA%E0%B8%A7%E0%B8%A2-%E0%B8%81%E0%B8%B2%E0%B9%81%E0%B8%9F%E0%B8%AD%E0%B8%A3%E0%B9%88%E0%B8%AD%E0%B8%A2-1-scaled.jpg",
  "Share Coffee ยะลา": "https://pub-fe156f921552457ea366c2008a983282.r2.dev/wp-content/uploads/2025/07/08094442/Share-Coffee-%E0%B8%84%E0%B8%B2%E0%B9%80%E0%B8%9F%E0%B9%88%E0%B8%AA%E0%B8%87%E0%B8%9A%E0%B9%86-%E0%B9%83%E0%B8%99%E0%B8%A2%E0%B8%B0%E0%B8%A5%E0%B8%B2-%E0%B8%97%E0%B8%B5%E0%B9%88%E0%B9%80%E0%B8%AB%E0%B8%A1%E0%B8%B2%E0%B8%B0%E0%B8%81%E0%B8%B1%E0%B8%9A%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%A1%E0%B8%B2%E0%B8%99%E0%B8%B1%E0%B9%88%E0%B8%87%E0%B8%84%E0%B8%B8%E0%B8%A2%E0%B8%87%E0%B8%B2%E0%B8%99-2-scaled.jpg",
  "ร้านสนทนา": "https://pub-fe156f921552457ea366c2008a983282.r2.dev/wp-content/uploads/2026/08/10035457/ransnthna-halal-01.webp",
  "Friend Coffee": "https://pub-fe156f921552457ea366c2008a983282.r2.dev/wp-content/uploads/2026/08/10031656/friend-coffee-s-1-cover.webp",
  "Maki Cafe": "https://s1-th.alongwalker.co/wp-content/uploads/2024/07/image-6848500c08d293ef73e0be5068ba8af0-166ee8137e361719d429669d6e923240.jpg",
  "CLOVE cafe": "https://s1-th.alongwalker.co/wp-content/uploads/2024/07/image-6848500c08d293ef73e0be5068ba8af0-0f18a1c2693543b8ddc4c4f216680e20.jpg",
  "Tu Cafe Yala": "https://s1-th.alongwalker.co/wp-content/uploads/2024/10/image-6a0822fc7172b3594b77cda5390f1d40-1ea5fd8c45afe025fd647fcff97d9d9f.jpg",
  "RayRon Cafe": "https://spmcnews.com/wp-content/uploads/2021/07/CC5CBD66-7C2C-4BC9-B0BF-D29A47DE6A97-1024x683.jpeg",
  "ประชาชง": "https://explorersclub.baanlaesuan.com/app/uploads/2024/05/%E0%B8%A2%E0%B8%B0%E0%B8%A5%E0%B8%B2-01EXC_Inside-25-1024x683.jpg",
  "Nous.homecafe": "https://santaihalalthai.com/wp-content/uploads/2025/09/noushomecafeyala.png",
  "Remind Coffee & Roastery": "https://platform-api.makanhalalguide.com/uploads/images/image-1687582053822.png",
  "Cat Cafe Yala": "https://platform-api.makanhalalguide.com/uploads/images/image-1676881085557.png",
  "Oxycafe": "https://platform-api.makanhalalguide.com/uploads/images/image-1725244487378.png",
  "APE Coffee & Roastery": "https://img4.restaurantguru.com/w550/h367/r37b-APE-KAFFE-interior-2026-09.jpg",
  "LUPIN": "https://img.restaurantguru.com/w550/h367/raab-interior-Lupin-coffee.jpg",
  "Million Yala": "https://img4.restaurantguru.com/w550/h367/re99-Million-design-2026-06-1.jpg",
  "FALSETTO BISTRO": "https://img.restaurantguru.com/w550/h367/r6ff-FALSETTO-BISTRO-interior-2022-08.jpg",
  "The Secret Coff": "https://img3.restaurantguru.com/w550/h367/r553-The-secret-coff-interior-2025-05.jpg",
  "BOB Slowbar": "https://img4.restaurantguru.com/w550/h367/rc62-interior-Bob-Slowbar-2026-11.jpg",
  "Coffee Garage": "https://img4.restaurantguru.com/w550/h367/r087-Coffee-Garage-interior-2026-10.jpg",
  "Monte Home Cafe": "https://img.restaurantguru.com/w550/h367/rf61-design-Monte-home-cafe-2025-03.jpg",
  "Tujohbelas.1": "https://img.restaurantguru.com/w550/h367/rd68-design-Tujohbelas-1-17-1-2025-03-1.jpg",
  "iKKO": "https://img4.restaurantguru.com/w550/h367/r2ad-iKKO-coffee.jpg",
  "FangThon": "https://img.restaurantguru.com/w550/h367/r324-FANG-THON-Cafe-design.jpg",
  "Front Coffee & Roti x Garden": "https://img.restaurantguru.com/w550/h367/r277-FRONT-Coffee-and-Roti-design-2025-03.jpg",
  "ข้าว คาเฟ่ (Rice Kafe’)": "https://img.restaurantguru.com/w550/h367/r38d-Rice-kafe-design.jpg",
  "Make Cafe’": "https://img3.restaurantguru.com/w550/h367/rb02-dishes-Make-cafe-yala.jpg",
  "Lobby Cafe": "https://img3.restaurantguru.com/w550/h367/r4d2-Lobby-cafe-design-2025-07.jpg",
  "Why Coffee Cafe": "https://img.restaurantguru.com/w550/h367/r475-interior-Why-coffee-cafe.jpg",
  "Marzano": "https://mytjjrcrjzwxtgpvcghf.supabase.co/storage/v1/object/sign/site-images/1794367326252-7hnvn6.webp?token=eyJraWQiOiJlNDhlZTQ2MS03ZjE3LTQ4MzktOTVhNC1jMzAwNDE0OGI2NjIiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzaXRlLWltYWdlcy8xNzk0MzY3MzI2MjUyLTdobnZuNi53ZWJwIiwic2NvcGUiOiJkb3dubG9hZCIsImlhdCI6MTc5NDM2NzMyNiwiZXhwIjoyMTA5NzI3MzI2fQ.v2z38c12kAdFNwfm3W2NtInkZviFIr9cawH2VVFi9ps",
  "สุวรรณรส": "https://storage.googleapis.com/tripniceday/uploads/places/1721321283233.jpg",
  "Nhai Cafe": "https://img.wongnai.com/p/1920x0/2021/05/11/cc9575b6a0cf421e96e0bb7481b48295.jpg",
  "SAFE ZONE COFFEE": "https://img.wongnai.com/p/1920x0/2024/07/20/6ad212b11b614f16aa839633ecee371b.jpg",
  "Sao Cafe Yala": "https://img.wongnai.com/p/1920x0/2024/01/31/82f2c6159792480a87c50c691245d25f.jpg",
  "Piccolo cafe’": "https://img.wongnai.com/p/1920x0/2019/10/15/24e65d6cbc0b44f5a39ba501e39be5a7.jpg"
};

const moodCategories = [
  {
    id: "alone",
    label: "อยากอยู่คนเดียว",
    note: "ร้านเงียบ มุมส่วนตัว จิบกาแฟเพลินๆ คนเดียวก็ไม่เหงา",
    cafes: [
      "K COFF", "Soulbrew Cafe & Bistro", "Crema Cloud", "Soulbar.café",
      "Craftfee Bar", "Rest Mood Cafe", "Theory café", "GAM",
      "Vagabond Coffee Shop สาย 15", "Nous.homecafe", "Que Sera Sera",
      "ร้านตู้กาแฟ", "SAFE ZONE COFFEE", "Piccolo cafe’",
      "ข้าว คาเฟ่ (Rice Kafe’)", "Monte Home Cafe", "Share Coffee ยะลา", "กันเอง"
    ]
  },
  {
    id: "date",
    label: "หวานๆ กับแฟน",
    note: "มุมสวย แสงดี ถ่ายรูปคู่และแชร์ของหวานด้วยกัน",
    cafes: [
      "Soulbrew Cafe & Bistro", "Cafe de Yanni", "Rest Mood Cafe", "Theory café",
      "CLOVE cafe", "Make Cafe’", "The Wood Yala", "I Like Cheese Yala",
      "Monte Home Cafe", "Balloon", "Sana Matcha", "Maki Cafe", "Marzano"
    ]
  },
  {
    id: "work",
    label: "นั่งทำงาน / อ่านหนังสือ",
    note: "มีปลั๊ก Wi-Fi และบรรยากาศเงียบ เหมาะนั่งยาวๆ",
    cafes: [
      "Craftfee Bar", "GAM", "Vagabond Coffee Shop สาย 15",
      "SAFE ZONE COFFEE", "Share Coffee ยะลา", "Crema Cloud", "Theory café"
    ]
  },
  {
    id: "photo",
    label: "สายถ่ายรูป",
    note: "มุมฮิต แสงสวย ทุกมุมคือฟีด Instagram",
    cafes: [
      "Crema Cloud", "Cafe de Yanni", "Rest Mood Cafe", "Theory café", "CLOVE cafe",
      "SAFE ZONE COFFEE", "The Wood Yala", "I Like Cheese Yala", "Make Cafe’",
      "Balloon", "Sana Matcha", "Marzano"
    ]
  },
  {
    id: "dessert",
    label: "ของหวาน / เบเกอรี่",
    note: "เค้ก มัทฉะ บิงซู ของกินเพลินๆ",
    cafes: [
      "K COFF", "Crema Cloud", "Cafe de Yanni", "Rest Mood Cafe", "GAM",
      "Nous.homecafe", "Que Sera Sera", "The Wood Yala", "I Like Cheese Yala",
      "Monte Home Cafe", "Cha Ceylon", "ร้านใส่นม สาขายะลา", "Sana Matcha"
    ]
  },
  {
    id: "friends",
    label: "มากับเพื่อน / ครอบครัว",
    note: "ร้านกว้าง เมนูอาหารฮาลาลครบ นั่งคุยได้สนุก",
    cafes: [
      "Craftfee Bar", "Noklok Cafe (นอกโลกคาเฟ่)", "ประชาชง", "ร้านสนทนา",
      "Oxycafe", "สุวรรณรส", "Maki Cafe", "Nhai Cafe", "ร้านใส่นม สาขายะลา",
      "Marzano"
    ]
  }
];

const initialCafes = cafeNames.map((name) => {
  const info = cafeDetails[name] || {};
  return {
    name: name,
    image: imageLinks[name] || "",
    ig: igLinks[name] || "",
    zone: info.zone || "ยะลา",
    detail: info.detail || "",
    tags: info.tags || [],
    hours: info.hours || estimatedHours[name] || "",
    phone: info.phone || "",
    map: info.map || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(name + " ยะลา")
  };
});

const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const cafeList = document.getElementById("cafeList");
const resultTitle = document.getElementById("resultTitle");
const resultCount = document.getElementById("resultCount");
const emptyMessage = document.getElementById("emptyMessage");
const moodFilters = document.getElementById("moodFilters");
const moodNote = document.getElementById("moodNote");
const addCafeButton = document.getElementById("addCafeButton");
const cafeFormPanel = document.getElementById("cafeFormPanel");
const formTitle = document.getElementById("formTitle");
const saveCafeButton = document.getElementById("saveCafeButton");
const cancelCafeButton = document.getElementById("cancelCafeButton");
const fields = {
  name: document.getElementById("fieldName"),
  zone: document.getElementById("fieldZone"),
  detail: document.getElementById("fieldDetail"),
  tags: document.getElementById("fieldTags"),
  hours: document.getElementById("fieldHours"),
  phone: document.getElementById("fieldPhone"),
  map: document.getElementById("fieldMap"),
  ig: document.getElementById("fieldIg"),
  image: document.getElementById("fieldImage")
};

let cafes = [];
let activeMood = null;
let showFavoritesOnly = false;
let editingId = null;
const favorites = new Set();
const openReviewPanels = new Set();
let reviewsByCafe = {};

const coverUploadInput = document.createElement("input");
coverUploadInput.type = "file";
coverUploadInput.accept = "image/*";
coverUploadInput.hidden = true;
document.body.append(coverUploadInput);

let uploadCafeId = null;

function resizeImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const image = new Image();
      image.onload = () => {
        const scale = Math.min(1, 640 / image.width);
        const width = Math.max(1, Math.round(image.width * scale));
        const height = Math.max(1, Math.round(image.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        canvas.getContext("2d").drawImage(image, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.75));
      };
      image.onerror = reject;
      image.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

coverUploadInput.addEventListener("change", async () => {
  const cafeId = uploadCafeId;
  uploadCafeId = null;
  const file = coverUploadInput.files[0];
  coverUploadInput.value = "";
  if (!file || cafeId === null) {
    return;
  }

  try {
    const dataUrl = await resizeImage(file);
    const response = await fetch("/api/cafes/" + encodeURIComponent(cafeId), {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ image: dataUrl })
    });
    if (!response.ok) {
      alert("อัปโหลดรูปไม่สำเร็จครับ");
      return;
    }
    const updated = await response.json();
    const cafe = cafes.find((item) => item.id === cafeId);
    if (cafe) {
      cafe.image = updated.image || "";
    }
    updateView();
  } catch {
    alert("อ่านไฟล์รูปไม่ได้ครับ ลองเลือกรูปอื่น");
  }
});

const coverTagPriority = [
  ["มัทฉะ", "🍵"],
  ["ชา", "🧋"],
  ["บิงซู", "🍧"],
  ["เบเกอรี่", "🧁"],
  ["เค้ก", "🍰"],
  ["ของหวาน", "🍮"],
  ["อาหาร", "🍝"],
  ["ฮาลาล", "🍛"],
  ["วิว", "🏞️"],
  ["ธรรมชาติ", "🌿"],
  ["สวน", "🌳"],
  ["ถ่ายรูป", "📸"],
  ["ทำงาน", "💻"],
  ["อ่านหนังสือ", "📚"],
  ["ตลาด", "🛍️"],
  ["คั่วเอง", "🫘"],
  ["เครื่องดื่ม", "🥤"],
  ["วัยรุ่น", "🥤"],
  ["ของกินพื้นเมือง", "🍚"]
];

function coverEmoji(cafe) {
  for (const [tag, emoji] of coverTagPriority) {
    if (cafe.tags.includes(tag)) {
      return emoji;
    }
  }
  return "☕";
}

function renderCafes(list) {
  cafeList.innerHTML = "";
  emptyMessage.hidden = list.length > 0;
  resultCount.textContent = `พบ ${list.length} ร้าน`;

  for (const [index, cafe] of list.entries()) {
    const card = document.createElement("article");
    card.className = "card";

    const heart = document.createElement("button");
    heart.type = "button";
    heart.className = "fav-button" + (favorites.has(cafe.name) ? " saved" : "");
    heart.textContent = favorites.has(cafe.name) ? "♥" : "♡";
    heart.setAttribute("aria-label", favorites.has(cafe.name) ? "ลบจากคาเฟ่โปรด" : "เพิ่มในคาเฟ่โปรด");
    heart.addEventListener("click", () => {
      if (favorites.has(cafe.name)) {
        favorites.delete(cafe.name);
      } else {
        favorites.add(cafe.name);
      }
      updateView();
    });

    const cover = document.createElement("div");
    cover.className = "cover cover-" + (index % 6);
    if (cafe.image !== "") {
      const picture = document.createElement("img");
      picture.className = "cover-img";
      picture.src = cafe.image;
      picture.alt = cafe.name;
      picture.addEventListener("error", () => {
        picture.remove();
        cover.classList.add("cover-empty");
        const emoji = document.createElement("span");
        emoji.className = "cover-emoji";
        emoji.textContent = coverEmoji(cafe);
        cover.prepend(emoji);
      });
      cover.append(picture);
    } else {
      cover.classList.add("cover-empty");
      const emoji = document.createElement("span");
      emoji.className = "cover-emoji";
      emoji.textContent = coverEmoji(cafe);
      cover.append(emoji);
    }

    const coverButton = document.createElement("button");
    coverButton.type = "button";
    coverButton.className = "cover-upload";
    coverButton.textContent = cafe.image !== "" ? "📷 เปลี่ยนรูป" : "📷 เพิ่มรูปปก";
    coverButton.addEventListener("click", () => {
      uploadCafeId = cafe.id;
      coverUploadInput.click();
    });
    cover.append(coverButton);

    const zone = document.createElement("span");
    zone.className = "zone";
    zone.textContent = cafe.zone;

    const name = document.createElement("h3");
    name.textContent = cafe.name;

    card.append(cover, zone, name, heart);

    const badge = document.createElement("div");
    badge.className = "badge";
    badge.textContent = "เหมาะกับสาย " + (cafe.tags[0] || "คาเฟ่");
    card.append(badge);

    if (cafe.detail !== "") {
      const detail = document.createElement("p");
      detail.textContent = cafe.detail;
      card.append(detail);
    }

    const hours = document.createElement("p");
    hours.className = "info hours" + (cafe.hours === "" ? " unknown" : "");
    hours.textContent = cafe.hours !== ""
      ? `เวลาเปิดปิด: ${cafe.hours}`
      : "เวลาเปิดปิด: ยังไม่มีข้อมูล";
    card.append(hours);

    if (cafe.phone !== "") {
      const phone = document.createElement("p");
      phone.className = "info";
      phone.textContent = `โทร: ${cafe.phone}`;
      card.append(phone);
    }

    const cafeReviews = reviewsByCafe[cafe.id] || [];

    if (cafeReviews.length > 0) {
      const ratingLine = document.createElement("p");
      ratingLine.className = "info rating";
      ratingLine.textContent = `คะแนนเฉลี่ย ${averageRating(cafeReviews)}/5 ★ จาก ${cafeReviews.length} รีวิว`;
      card.append(ratingLine);
    }

    const actions = document.createElement("div");
    actions.className = "card-actions";

    const mapLink = document.createElement("a");
    mapLink.className = "map-link";
    mapLink.href = cafe.map;
    mapLink.target = "_blank";
    mapLink.rel = "noopener noreferrer";
    mapLink.textContent = "ดูแผนที่ ↗";

    const igLink = document.createElement("a");
    igLink.className = "ig-link";
    igLink.target = "_blank";
    igLink.rel = "noopener noreferrer";
    if (cafe.ig !== "") {
      igLink.href = cafe.ig;
      igLink.textContent = "Instagram ↗";
    } else {
      igLink.href = "https://www.google.com/search?q=" + encodeURIComponent(cafe.name + " instagram ยะลา");
      igLink.textContent = "หา IG ↗";
    }

    const tiktokLink = document.createElement("a");
    tiktokLink.className = "review-link";
    tiktokLink.href = "https://www.tiktok.com/search?q=" + encodeURIComponent(cafe.name + " ยะลา รีวิว");
    tiktokLink.target = "_blank";
    tiktokLink.rel = "noopener noreferrer";
    tiktokLink.textContent = "รีวิว TikTok ↗";

    const googleLink = document.createElement("a");
    googleLink.className = "review-link";
    googleLink.href = "https://www.google.com/search?q=" + encodeURIComponent(cafe.name + " ยะลา รีวิว");
    googleLink.target = "_blank";
    googleLink.rel = "noopener noreferrer";
    googleLink.textContent = "รีวิว Google ↗";

    const reviewButton = document.createElement("button");
    reviewButton.type = "button";
    reviewButton.className = "manage-button review-toggle";
    reviewButton.textContent = openReviewPanels.has(cafe.id)
      ? "ซ่อนรีวิว"
      : (cafeReviews.length > 0 ? `รีวิว (${cafeReviews.length})` : "รีวิว");
    reviewButton.addEventListener("click", () => {
      if (openReviewPanels.has(cafe.id)) {
        openReviewPanels.delete(cafe.id);
      } else {
        openReviewPanels.add(cafe.id);
      }
      updateView();
    });

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "manage-button";
    editButton.textContent = "แก้ไข";
    editButton.addEventListener("click", () => openCafeForm(cafe));

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "manage-button delete";
    deleteButton.textContent = "ลบ";
    deleteButton.addEventListener("click", () => deleteCafe(cafe));

    actions.append(mapLink, igLink, tiktokLink, googleLink, reviewButton, editButton, deleteButton);
    card.append(actions);
    card.append(buildReviewPanel(cafe, cafeReviews));

    if (cafe.tags.length > 0) {
      const tags = document.createElement("div");
      tags.className = "tags";
      tags.textContent = cafe.tags.join(" · ");
      card.append(tags);
    }

    cafeList.append(card);
  }
}

function buildReviewPanel(cafe, cafeReviews) {
  const panel = document.createElement("div");
  panel.className = "review-panel";
  panel.hidden = !openReviewPanels.has(cafe.id);

  const heading = document.createElement("h4");
  heading.textContent = "รีวิวจากคนที่ไปแล้ว";
  panel.append(heading);

  if (cafeReviews.length === 0) {
    const empty = document.createElement("p");
    empty.className = "review-empty";
    empty.textContent = "ยังไม่มีรีวิว เป็นคนแรกที่รีวิวร้านนี้สิครับ";
    panel.append(empty);
  }

  for (const review of cafeReviews) {
    const item = document.createElement("div");
    item.className = "review-item";

    const head = document.createElement("div");
    head.className = "review-head";
    const who = document.createElement("span");
    who.textContent = review.name;
    const stars = document.createElement("span");
    stars.className = "review-stars";
    stars.textContent = starText(review.rating);
    head.append(who, stars);

    const comment = document.createElement("p");
    comment.className = "review-comment";
    comment.textContent = review.comment;
    item.append(head, comment);

    const dateText = formatDate(review.created_at);
    if (dateText !== "") {
      const date = document.createElement("p");
      date.className = "review-date";
      date.textContent = dateText;
      item.append(date);
    }

    panel.append(item);
  }

  const form = document.createElement("div");
  form.className = "review-form";

  const nameInput = document.createElement("input");
  nameInput.type = "text";
  nameInput.placeholder = "ชื่อของคุณ (ไม่ใส่ก็ได้)";

  const starsRow = document.createElement("div");
  starsRow.className = "stars-input";
  const starsLabel = document.createElement("span");
  starsLabel.className = "review-label";
  starsLabel.textContent = "ให้คะแนน";
  starsRow.append(starsLabel);

  let selectedRating = 5;
  const starButtons = [];
  for (let star = 1; star <= 5; star++) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "star-button";
    button.textContent = "★";
    button.setAttribute("aria-label", star + " ดาว");
    button.addEventListener("click", () => {
      selectedRating = star;
      for (const [index, other] of starButtons.entries()) {
        other.classList.toggle("active", index < selectedRating);
      }
    });
    starButtons.push(button);
    starsRow.append(button);
  }
  for (const [index, button] of starButtons.entries()) {
    button.classList.toggle("active", index < selectedRating);
  }

  const commentInput = document.createElement("textarea");
  commentInput.rows = 2;
  commentInput.placeholder = "รีวิวบรรยากาศ เมนู มุมถ่ายรูป...";

  const submitButton = document.createElement("button");
  submitButton.type = "button";
  submitButton.className = "review-submit";
  submitButton.textContent = "โพสต์รีวิว";
  submitButton.addEventListener("click", async () => {
    const comment = commentInput.value.trim();
    if (comment === "") {
      alert("พิมพ์รีวิวก่อนครับ");
      return;
    }

    const response = await fetch("/api/cafes/" + encodeURIComponent(cafe.id) + "/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: nameInput.value.trim(), rating: selectedRating, comment: comment })
    });

    if (!response.ok) {
      alert("ส่งรีวิวไม่สำเร็จครับ");
      return;
    }

    const review = normalizeReview(await response.json());
    if (!reviewsByCafe[cafe.id]) {
      reviewsByCafe[cafe.id] = [];
    }
    reviewsByCafe[cafe.id].unshift(review);
    updateView();
  });

  form.append(nameInput, starsRow, commentInput, submitButton);
  panel.append(form);

  return panel;
}

function getVisibleCafes() {
  let list = cafes;

  if (showFavoritesOnly) {
    list = list.filter((cafe) => favorites.has(cafe.name));
  }

  if (activeMood !== null) {
    const mood = moodCategories.find((item) => item.id === activeMood);
    const names = new Set(mood.cafes);
    list = list.filter((cafe) => names.has(cafe.name));
  }

  const keyword = searchInput.value.trim().toLowerCase();
  if (keyword !== "") {
    list = list.filter((cafe) => {
      const searchable = [cafe.name, cafe.zone, cafe.detail, cafe.hours, cafe.phone, ...cafe.tags]
        .join(" ")
        .toLowerCase();
      return searchable.includes(keyword);
    });
  }

  return list;
}

function renderMoodFilters() {
  moodFilters.innerHTML = "";

  const allButton = document.createElement("button");
  allButton.type = "button";
  allButton.className = "mood-chip" + (activeMood === null ? " active" : "");
  allButton.textContent = "ทั้งหมด";
  allButton.addEventListener("click", () => {
    activeMood = null;
    showFavoritesOnly = false;
    searchInput.value = "";
    updateView();
  });
  moodFilters.append(allButton);

  const favButton = document.createElement("button");
  favButton.type = "button";
  favButton.className = "mood-chip" + (showFavoritesOnly ? " active" : "");
  favButton.textContent = "คาเฟ่โปรด";
  favButton.addEventListener("click", () => {
    showFavoritesOnly = !showFavoritesOnly;
    activeMood = null;
    searchInput.value = "";
    updateView();
  });
  moodFilters.append(favButton);

  for (const mood of moodCategories) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "mood-chip" + (activeMood === mood.id ? " active" : "");
    button.textContent = mood.label;
    button.addEventListener("click", () => {
      activeMood = activeMood === mood.id ? null : mood.id;
      showFavoritesOnly = false;
      searchInput.value = "";
      updateView();
    });
    moodFilters.append(button);
  }
}

function updateHeroStats() {
  const statCafes = document.getElementById("statCafes");
  if (statCafes) {
    statCafes.textContent = cafes.length;
  }
  const statReviews = document.getElementById("statReviews");
  if (statReviews) {
    let total = 0;
    for (const list of Object.values(reviewsByCafe)) {
      total += list.length;
    }
    statReviews.textContent = total;
  }
}

function updateView() {
  renderMoodFilters();

  if (showFavoritesOnly) {
    resultTitle.textContent = "คาเฟ่โปรดของคุณ";
    moodNote.textContent = "รายการที่กดหัวใจไว้ จะหายเมื่อรีเฟรชหน้าเว็บ";
    moodNote.hidden = false;
  } else if (activeMood !== null) {
    const mood = moodCategories.find((item) => item.id === activeMood);
    resultTitle.textContent = mood.label;
    moodNote.textContent = mood.note;
    moodNote.hidden = false;
  } else {
    if (searchInput.value.trim() !== "") {
      resultTitle.textContent = `ผลการค้นหา “${searchInput.value.trim()}”`;
    } else {
      resultTitle.textContent = "คาเฟ่ทั้งหมดในยะลา";
    }
    moodNote.hidden = true;
  }

  renderCafes(getVisibleCafes());
  updateHeroStats();
}

function normalizeCafe(cafe) {
  return {
    id: cafe.id,
    name: cafe.name || "",
    zone: cafe.zone || "ยะลา",
    detail: cafe.detail || "",
    tags: Array.isArray(cafe.tags) ? cafe.tags : [],
    hours: cafe.hours || "",
    phone: cafe.phone || "",
    map: cafe.map || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent((cafe.name || "") + " ยะลา"),
    ig: cafe.ig || "",
    image: cafe.image || ""
  };
}

function starText(rating) {
  return "★".repeat(rating) + "☆".repeat(5 - rating);
}

function averageRating(list) {
  const total = list.reduce((sum, review) => sum + review.rating, 0);
  return Math.round((total / list.length) * 10) / 10;
}

function formatDate(value) {
  if (!value) {
    return "";
  }
  const date = new Date(String(value).replace(" ", "T") + "Z");
  if (Number.isNaN(date.getTime())) {
    return "";
  }
  return date.toLocaleDateString("th-TH", { day: "numeric", month: "short", year: "numeric" });
}

function normalizeReview(review) {
  return {
    id: review.id,
    cafe_id: review.cafe_id,
    name: review.name || "ไม่ระบุชื่อ",
    rating: Number(review.rating) || 5,
    comment: review.comment || "",
    created_at: review.created_at || ""
  };
}

async function loadReviews() {
  const response = await fetch("/api/reviews");
  const list = await response.json();
  reviewsByCafe = {};
  for (const review of list) {
    const item = normalizeReview(review);
    if (!reviewsByCafe[item.cafe_id]) {
      reviewsByCafe[item.cafe_id] = [];
    }
    reviewsByCafe[item.cafe_id].push(item);
  }
}

async function syncMissingImages() {
  await Promise.all(cafes.map(async (cafe) => {
    const image = imageLinks[cafe.name];
    if (cafe.image === "" && image) {
      cafe.image = image;
      await fetch("/api/cafes/" + encodeURIComponent(cafe.id), {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: image })
      });
    }
  }));
}

async function loadCafes() {
  const stateResponse = await fetch("/api/cafes/seeded");
  const state = await stateResponse.json();

  if (!state.seeded) {
    await fetch("/api/cafes/seed", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cafes: initialCafes })
    });
  }

  const response = await fetch("/api/cafes");
  cafes = (await response.json()).map(normalizeCafe);
  await syncMissingImages();
  await loadReviews();
  updateView();
}

function closeCafeForm() {
  cafeFormPanel.hidden = true;
  editingId = null;
}

function openCafeForm(cafe) {
  editingId = cafe ? cafe.id : null;
  formTitle.textContent = cafe ? "แก้ไขร้านคาเฟ่" : "เพิ่มร้านคาเฟ่";
  fields.name.value = cafe ? cafe.name : "";
  fields.zone.value = cafe ? cafe.zone : "";
  fields.detail.value = cafe ? cafe.detail : "";
  fields.tags.value = cafe ? cafe.tags.join(", ") : "";
  fields.hours.value = cafe ? cafe.hours : "";
  fields.phone.value = cafe ? cafe.phone : "";
  fields.map.value = cafe ? cafe.map : "";
  fields.ig.value = cafe ? cafe.ig : "";
  fields.image.value = cafe ? cafe.image : "";
  cafeFormPanel.hidden = false;
  fields.name.focus();
}

async function saveCafe() {
  const name = fields.name.value.trim();
  if (name === "") {
    alert("กรอกชื่อร้านก่อนครับ");
    return;
  }

  const payload = {
    name: name,
    zone: fields.zone.value.trim(),
    detail: fields.detail.value.trim(),
    tags: fields.tags.value.split(",").map((tag) => tag.trim()).filter((tag) => tag !== ""),
    hours: fields.hours.value.trim(),
    phone: fields.phone.value.trim(),
    map: fields.map.value.trim(),
    ig: fields.ig.value.trim(),
    image: fields.image.value.trim()
  };

  const isEditing = editingId !== null;
  const url = isEditing ? "/api/cafes/" + encodeURIComponent(editingId) : "/api/cafes";
  const response = await fetch(url, {
    method: isEditing ? "PUT" : "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    alert("บันทึกไม่สำเร็จครับ");
    return;
  }

  closeCafeForm();
  await loadCafes();
}

async function deleteCafe(cafe) {
  if (!confirm("ลบร้าน " + cafe.name + " ออกจากรายการใช่ไหมครับ?")) {
    return;
  }

  const response = await fetch("/api/cafes/" + encodeURIComponent(cafe.id), { method: "DELETE" });
  if (!response.ok) {
    alert("ลบไม่สำเร็จครับ");
    return;
  }

  favorites.delete(cafe.name);
  await loadCafes();
}

addCafeButton.addEventListener("click", () => openCafeForm(null));
saveCafeButton.addEventListener("click", saveCafe);
cancelCafeButton.addEventListener("click", closeCafeForm);
searchButton.addEventListener("click", updateView);
searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    updateView();
  }
});

loadCafes();
