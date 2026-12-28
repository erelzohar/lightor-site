import type { PagesText } from '../types';

const es: PagesText = {
  help: {
    seo: {
      title: 'Ayuda y contacto | Lightor',
      description: '¿Una pregunta antes de empezar, o algo que no funciona? Escríbenos: normalmente respondemos en un día laborable. Aquí también hay respuestas cortas.',
    },
    h1: '¿En qué te ayudamos?',
    lead: 'Una pregunta antes de empezar, o algo que no funciona. Escríbenos, y normalmente respondemos en un día laborable.',
    mail: { label: 'Escríbenos', hint: '¿Ya tienes un sitio? Añade el correo de tu cuenta y el nombre del sitio.' },
    start: { title: '¿Aún no tienes un sitio?', text: 'Primero lo creas y lo ves, y solo después te registras.', link: 'Crear mi sitio' },
    report: { title: '¿Algo no funciona?', text: 'En el menú del panel, elige "Informar un problema". Puedes adjuntar una captura de pantalla, y respondemos por correo.', link: 'Abrir el panel' },
    faq: {
      title: 'Preguntas frecuentes',
      items: [
        {
          q: '¿Cómo abro una cuenta?',
          a: [
            'Cuéntale a Lighty lo que necesitas, mira el sitio y regístrate con Google, Facebook o un correo. Sin número de teléfono y sin tarjeta de crédito.',
            'Si te registras con un correo, te enviamos allí un código de 6 cifras para que lo escribas. La app y el panel usan la misma cuenta.',
          ],
        },
        {
          q: 'Olvidé mi contraseña',
          a: [
            'En la pantalla de inicio de sesión, elige "¿Olvidaste tu contraseña?" y escribe el correo de tu cuenta. Te enviamos allí un enlace para elegir una contraseña nueva. Si no llega, mira también en la carpeta de spam.',
            '¿Te registraste con Google o Facebook? Entra con el mismo botón, sin contraseña.',
          ],
          links: ['dashboard'],
        },
        {
          q: '¿Cómo cambio un texto, una imagen o el diseño?',
          a: ['En el panel, en "Diseño del sitio": haz clic en cualquier texto, imagen o sección y cámbialo, tú mismo o con Lighty. Después elige "Guardar y publicar".'],
          links: ['guideEditor'],
        },
        {
          q: '¿Cómo conecto mi propio dominio?',
          a: [
            'Compras el dominio en un registrador. Después, en el panel, abre "Configuración", ve a la pestaña "Sitio" y escríbelo en "Conectar un dominio". Allí verás qué hay que añadir en el registrador. La conexión suele tardar unos minutos, y a veces unas horas.',
            'Está incluida en todos los planes de pago, y en los 60 días gratis de Lightor+.',
          ],
          links: ['guideDomain'],
        },
        {
          q: 'No me llegan las notificaciones al teléfono',
          a: ['En los ajustes de tu teléfono, en "Notificaciones", elige Lightor y comprueba que están permitidas. En la app, en la página "Cuenta", eliges qué eventos te avisan.'],
          links: ['guideAlerts'],
        },
        {
          q: '¿Cuánto cuesta?',
          a: ['Puedes empezar gratis, sin tarjeta de crédito. Cada cuenta nueva puede tener también 60 días de Lightor+ gratis, que empiezan el día en que confirmas un número de teléfono.'],
          links: ['pricing'],
        },
        {
          q: '¿Cómo cancelo una suscripción?',
          a: [
            'Comprada en el sitio web: en el panel, abre "Configuración de la cuenta" y, en "Suscripción", elige "Cancelar suscripción". El plan sigue activo hasta el final del período que pagaste.',
            'Comprada en la app: cancélala donde el App Store o Google Play muestra tus suscripciones.',
          ],
          links: ['refund'],
        },
        {
          q: '¿Cómo elimino mi cuenta?',
          a: [
            'En el panel o en la app: "Cuenta", y luego "Eliminar cuenta". Se elimina al momento, y no se puede deshacer.',
            '¿Compraste una suscripción en la app para iPhone? Cancélala primero en el App Store, porque eliminar la cuenta no la detiene.',
          ],
          links: ['deletion'],
        },
        {
          q: 'Reservé en un negocio. ¿Cómo cambio o cancelo la reserva?',
          a: [
            'El mensaje de confirmación que recibiste tiene un enlace a tu reserva: puedes cancelarla, pasarla a otra hora o cambiar el servicio. Cada negocio decide hasta cuánto tiempo antes de la cita se puede hacer.',
            '¿No hay enlace, o ya es tarde? Contacta directamente con el negocio: es quien lleva su propia agenda.',
          ],
        },
      ],
      ask: '¿No encontraste la respuesta? Escríbenos:',
      home: 'Más respuestas en la página de inicio',
    },
    links: {
      dashboard: 'Ir a la pantalla de inicio de sesión',
      pricing: 'Ver todos los precios',
      refund: 'Política de cancelación y reembolso',
      deletion: 'Qué se elimina y qué se conserva',
      guideEditor: 'La guía con imágenes: editar el sitio',
      guideDomain: 'La guía con imágenes: conectar un dominio',
      guideAlerts: 'La guía con imágenes: tus avisos',
    },
  },
  about: {
    seo: {
      title: 'Quiénes somos | Lightor',
      description: 'Lightor es una plataforma israelí para crear sitios web, con reservas, consultas y tienda online. Por qué la creamos, qué esperar de nosotros y cómo escribirnos.',
    },
    h1: 'Te presentamos Lightor',
    lead: 'Lightor es una plataforma israelí para crear sitios web, con reservas, consultas y tienda online en un solo lugar. Cuéntale a Lighty, su asistente de IA, lo que necesitas, y él crea el sitio.',
    story: {
      title: 'Por qué creamos Lightor',
      text: [
        'Lightor es para cualquiera que necesite un sitio web, un sistema de reservas o una tienda online y no tenga tiempo de crearlos por su cuenta: elegir una plantilla, escribir los textos, ordenar las imágenes y conectarlo todo.',
        'En lugar de todo eso hay una conversación corta. Lighty escribe los textos, elige el diseño y las imágenes, y en un minuto aproximadamente ves un sitio terminado. Después cambias lo que quieras, tú mismo o con él.',
        'Y el sitio es solo el comienzo. Cada día, desde el mismo panel, en el navegador o en la app, llevas tu agenda, respondes consultas y actualizas productos y precios.',
      ],
    },
    facts: {
      title: 'En resumen',
      languages: ['Idiomas', 'Inglés, hebreo, árabe, francés, español y ruso'],
      contact: 'Contacto',
      answer: ['Respondemos', 'Normalmente en un día laborable'],
      apps: 'App para el móvil',
    },
    promises: {
      title: 'Qué puedes esperar de nosotros',
      items: [
        { title: 'Lo ves antes de registrarte', text: 'Tu sitio se crea delante de ti. Te registras solo si te gusta, y sin tarjeta de crédito.' },
        { title: 'Tu contenido sigue siendo tuyo', text: 'Los textos, las imágenes y los datos del negocio que subes siguen siendo de tu propiedad.' },
        { title: 'Te responde una persona', text: '¿Una pregunta o un problema? Escríbenos un correo, y te responde una persona, no un bot.' },
        { title: 'Lo dejas cuando quieras', text: 'Cancelas la suscripción por tu cuenta, y también puedes eliminar la cuenta tú mismo, desde el panel o la app.' },
      ],
    },
    sites: { title: 'Sitios creados aquí', all: 'Ver todos los sitios' },
  },
  missing: {
    h1: 'Página no encontrada',
    lead: 'Puede que el enlace haya cambiado o que tenga un error.',
    home: 'Página de inicio',
  },
};

export default es;
