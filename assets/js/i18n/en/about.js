(function (IBMty) {
  'use strict';

  const MONTHS = {
    Enero: 'January',
    Febrero: 'February',
    Marzo: 'March',
    Abril: 'April',
    Mayo: 'May',
    Junio: 'June',
    Julio: 'July',
    Agosto: 'August',
    Septiembre: 'September',
    Octubre: 'October',
    Noviembre: 'November',
    Diciembre: 'December'
  };
  const PLACES = {
    'Texas, Estados Unidos': 'Texas, United States',
    Panamá: 'Panama',
    'República Dominicana': 'Dominican Republic',
    'Sevilla, España': 'Seville, Spain',
    Eslovaquia: 'Slovakia',
    'Sídney, Australia': 'Sydney, Australia'
  };

  IBMty.i18n.add('en', {
    keep: ['Monterrey, Nuevo León', 'Monterrey', 'Laura Munguía'],
    texts: {
      'Volante de Profesionistas. Viernes a las 8:00 p. m. en el auditorio de IBMty.':
        'Professionals ministry flyer in Spanish. Fridays at 8 PM in the IBMty auditorium.',
      'Volante de Jóvenes. Sábados a las 5:00 p. m. en el auditorio de IBMty.':
        'Youth ministry flyer in Spanish. Saturdays at 5 PM in the IBMty auditorium.',
      'Adultos y matrimonios': 'Adults and couples',
      'Profesionistas · 25+': 'Professionals · 25+',
      'Universitarios · 18–24': 'College students · 18–24',
      'Jóvenes · 14–18': 'Youth · 14–18',
      'Intermedios · 11–13': 'Middle school · 11–13',
      'Culto Infantil · 6–10': 'Children’s Church · 6–10',
      'Párvulos · 3–5': 'Preschool · 3–5',
      'Guardería · 0–2': 'Nursery · 0–2',
      '📍 ¿Vienes conmigo este domingo a la Iglesia Bautista de Monterrey? Te paso la ubicación.':
        '📍 Want to join me at Monterrey Baptist Church this Sunday? Here’s the location.',
      'familias misioneras. Acercar mapa': 'missionary families. Zoom in',
      'Compartir ubicación': 'Share location',
      'No se cargó la lista. Vuelve a cargar la página.': 'The list didn’t load. Reload the page to try again.',
      'Ministerio anterior': 'Previous ministry',
      'Ministerio siguiente': 'Next ministry',
      'Horarios, ubicación y ministerios · Iglesia Bautista de Monterrey':
        'Service times, directions and ministries · Monterrey Baptist Church',
      'Planea tu visita a la Iglesia Bautista de Monterrey. Consulta horarios, ubicación, ministerios, misiones y nuestra historia.':
        'Plan your visit to Monterrey Baptist Church. Find service times, directions, ministries, missions and our story.',
      '¿Nos vemos el domingo?': 'See you Sunday?',
      'Ven a cantar, orar y estudiar la Biblia con nuestra familia.':
        'Join our church family as we sing, pray and study the Bible.',
      'En esta página': 'On this page',
      'Dos miembros de la iglesia leen juntos la Biblia al aire libre':
        'Two church members reading the Bible together outdoors',
      'Visitar RIBBI': 'Visit RIBBI',
      Historia: 'History',
      Misiones: 'Missions',
      Ministerios: 'Ministries',
      'Horarios y ubicación': 'Service times and directions',
      'Nuestro propósito': 'Our purpose',
      Misión: 'Mission',
      Visión: 'Vision',
      Valores: 'Values',
      'Multiplicar Ministros': 'Train more ministers',
      'por todo Monterrey, México y el mundo.': 'throughout Monterrey, Mexico and the world.',
      'Hacer discípulos': 'Make disciples',
      'Alcanzar el mundo': 'Reach the world',
      '3 años': '3 years',
      '5 años': '5 years',
      '7 años': '7 years',
      '10 años': '10 years',
      'Área metropolitana de Monterrey': 'Greater Monterrey',
      'Todo México': 'All of Mexico',
      'Países de habla hispana': 'Spanish-speaking countries',
      'El mundo entero': 'The whole world',
      'Servimos y amamos': 'We love and serve',
      'con el mismo amor que Jesús nos ha mostrado.': 'with the same love Jesus has shown us.',
      'Ve con Fe': 'Go in Faith',
      'Sirve con humildad': 'Serve with humility',
      'Ama como Cristo': 'Love like Christ',
      'años sirviendo a Monterrey': 'years of serving Monterrey',
      'Empezamos en Monterrey compartiendo el evangelio y formando discípulos de Jesús. Hoy apoyamos a familias que lo llevan a otros países.':
        'We began in Monterrey by sharing the gospel and making disciples of Jesus. Today we support families who take that message abroad.',
      'Formamos parte de RIBBI': 'We are part of RIBBI',
      'En la Red de Iglesias Bíblicas Bautistas Interdependientes enseñamos la sana doctrina y nos apoyamos entre iglesias.':
        'In the Network of Interdependent Bible Baptist Churches, we teach sound doctrine and support one another.',
      'De Monterrey al mundo': 'From Monterrey to the world',
      'Familias misioneras': 'Missionary families',
      'Nuestros misioneros': 'Our missionaries',
      'Familia anterior': 'Previous family',
      'Familia siguiente': 'Next family',
      'Apoyar las misiones': 'Give to missions',
      Salida: 'Departure',
      Sirviendo: 'Serving for',
      'Menos de 1 año': 'Less than a year',
      'Y les dijo: Id por todo el mundo y predicad el evangelio a toda criatura.':
        'And he said unto them, Go ye into all the world, and preach the gospel to every creature.',
      'Marcos 16:15 (RVR1960)': 'Mark 16:15 (KJV)',
      'Mapa de las familias misioneras': 'Where our missionaries serve',
      Acercar: 'Zoom in',
      Alejar: 'Zoom out',
      'Pablo, Karina, Joey, Tony y Kenny': 'Pablo, Karina, Joey, Tony and Kenny',
      'Eugenio, Socorro, Jeremy y Steven': 'Eugenio, Socorro, Jeremy and Steven',
      'Daniel, Marlen, Christopher, Christian y Darlene': 'Daniel, Marlen, Christopher, Christian and Darlene',
      'Joel, Sandra, Joelito y Sofía': 'Joel, Sandra, Joelito and Sofía',
      'Josué, Yessenia y Carolina': 'Josué, Yessenia and Carolina',
      'Andrés, Jocely, Carlos y Andrea': 'Andrés, Jocely, Carlos and Andrea',
      'Kyle, Salma y Alexander': 'Kyle, Salma and Alexander',
      'Líderes y ministerios': 'Leaders and ministries',
      'Elige por edad o ministerio': 'Choose by age or ministry',
      'Ministerios y horarios por edad': 'Ministries and meeting times by age',
      'Pastor líder': 'Lead Pastor',
      'Enseñamos la Palabra de Dios y te acompañamos en tu vida espiritual.':
        'We teach God’s Word and help you grow in your spiritual life.',
      Adultos: 'Adults',
      'Adultos y matrimonios aprenden a seguir a Jesús en casa y en el trabajo.':
        'Adults and couples learn to follow Jesus at home and at work.',
      Profesionistas: 'Professionals',
      'Para profesionistas de 25 años en adelante que buscan servir a Dios en el trabajo.':
        'For professionals aged 25 and up who want to serve God at work.',
      Universitarios: 'College students',
      'Si tienes de 18 a 24 años, conoce a otros universitarios que quieren seguir a Jesús.':
        'Ages 18 to 24? Meet other college students who want to follow Jesus.',
      Jóvenes: 'Youth',
      'Si tienes de 14 a 18 años, descubre quién eres en Cristo y haz amigos.':
        'If you’re 14 to 18, discover who you are in Christ and make friends.',
      Intermedios: 'Middle school',
      'Si tienes de 11 a 13 años, aprende a conocer a Dios y a ayudar a los demás.':
        'If you’re 11 to 13, get to know God and learn how to help others.',
      'Culto Infantil': "Children's Church",
      'De 6 a 10 años, los niños aprenden de la Biblia con historias y juegos.':
        'Kids ages 6 to 10 explore the Bible through stories and games.',
      Párvulos: 'Preschool',
      'De 3 a 5 años, los niños descubren la Biblia con actividades creativas.':
        'Children ages 3 to 5 explore the Bible through creative activities.',
      Guardería: 'Nursery',
      'Cuidamos a tu bebé de 0 a 2 años mientras participas en el servicio.':
        'We care for babies and toddlers up to age 2 while you attend the service.',
      'Brian y Jaidy Brown': 'Brian and Jaidy Brown',
      'Alberto y Mariana De Agüero': 'Alberto and Mariana De Agüero',
      'Edgar y Esther Zamarrón junto a Alma Barrera': 'Edgar and Esther Zamarrón with Alma Barrera',
      'Hugo y Thalía Guerrero': 'Hugo and Thalía Guerrero',
      'Ricardo y Daniela Silva': 'Ricardo and Daniela Silva',
      'Rafael y Karina Reyna': 'Rafael and Karina Reyna',
      'José y Xóchitl Munguía': 'José and Xóchitl Munguía',
      'Gustavo y Emelina Pérez': 'Gustavo and Emelina Pérez',
      '🙏 ¿Vienes conmigo a la Iglesia Bautista de Monterrey este domingo?':
        '🙏 Want to join me at Monterrey Baptist Church this Sunday?',
      '💍 ¿Vamos a la reunión de adultos y matrimonios?': '💍 Want to come to the adults and couples meeting with me?',
      '💼 ¡Vamos a Profesionistas! Para personas de 25 años en adelante.':
        '💼 Join me at the professionals’ meeting! Open to anyone 25 and older.',
      '🎓 ¿Me acompañas a Universitarios?': '🎓 Join me at the college students’ meeting!',
      '🙌 ¡Ven a Jóvenes!': '🙌 Come to youth night!',
      '🌟 ¡Ven a Intermedios!': '🌟 Join us for middle school ministry!',
      '🎈 ¡Trae a tus niños al Culto Infantil! Habrá historias y juegos.':
        '🎈 Bring your kids to Children’s Church for Bible stories and games!',
      '🌈 ¡Trae a tu pequeño a Párvulos!': '🌈 Bring your little one to our preschool class!',
      '👶 ¿Vienes con tu bebé? Tenemos guardería durante el servicio.':
        '👶 Bringing a little one? Our nursery is open during the service.',
      'Local 41': 'Room 41',
      'Local 10': 'Room 10',
      'Local 23 (parte superior)': 'Room 23 (upstairs)',
      'Local 23 (parte inferior)': 'Room 23 (downstairs)',
      'Auditorio IBMty': 'IBMty Auditorium',
      'Viernes a las 8:00 p. m.': 'Fridays at 8:00 PM',
      'Sábados a las 7:00 p. m.': 'Saturdays at 7:00 PM',
      'Sábados a las 5:00 p. m.': 'Saturdays at 5:00 PM',
      'Sábados a la 1:00 p. m.': 'Saturdays at 1:00 PM',
      'Durante los servicios del domingo': 'During Sunday services',
      'Dónde estamos': 'Our location',
      'Mapa de Google con la ubicación de la iglesia': 'Google map showing how to find the church',
      '¿Tienes dudas o quieres que oremos por ti?': 'Have a question or a prayer request?',
      Hablemos: "Let's talk",
      Llámanos: 'Call us',
      Correo: 'Email',
      Escríbenos: 'Message us',
      'Nombre completo': 'Full name',
      Teléfono: 'Phone',
      '(opcional)': '(optional)',
      '¿Cómo podemos ayudarte?': 'How can we help?',
      'La Iglesia Bautista de Monterrey, A. R., es responsable de tus datos. Solo los usa para responderte. Puedes limitar su uso y ejercer tus derechos ARCO.':
        'Iglesia Bautista de Monterrey, A. R., is responsible for your data and uses it only to reply. You can limit its use and exercise your ARCO rights.',
      'Enviar mensaje': 'Send message'
    },
    patterns: [
      [/^Familia (.+)$/, 'The $1 family'],
      [new RegExp(`^(${Object.keys(PLACES).join('|')})$`), (match, place) => PLACES[place]],
      [/^(\p{L}+) de (\d{4})$/u, (match, month, year) => `${MONTHS[month] || month} ${year}`],
      [/^(\d+) años?$/, (match, years) => `${years} ${years === '1' ? 'year' : 'years'}`]
    ]
  });
})((self.IBMty = self.IBMty || {}));
