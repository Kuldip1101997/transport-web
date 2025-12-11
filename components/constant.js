const constant = (type) => {
  const mainImages = {
    ///home page
    sliderImg: ["/slide1.jpg", "/slide4.JPG", "/img2.jpg"],
    videos: "/fest_video.mp4",
    img1: "/img1.jpg",
    img2: "/img2.jpg",

    //header
    logo: "/Albania-Shield-Logo2..png",

    ///footer
    association: ["/a1.png", "/a2.png", "/a3.jpeg", "/cuisine.jpg"],

    ///programme
    imges: ["/slide1.jpg", "/slide4.JPG", "/img1.jpg"],
  };

  const en = {
    ///home page
    festDate: "NEXT EVENT : 27TH JUNE 2023",
    festLocation: "Festa Shqiptar, Kervan, London",
    mainTitle: "THE BIGGEST ALBANIAN MUSIC CONCERT IN UK",
    lineupTitle: "2023 DATES AND LINE-UP",
    otherDetail: {
      title: "Festa Shqiptar",
      sub: "Our Events, Your memories,",
      sub2: "We Make It Happen",
      desc: [
        "Welcome to Festa Shqiptar, the ultimate destination for Albanian music, food and culture lovers in the UK. We are the leading Albania entertainment company in the UK.",
        "Our events boasts of guest list of top Albanian musicians performing live on stage with state-of-the-art sound and lighting systems that guarantee a thrilling audio and visual experience in our venues. Our hospitality service  includes quality Albanian food and wine served in an atmosphere rich in Albanian culture and selection of top Albania DJs to keep the party going all night long.",
        "Whether you are Albanian or simply love Albanian music, Festa Shqiptar have the perfect events for you. Join us at our next event and discover why we are the go-to entertainment company for Albanian music and entertainment in the UK",
      ],
    },

    form: {
      title: "JOIN OUR MAILING LIST",
      subTitle:
        "Sign-up for priority access to ticket releases and be the first to hear line-up and festival announcements.",
      per: "Marketing Permissions",
      per1: "You can unsubscribe at any time by clicking the link in the footer of our emails. For information about our privacy practices, please visit our website.",
      per2: "We use Mailchimp as our marketing platform. By clicking below to subscribe, you acknowledge that your information will be transferred to Mailchimp for processing. Learn more about Mailchimp's privacy practices here.",
      condition:
        "I agree to receive marketing material and event information for Shqipta and associated events.",
      btnTitle: "Subscribe",
      placeEmail: "EMAIL ADDRESS",
      placePhone: "PHONE NUMBER",
    },

    afterMovieTitle: "FESTA SHQIPTAR 2023 OFFICIAL AFTERMOVIE",

    // header

    menus: {
      home: "Home",
      lineup: "Line Up",
      programme: "Programme",
    },
    ticketBtn: "Ticket",

    ///footer
    associationtitle: "IN ASSOCIATION WITH",
    gototop: "Go to top",
    footermenu: {
      About: "About",
      Privacy: " Privacy Policy",
      Licensing: "Licensing",
      Contact: "Contact",
    },

    ///programme
    program: {
      title: "PROGRAMME",
      desc: "The 2023 edition of FESTA SHQIPTAR London will bring together the best artists and DJs from Albania. Expect world-class production and iconic live performances and DJ sets for this unforgettable event scheduled for this year.",
    },
    mainFest: {
      title: "MAIN FESTIVAL SITE",
      desc: "The main site location for Festa Shqiptar stunning Keravan banquet hall in the heart of Edmonton, London. This stunning location is made of a main stage and large dancing area and sitting area. Ticket holders will have access to exclusive areas.",
    },

    //lineup events
    lineupEvent: [
      {
        date: "June 15th 2023",
        title: "Flori Mumajesi & Dhurata Dora + House DJs",
      },
      {
        date: "July 15th 2023",
        title: "Era Istrefi & Dhurata Dora + House DJs",
      },
      {
        date: "Oct  15th 2023",
        title: "Elvana Gjata & Alban Skënderaj + House DJs",
      },
      {
        date: "Dec 30th 2023",
        title: "Era Istrefi & Dhurata Dora + House DJs",
      },
    ],

    contact: {
      title: "Contact Us",
      contact: {
        call: "Tel: +447572980991 | Tel: +447732206209",
        email: "Email: info@FESTA SHQIPTAR.co.uk",
      },
      location: {
        office:
          "Office: 5 Left Side, Station parade, Southgate, London. N145BJ",
        office2:
          "Event venue: Please refer to programme page or call +447572980991 | Tel: +447732206209",
      },
      ticket: {
        inquiry: "Ticket sale/enquiry: +447572980991 | Tel: +447732206209",
      },
    },
  };

  const ar = {
    ///home page
    festDate: "NEXT EVENT : 27 QERSHOR 2023",
    festLocation: "FESTA SHQIPTAR, KERVAN, LONDËR",
    mainTitle: "KONCERTI MË I MADH MUZIKOR SHQIPTAR NË MB",
    lineupTitle: "DATA DHE RRESHTIM 2023",
    otherDetail: {
      title: "Festa Shqiptar",
      sub: "Ngjarjet tona, kujtimet tuaja,",
      sub2: "Ne e bëjmë atë të ndodhë",
      desc: [
        "Mirë se vini në Festa Shqiptar, destinacioni i fundit për dashamirët e muzikës, ushqimit dhe kulturës shqiptare në MB. Ne jemi kompania lider shqiptare e argëtimit në MB.",
        "Ngjarjet tona krenohen me listën e të ftuarve të muzikantëve më të mirë shqiptarë që performojnë drejtpërdrejt në skenë me sisteme tingulli dhe ndriçimi më të fundit që garantojnë një përvojë emocionuese audio dhe vizuale në ambientet tona. Shërbimi ynë i mikpritjes përfshin ushqim dhe verë cilësore shqiptare të servirur në një atmosferë të pasur me kulturën shqiptare dhe përzgjedhje të DJ-ve më të mirë shqiptarë për të mbajtur festën gjatë gjithë natës.",
        "Pavarësisht nëse jeni shqiptar apo thjesht e doni muzikën shqiptare, Festa Shqiptar ka eventet perfekte për ju. Bashkohuni me ne në eventin tonë të radhës dhe zbuloni pse ne jemi kompania e preferuar argëtuese për muzikën dhe argëtimin shqiptar në MB",
      ],
    },

    form: {
      title: "BASHKONI NË LISTËN TONË TË POSTEVE",
      subTitle:
        "Regjistrohu për qasje prioritare në publikimet e biletave dhe ji i pari që do të dëgjosh njoftimet për formacionet dhe festivalet.",
      per: "Lejet e marketingut",
      per1: "Ju mund të çregjistroheni në çdo kohë duke klikuar lidhjen në fundin e emaileve tona. Për informacion në lidhje me praktikat tona të privatësisë, ju lutemi vizitoni faqen tonë të internetit.",
      per2: "Ne përdorim Mailchimp si platformën tonë të marketingut. Duke klikuar më poshtë për t'u abonuar, ju pranoni se informacioni juaj do të transferohet në Mailchimp për përpunim. Mësoni më shumë rreth praktikave të privatësisë së Mailchimp këtu.",
      condition:
        "Jam dakord të marr materiale marketingu dhe informacione për ngjarjet për Shqipta dhe ngjarjet e lidhura me to.",
      btnTitle: "Abonohu",
      placeEmail: "ADRESA E EMAIL",
      placePhone: "NUMRI I TELEFONIT",
    },

    afterMovieTitle: "FESTA SHQIPTAR 2023 AFTERMOVIE ZYRTARE",

    // header
    menus: {
      home: "Home",
      lineup: "Line Up",
      programme: "Program",
    },
    ticketBtn: "Ticket",

    ///footer
    associationtitle: "NË SHOQATIM ME",
    gototop: "SHKO NE KRY",
    footermenu: {
      About: "Rreth",
      Privacy: "Politika e privatësisë",
      Licensing: "Licencimi",
      Contact: "Kontaktoni",
    },

    ///programme
    program: {
      title: "PROGRAM",
      desc: "Edicioni 2023 i FESTA SHQIPTAR London do të mbledhë së bashku artistët dhe DJ më të mirë nga Shqipëria. Prisni produksion të klasit botëror dhe performanca ikonike live dhe DJ set mbi tre ngjarje të paharrueshme të planifikuara për këtë vit.",
    },
    mainFest: {
      title: "FAQJA KRYESORE E FESTIVALIT",
      desc: "Vendndodhja kryesore e lokacionit për sallën mahnitëse të banketeve të Festa Shqiptar Keravan në zemër të Edmonton, Londër. Ky vend mahnitës përbëhet nga një skenë kryesore dhe një zonë e madhe vallëzimi dhe ndenjëse. Mbajtësit e biletave do të kenë akses në zona ekskluzive.",
    },

    //lineup events
    lineupEvent: [
      {
        date: "June 15th 2023",
        title: "Flori Mumajesi & Dhurata Dora + House DJs",
      },
      {
        date: "July 15th 2023",
        title: "Era Istrefi & Dhurata Dora + House DJs",
      },
      {
        date: "Oct  15th 2023",
        title: "Elvana Gjata & Alban Skënderaj + House DJs",
      },
      {
        date: "Dec 30th 2023",
        title: "Era Istrefi & Dhurata Dora + House DJs",
      },
    ],
    contact: {
      title: "Na kontaktoni",
      contact: {
        call: "Tel: +447572980991 | Tel: +447732206209",
        email: "Email: info@FESTA SHQIPTAR.co.uk",
      },
      location: {
        office:
          "Office: 5 Left Side, Station parade, Southgate, London. N145BJ",
        office2:
          "Event venue: Please refer to programme page or call +447572980991 | Tel: +447732206209",
      },
      ticket: {
        inquiry: "Ticket sale/enquiry: +447572980991 | Tel: +447732206209",
      },
    },
  };

  const value = type === "en" ? en : ar;
  return { ...mainImages, ...value };
};

export default constant;
