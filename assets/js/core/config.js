(function (IBMty) {
  'use strict';

  IBMty.config = Object.freeze({
    release: self.IBMTY_RELEASE,
    locale: 'es-MX',
    timeZone: 'America/Monterrey',

    church: Object.freeze({
      name: 'Iglesia Bautista de Monterrey',
      shortName: 'IBMty',
      email: '',
      phone: '',
      whatsapp: '',
      address: 'Av. Eugenio Garza Sada 6309, MTY.',
      directionsUrl: 'https://maps.app.goo.gl/uekoBnmFoU2Vxx7K7',
      mapEmbedUrl:
        'https://www.google.com/maps?q=25.6040381,-100.2669626(Iglesia%20Bautista%20de%20Monterrey)&z=16&output=embed'
    }),

    features: Object.freeze({
      serviceWorker: true,
      analytics: true,
      push: true,
      video: true,
      forms: true,
      map: true
    }),

    service: Object.freeze({
      weekday: 0,
      hour: 11,
      minute: 0,
      durationMinutes: 90
    }),

    links: Object.freeze({
      youversion: 'https://www.bible.com/organizations/eb81cf60-79a0-496a-b2f4-13d0f42e0a15',
      bible: 'https://www.bible.com/es/versions/149-rvr1960-biblia-reina-valera-1960',
      cantataPhotos: 'https://drive.google.com/drive/folders/1nBSZ-UD0IanL1pmb_urlr6VZ-XL19hhn'
    }),

    services: Object.freeze({
      analyticsId: '',
      oneSignalAppId: '',
      youTubeChannelId: '',
      youTubeApiKey: '',
      formEndpoints: Object.freeze({
        contact: '',
        salvation: ''
      })
    }),

    social: Object.freeze({
      facebook: '',
      instagram: '',
      youtube: 'https://www.youtube.com/channel/UCfhSTnqLb6vFO28eNm_n0qw'
    })
  });
})((self.IBMty = self.IBMty || {}));
