(function (IBMty) {
  'use strict';
  const COPIED = {
    'CLABE del Fondo Local': 'Local Fund CLABE',
    'CLABE del Fondo Misiones': 'Missions Fund CLABE',
    'Número de cuenta del Fondo Local': 'Local Fund account number',
    'Número de cuenta del Fondo Misiones': 'Missions Fund account number',
    'Titular de la cuenta': 'account holder'
  };
  IBMty.i18n.add('en', {
    keep: ['CLABE', 'Banco Afirme', 'Iglesia Bautista de Monterrey, A.R.'],
    texts: {
      '👋 Hola, hice una transferencia a IBMty. ¿Me ayudan a identificar mi ofrenda?':
        '👋 Hi! I sent a bank transfer to IBMty. Can you help me match it to my name?',
      'Donativos · Iglesia Bautista de Monterrey': 'Giving · Monterrey Baptist Church',
      'Consulta los datos bancarios para ofrendar a la Iglesia Bautista de Monterrey o apoyar a las familias misioneras.':
        'Find bank details to give to Monterrey Baptist Church or support missionary families.',
      'Tu ofrenda paso a paso': 'Giving step by step',
      'Haz tu transferencia en la app de tu banco.': 'Send your gift through your banking app.',
      'El pago se realiza fuera de este sitio.': 'Payments are made outside this site.',
      'Elige un fondo': 'Choose a fund',
      '¿Qué fondo quieres apoyar?': 'Which fund would you like to support?',
      'Fondo Local': 'Local Fund',
      'Fondo Misiones': 'Missions Fund',
      'Copia los datos': 'Copy the bank details',
      'Datos para transferir': 'Transfer details',
      'CLABE · Fondo Local': 'CLABE · Local Fund',
      'CLABE · Fondo Misiones': 'CLABE · Missions Fund',
      'Número de cuenta · Fondo Local': 'Account no. · Local Fund',
      'Número de cuenta · Fondo Misiones': 'Account no. · Missions Fund',
      Copiar: 'Copy',
      Copiado: 'Copied',
      cuenta: 'account number',
      titular: 'account holder',
      'del Fondo Local': 'for the Local Fund',
      'del Fondo Misiones': 'for the Missions Fund',
      'de la cuenta': 'name',
      'Escribe tu nombre completo': 'Enter your full name',
      En: 'In',
      Concepto: 'Memo',
      o: 'or',
      Referencia: 'Reference',
      'Así podemos identificar tu ofrenda y enviarte el comprobante anual.':
        'This helps us match your gift to your name and send your annual receipt.',
      'Gracias por tu ofrenda': 'Thank you for giving',
      'Con tu ayuda, la iglesia sirve en Monterrey y apoya a las familias misioneras.':
        'Your gift helps our church serve Monterrey and support missionary families.',
      '¿Ya transferiste? Avísanos para identificar tu ofrenda.':
        'Sent your transfer? Let us know so we can match it to your name.',
      'Avisar por WhatsApp': 'Message us on WhatsApp'
    },
    patterns: [[/^Copiado: (.*)\.$/, (text, name) => `Copied: ${COPIED[name] || name}.`]]
  });
})((self.IBMty = self.IBMty || {}));
