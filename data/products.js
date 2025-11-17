const products = [
  {
    id: "7",
    name: "Canon EOS R6 Mark III Mirrorless Camera",
    description:
      "32.5MP Full-Frame CMOS Sensor, 7K 60p 12-Bit Internal RAW, Dual Pixel CMOS AF II, High-Speed 4K 120p, Movie Servo AF, 8.5-stop image stabilization.",
    price: 2799.0,
    image: "./images/Canon EOS R6 Mark III Mirrorless Camera/p1.jpg",
    subImages: [
      "./images/Canon EOS R6 Mark III Mirrorless Camera/p1.jpg",
      "./images/Canon EOS R6 Mark III Mirrorless Camera/p2.jpg",
      "./images/Canon EOS R6 Mark III Mirrorless Camera/p3.jpg",
    ],
    specs: {
      Sensor: "32.5MP Full-Frame CMOS",
      Video: "7K 60p 12-Bit RAW",
      AF: "Dual Pixel CMOS AF II",
      Stabilization: "8.5-stop",
    },
    category: "Canon",
    rating: 4.8,
    views: 5530,
  },

   {
    id: "8",
    name: "Sony A6400 Mirrorless Camera with 16-50mm Lens",
    description:
      "24.2MP APS-C sensor, fast autofocus, perfect for photography & vlogging.",
    price: 999.0,
    image: "./images/sony-a6400/p1.jpg",
    subImages: [
      "./images/sony-a6400/p1.jpg",
      "./images/sony-a6400/p2.jpg",
      "./images/sony-a6400/p3.jpg",
    ],
    specs: {
      Sensor: "24.2MP APS-C CMOS",
      Lens: "16-50mm f/3.5-5.6",
      Processor: "BIONZ X",
      Video: "4K 30p",
    },
    category: "Sony",
    rating: 4.9,
    views: 3230,
  },

  {
    id: "9",
    name: "FUJIFILM X100VI Digital Camera (Silver)",
    description:
      "40.2MP APS-C X-Trans CMOS 5 HR Sensor, X-Processor 5, Fujinon 23mm f/2 Lens, 35mm Full-Frame Equivalent.",
    price: 1499.0,
    image: "./images/FUJIFILM X100VI(Silver)/p1.jpg",
    subImages: [
      "./images/FUJIFILM X100VI(Silver)/p1.jpg",
      "./images/FUJIFILM X100VI(Silver)/p2.jpg",
      "./images/FUJIFILM X100VI(Silver)/p3.jpg",
      "./images/FUJIFILM X100VI(Silver)/p4.jpg",
      "./images/FUJIFILM X100VI(Silver)/p5.jpg"
    ],
    specs: {
      Sensor: "40.2MP APS-C X-Trans CMOS 5",
      Lens: "Fujinon 23mm f/2",
      Processor: "X-Processor 5",
      Format: "35mm Equivalent",
    },
    category: "Fujifilm",
    rating: 4.7,
    views: 4230,
  },

  {
     id: "10",
  name: "Panasonic Lumix LX100 Compact Camera",
  description:
    "Large Four Thirds sensor compact camera, 17MP effective resolution, fast Leica DC Vario-Summilux lens (24-75mm equivalent f/1.7-2.8), 4K UHD video. Ideal for street, travel, and casual photography.",
  price: 799.0,
  image: "./images/Panasonic Lumix LX100/p1.jpg",
  subImages: [
    "./images/Panasonic Lumix LX100/p1.jpg",
    "./images/Panasonic Lumix LX100/p2.jpg",
    "./images/Panasonic Lumix LX100/p3.jpg",
    "./images/Panasonic Lumix LX100/p3.jpg",
    "./images/Panasonic Lumix LX100/p3.jpg"
  ],
  specs: {
    Sensor: "17MP Four Thirds MOS",
    Lens: "Leica DC Vario-Summilux 24-75mm f/1.7-2.8",
    Processor: "Venus Engine",
    Video: "4K UHD 30p"
  },
  category: "Lumix",
  rating: 4.8,
  views: 4800
  },


  {
    id: "11",
    name: "FUJIFILM X100VI Digital Camera (Black)",
    description:
      "40.2MP APS-C X-Trans CMOS 5 HR Sensor, X-Processor 5, Fujinon 23mm f/2 Lens, 35mm Full-Frame Equivalent.",
    price: 3499.0,
    image: "./images/FUJIFILM X100VI(black)/p1.jpg",
    subImages: [
      "./images/FUJIFILM X100VI(black)/p1.jpg",
      "./images/FUJIFILM X100VI(black)/p2.jpg",
      "./images/FUJIFILM X100VI(black)/p3.jpg",
      "./images/FUJIFILM X100VI(black)/p4.jpg",
      "./images/FUJIFILM X100VI(black)/p5.jpg",
    ],
    specs: {
      Sensor: "40.2MP APS-C X-Trans CMOS 5",
      Lens: "Fujinon 23mm f/2",
      Processor: "X-Processor 5",
      Format: "35mm Equivalent",
    },
    category: "Fujifilm",
    rating: 3.4,
    views: 1980,
  },

   {
    id: "12",
    name: "Sony Alpha a7 IV Full-Frame Mirrorless Camera",
    description:
      "33MP Full-Frame Exmor R CMOS Sensor, BIONZ XR Processor, 4K 60p video. Ideal for professional photography and video creation.",
    price: 2499.0,
    image: "./images/Sony a7 IV/p1.jpg",
    subImages: [
      "./images/Sony a7 IV/p1.jpg",
      "./images/Sony a7 IV/p2.jpg",
      "./images/Sony a7 IV/p3.jpg"
    ],
    specs: {
      Sensor: "33MP Full-Frame Exmor R CMOS",
      Lens: "Body Only",
      Processor: "BIONZ XR",
      Video: "4K UHD 60p"
    },
    category: "Sony",
    rating: 3.7,
    views: 1120
  },
  
  {
    id: "13",
    name: "Canon EOS R50 V Mirrorless Camera with 14-30mm f/4-6.3 Lens",
    description:
      "24.2MP APS-C CMOS Sensor, DIGIC X Image Processor, Perfect for creators & vloggers.",
    price: 849.0,
    image:
      "./images/Canon EOS R50 V Mirrorless Camera with 14-30mm f4-6.3 Lens/p1.jpg",
    subImages: [
      "./images/Canon EOS R50 V Mirrorless Camera with 14-30mm f4-6.3 Lens/p1.jpg",
      "./images/Canon EOS R50 V Mirrorless Camera with 14-30mm f4-6.3 Lens/p2.jpg",
      "./images/Canon EOS R50 V Mirrorless Camera with 14-30mm f4-6.3 Lens/p3.jpg",
      "./images/Canon EOS R50 V Mirrorless Camera with 14-30mm f4-6.3 Lens/p4.jpg",
      "./images/Canon EOS R50 V Mirrorless Camera with 14-30mm f4-6.3 Lens/p5.jpg",
    ],
    specs: {
      Sensor: "24.2MP APS-C CMOS",
      Lens: "RF-S 14-30mm f/4.5-6.3 IS STM PZ",
      Processor: "DIGIC X",
      Video: "UHD 4K60p",
    },
    category: "Canon",
    rating: 4,
    views: 2190,
  },

    {
    id: "14",
  name: "Nikon Coolpix P1000 Super Zoom Camera",
  description:
    "16MP 1/2.3-inch sensor, 125x optical zoom (24-3000mm equivalent), 4K UHD video. Perfect for wildlife, travel, and long-distance photography.",
  price: 999.0,
  image: "./images/Nikon Coolpix P1000/p1.jpg",
  subImages: [
    "./images/Nikon Coolpix P1000/p1.jpg",
    "./images/Nikon Coolpix P1000/p2.jpg",
    "./images/Nikon Coolpix P1000/p3.jpg",
    "./images/Nikon Coolpix P1000/p4.jpg",
    "./images/Nikon Coolpix P1000/p5.jpg",
  ],
  specs: {
    Sensor: "16MP 1/2.3-inch CMOS",
    Lens: "125x Optical Zoom (24-3000mm equivalent)",
    Processor: "EXPEED",
    Video: "4K UHD 30p"
  },
  category: "Nikon",
  rating: 2.6,
  views: 2100
  },

  {
    id: "15",
    name: "Nikon Z30 Mirrorless Camera with 16-50mm Lens",
    description:
      "20.9MP APS-C Z-mount camera optimized for content creators.",
    price: 850.0,
    image: "./images/nikon-z30/p1.jpg",
    subImages: [
      "./images/nikon-z30/p1.jpg",
      "./images/nikon-z30/p2.jpg",
      "./images/nikon-z30/p3.jpg",
    ],
    specs: {
      Sensor: "20.9MP APS-C CMOS",
      Lens: "16-50mm f/3.5-6.3",
      Processor: "EXPEED 6",
      Video: "4K 30p",
    },
    category: "Nikon",
    rating: 2.9,
    views: 1130,
  },

  {
    id: "16",
    name: "Panasonic Lumix G7 with 14-42mm Lens",
    description:
      "16MP Micro Four Thirds camera with 4K video and compact design.",
    price: 599.0,
    image: "./images/lumix-g7/p1.jpg",
    subImages: [
      "./images/lumix-g7/p1.jpg",
      "./images/lumix-g7/p2.jpg",
      "./images/lumix-g7/p3.jpg",
    ],
    specs: {
      Sensor: "16MP Micro Four Thirds",
      Lens: "14-42mm f/3.5-5.6",
      Processor: "Venus Engine 9",
      Video: "4K 30p",
    },
    category: "Lumix",
    rating: 3.5,
    views: 1230,
  },

  {
    id: "17",
    name: "Canon EOS R10 Mirrorless Camera with 18-45mm Lens",
    description:
      "24.2MP APS-C mirrorless camera with fast autofocus and excellent burst shooting.",
    price: 1099.0,
    image: "./images/canon-r10/p1.jpg",
    subImages: [
      "./images/canon-r10/p1.jpg",
      "./images/canon-r10/p2.jpg",
      "./images/canon-r10/p3.jpg",
      "./images/canon-r10/p3.jpg",
      "./images/canon-r10/p3.jpg",
    ],
    specs: {
      Sensor: "24.2MP APS-C CMOS",
      Lens: "RF-S 18-45mm f/4.5-6.3",
      Processor: "DIGIC X",
      Video: "4K 60p",
    },
    category: "Canon",
    rating: 2.3,
    views: 979,
  },

  {
    id: "18",
    name: "Sony A7 III Full-Frame Mirrorless Camera",
    description:
      "24.2MP full-frame sensor, legendary low-light performance and 4K video.",
    price: 1999.0,
    image: "./images/sony-a7iii/p1.jpg",
    subImages: [
      "./images/sony-a7iii/p1.jpg",
      "./images/sony-a7iii/p2.jpg",
      "./images/sony-a7iii/p3.jpg",
    ],
    specs: {
      Sensor: "24.2MP Full-Frame",
      Lens: "Body Only",
      Processor: "BIONZ X",
      Video: "4K HDR",
    },
    category: "Sony",
    rating: 2.8,
    views: 830,
  },

  {
    id: "19",
    name: "Nikon Z6 II Full-Frame Mirrorless Camera",
    description:
      "24.5MP full-frame camera with dual processors and excellent video quality.",
    price: 2499.0,
    image: "./images/nikon-z6ii/p1.jpg",
    subImages: [
      "./images/nikon-z6ii/p1.jpg",
      "./images/nikon-z6ii/p2.jpg",
      "./images/nikon-z6ii/p3.jpg",
    ],
    specs: {
      Sensor: "24.5MP Full-Frame BSI CMOS",
      Lens: "Body Only",
      Processor: "Dual EXPEED 6",
      Video: "4K UHD 60p",
    },
    category: "Nikon",
    rating: 3.4,
    views: 1200,
  },

  {
    id: "20",
    name: "Fujifilm X-T30 II Mirrorless Camera with 15-45mm Lens",
    description:
      "26.1MP APS-C X-Trans sensor and retro design for premium creators.",
    price: 899.0,
    image: "./images/fujifilm-xt30ii/p1.jpg",
    subImages: [
      "./images/fujifilm-xt30ii/p1.jpg",
      "./images/fujifilm-xt30ii/p2.jpg",
      "./images/fujifilm-xt30ii/p3.jpg",
    ],
    specs: {
      Sensor: "26.1MP APS-C X-Trans CMOS 4",
      Lens: "XC 15-45mm f/3.5-5.6",
      Processor: "X-Processor 4",
      Video: "4K 30p",
    },
    category:"Fujifilm",
    rating: 3.2,
    views: 1001,
  },

  {
    id: "21",
    name: "GoPro HERO12 Black Action Camera",
    description:
      "Rugged waterproof action camera with 5.3K video and HyperSmooth 6.0.",
    price: 499.0,
    image: "./images/gopro-hero12/p1.jpg",
    subImages: [
      "./images/gopro-hero12/p1.jpg",
      "./images/gopro-hero12/p2.jpg",
      "./images/gopro-hero12/p3.jpg",
    ],
    specs: {
      Sensor: "1/1.9\" CMOS",
      Lens: "Fixed Ultra-Wide",
      Processor: "GP2",
      Video: "5.3K 60p",
    },
    category:"GoPro",
    rating: 3.4,
    views: 1330,
  },

  {
    id: "22",
    name: "Fujifilm X-M5 Mirrorless Camera with XC 15-45mm Lens",
    description:
      "26.1MP APS-C X-Trans CMOS 5 HR sensor with X-Processor 5 and 4K video.",
    price: 999.0,
    image: "./images/fujifilm-xm5/p1.jpg",
    subImages: [
      "./images/fujifilm-xm5/p1.jpg",
      "./images/fujifilm-xm5/p2.jpg",
      "./images/fujifilm-xm5/p3.jpg",
    ],
    specs: {
      Sensor: "26.1MP APS-C X-Trans CMOS 5",
      Lens: "XC 15-45mm f/3.5-5.6",
      Processor: "X-Processor 5",
      Video: "4K 30p",
    },
    category:"Fujifilm",
    rating: 3.6,
    views: 2002,
  },
  
   {
     id: "23",
  name: "Canon PowerShot SX540 HS Super Zoom Camera",
  description:
    "20.3MP 1/2.3-inch CMOS sensor, 50x optical zoom (24-1200mm equivalent), Full HD 1080p video. Compact and ideal for travel and wildlife photography.",
  price: 399.0,
  image: "./images/Canon SX540 HS/p1.jpg",
  subImages: [
    "./images/Canon SX540 HS/p1.jpg",
    "./images/Canon SX540 HS/p2.jpg",
    "./images/Canon SX540 HS/p3.jpg",
    "./images/Canon SX540 HS/p4.jpg",
  ],
  specs: {
    Sensor: "20.3MP 1/2.3-inch CMOS",
    Lens: "50x Optical Zoom (24-1200mm equivalent)",
    Processor: "DIGIC 6",
    Video: "Full HD 1080p"
  },
  category: "Canon",
  rating: 3.9,
  views: 2345
  },
];