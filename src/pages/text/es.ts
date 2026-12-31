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
  agent: {
    seo: {
      title: 'Agente de WhatsApp que responde y agenda citas | Lightor',
      description: 'Un agente de IA que responde a tus clientes en WhatsApp a cualquier hora, les agenda citas y te pasa las consultas. Con un número nuevo o el que ya tienes, {us.agentMonth} al mes.',
    },
    h1: 'Un agente de WhatsApp que responde a tus clientes',
    lead: 'A cualquier hora, en nombre de tu negocio, desde un número nuevo o el que ya tienes. Contesta preguntas, agenda citas y te pasa las consultas.',
    cost: { any: 'al mes, con cualquier plan.', max: 'Incluido en Lightor Max.' },
    month: 'al mes',
    cad: 'en dólares canadienses',
    start: 'Empezar con un sitio gratis',
    have: '¿Ya tienes un sitio? Añadir el agente',
    chat: {
      name: 'Coral Lacquer',
      about: 'El agente digital',
      ask: 'Hola, ¿tienen sitio mañana para una manicura de gel?',
      offer: 'Manicura de gel, mañana. Elige una hora:',
      times: ['10:00 AM', '12:30 PM', '5:00 PM'],
      booked: '¡Reservado! Manicura de gel, mañana a las 12:30 PM. Gracias por reservar, te esperamos.',
    },
    acts: {
      title: 'Los clientes escriben y el agente se encarga',
      items: [
        { ask: '¿Cuánto cuesta una manicura de gel y hasta qué hora abren?', title: 'Contesta preguntas', text: 'Según los datos de tu negocio: servicios, precios, horario y dirección.' },
        { ask: '¿Tienen sitio mañana al mediodía?', title: 'Agenda citas', text: 'Ofrece las horas libres en botones. El cliente confirma con un toque, y la cita queda en tu calendario.' },
        { ask: 'Mañana no puedo ir', title: 'Cancela y cambia', text: 'Cancela cuando el cliente lo confirma, o envía un enlace para elegir otro momento.' },
        { ask: '¿Puedo hablar con alguien?', title: 'Te pasa la conversación', text: 'Cuando hace falta una persona, la consulta o la conversación pasa a ti, con un aviso en la app y por correo.' },
        { ask: '¿Tienen tarta de chocolate?', title: 'Conoce tus productos', text: 'Informa sobre lo que vendes. En Israel, en un sitio que cobra, también toma el pedido y envía un enlace de pago seguro.' },
        { ask: 'Hi! Are you open on Friday?', lang: 'en', title: 'Responde en el idioma del cliente', text: 'Español, inglés, francés, hebreo, árabe y ruso.' },
      ],
    },
    owner: {
      title: 'Ves cada conversación',
      items: [
        { title: 'Todo está en tu panel.', text: 'Lo que escribió el cliente y lo que respondió el agente.' },
        { title: 'Entras cuando quieras.', text: '¿Respondiste tú? El agente no interviene en esa conversación durante 12 horas.' },
        { title: 'Sabes quién espera.', text: 'Una conversación que te necesita lleva la marca "Te espera".' },
      ],
    },
    how: {
      title: 'Cómo empezar',
      lead: 'Tres pasos, una sola vez',
      steps: [
        { title: 'Añade el agente', text: 'En el panel, con un pago mensual. En Lightor Max ya está incluido.' },
        { title: 'Elige un número', text: 'Uno nuevo de Lightor, o el que ya tienes en WhatsApp Business. Lo confirmas una sola vez, en la ventana de Meta, con una cuenta de Facebook.' },
        { title: 'El agente empieza a responder', text: 'Los botones de WhatsApp de tu sitio llevan a él.' },
      ],
    },
    price: {
      title: 'Cuánto cuesta',
      plans: 'Con cualquier plan, también el gratuito. En Lightor Max el agente está incluido en el precio.',
      points: [
        { title: 'Hasta 1.000 mensajes al mes', text: 'desde el número del agente' },
        { title: 'Cancelas cuando quieras,', text: 'y responde hasta el final del mes pagado' },
        { title: 'Se paga desde el primer día,', text: 'también en los 60 días gratis de Lightor+' },
        { title: 'Por ahora', text: 'para negocios en Estados Unidos, Canadá e Israel' },
      ],
    },
    faq: {
      title: 'Preguntas sobre el agente',
      items: [
        {
          q: '¿Puedo usar el número que ya tengo?',
          a: [
            'Sí, si está en la app WhatsApp Business. Sigues usando la app en tu teléfono como siempre, y el agente responde a los clientes en el mismo número. Solo responde a quienes no están guardados en los contactos de tu teléfono, a menos que elijas que responda a todos, y cuando respondes tú a alguien, no interviene en esa conversación durante 12 horas.',
            'Lo conectas una sola vez, desde un navegador, escaneando un código con tu teléfono. ¿Prefieres dejar tu número como está? El agente recibe entonces un número nuevo de Lightor, al mismo precio.',
          ],
        },
        {
          q: '¿Qué cambia en mi app WhatsApp Business cuando conecto mi número?',
          a: ['Los dispositivos vinculados se desconectan una vez, y puedes volver a vincularlos. WhatsApp para Windows no funciona con esta conexión. En los chats individuales se desactivan los mensajes temporales, la visualización única y la ubicación en tiempo real, y las listas de difusión quedan en solo lectura. Lightor no se lleva tu historial de chats. Necesitas WhatsApp Business 2.24.17 o una versión más reciente, y abrir la app al menos una vez cada 14 días.'],
        },
        {
          q: '¿Qué pasa cuando un cliente envía un mensaje de voz o una foto?',
          a: ['El agente solo lee texto, y así se lo escribe al cliente. Ves la conversación en el panel, y puedes responder tú.'],
        },
        {
          q: '¿Puede equivocarse?',
          a: ['Sí, como cualquier agente de IA. Por eso responde según los datos de tu negocio, agenda una cita solo después de que el cliente la confirma con un toque, y tienes todas las conversaciones abiertas en el panel.'],
        },
        {
          q: '¿Qué pasa después de 1.000 mensajes?',
          a: [
            'Recibes un correo cuando se ha usado la mayor parte de los mensajes, y otro cuando se han usado todos. Después el agente deja de responder hasta el mes siguiente. Los mensajes de los clientes siguen llegando al panel, y puedes contestarlos tú.',
            'Cuentan los mensajes que salen del número, también tus respuestas. En tu propio número, lo que envías desde tu teléfono no cuenta. Los mensajes de los clientes no cuentan.',
          ],
        },
        {
          q: '¿Escribe a los clientes por su cuenta?',
          a: ['No. Solo responde a quien le escribió, y no envía publicidad ni mensajes masivos.'],
        },
        {
          q: '¿Qué pasa con el número si cancelo?',
          a: ['El agente responde hasta el final del mes pagado. Un número de Lightor se guarda 60 días, y si vuelves en ese tiempo recuperas el agente en el mismo número. Después el número se libera. No se puede pasar a otro proveedor.'],
        },
        {
          q: '¿Cuánto tiempo se guardan las conversaciones?',
          a: ['30 días, y luego se borran.'],
        },
      ],
      ask: '¿No encontraste la respuesta? Escríbenos: ',
    },
  },
  missing: {
    h1: 'Página no encontrada',
    lead: 'Puede que el enlace haya cambiado o que tenga un error.',
    home: 'Página de inicio',
  },
};

export default es;
