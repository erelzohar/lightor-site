import type { PricingText } from '../types';

const text: PricingText = {
  seo: {
    title: 'Precios de Lightor: gratis, Lightor+, Pro y Max',
    description:
      'Cuánto cuesta Lightor: un plan gratis para siempre, Lightor+ por {us.plusMonth}, Pro por {us.proMonth} y Max por {us.maxMonth} al mes, con 60 días gratis. Qué incluye cada plan y sus límites.',
  },
  h1: ['Empieza gratis', 'Cambia de plan cuando lo necesites'],
  lead: '60 días de Lightor+ de regalo. Sin tarjeta de crédito.',
  calm: [
    { title: 'Cancelas cuando quieras', text: 'desde el panel' },
    { title: 'Tu sitio sigue en línea', text: 'también en el plan gratis' },
    { title: 'Garantía de 14 días', text: 'reembolso completo del primer cobro' },
  ],
  billing: { label: 'Pago mensual o anual', month: 'Mensual', year: 'Anual, 12 meses al precio de 10' },
  per: { month: 'al mes', year: 'al año' },
  cad: 'en dólares canadienses',
  plans: {
    free: {
      name: 'Gratis',
      per: 'para siempre',
      sizes: [{ count: '15', what: 'reservas al mes' }, { count: '5', what: 'productos' }],
      points: [
        'Un sitio completo, listo en un minuto',
        'Hasta 15 consultas al mes',
        'Una página para cada producto',
        'Una confirmación para cada reserva',
        'Tu propia dirección en lightor.app',
      ],
      button: 'Crear mi sitio',
      next: 'Sin tarjeta de crédito y sin límite de tiempo',
    },
    plus: {
      name: 'Lightor+',
      tag: '60 días gratis',
      sizes: [{ count: '200', what: 'reservas al mes' }, { count: '15', what: 'productos' }],
      more: 'Todo lo del plan gratis, y además:',
      points: [
        'Hasta 200 consultas al mes',
        'Tu propio dominio',
        'Un recordatorio la mañana de la cita',
        'Lighty responde a tus visitantes',
        'Servicios ilimitados',
        'Sin la insignia de Lightor',
      ],
      button: 'Empezar 60 días gratis',
      next: 'Los 60 días empiezan al confirmar un número de teléfono, no el día del registro',
    },
    pro: {
      name: 'Lightor Pro',
      short: 'Pro',
      sizes: [{ count: '500', what: 'reservas al mes' }, { count: '100', what: 'productos' }],
      more: 'Todo lo de Lightor+, y además:',
      points: ['Consultas ilimitadas', 'Un blog, con borradores de Lighty', 'Un segundo recordatorio una hora antes', '40 imágenes con IA al mes'],
      button: 'Elegir Pro',
      next: 'Regístrate gratis y pasa a Pro en la configuración de la cuenta',
    },
    max: {
      name: 'Lightor Max',
      short: 'Max',
      sizes: [{ count: '800', what: 'reservas al mes' }, { count: '1.000', what: 'productos' }],
      more: 'Todo lo de Pro, y además:',
      points: [
        'Un agente de WhatsApp que responde a tus clientes y les agenda citas',
        '30 borradores de blog y 100 imágenes con IA al mes',
        'El doble de chats de Lighty con tus visitantes',
        'Traemos tus clientes y reservas desde otro sistema, con el plan anual',
      ],
      button: 'Elegir Max',
      next: 'Regístrate gratis y pasa a Max en la configuración de la cuenta',
    },
  },
  account: '¿Ya tienes un sitio? Abrir la configuración de la cuenta',
  addons: {
    title: 'Extras para cualquier plan, también el gratuito',
    items: [
      {
        id: 'whatsapp',
        title: 'Agente de WhatsApp',
        text: 'Responde a tus clientes en WhatsApp a cualquier hora, desde un número nuevo o el que ya tienes. Les agenda citas y te pasa las consultas.',
        note: 'Incluido en el precio de Lightor Max. Por ahora, para negocios en Estados Unidos, Canadá e Israel.',
        link: 'Todo lo que sabe hacer el agente',
        chat: {
          ask: 'Hola, ¿tienen sitio mañana para una manicura de gel?',
          offer: 'Manicura de gel, mañana. Elige una hora:',
          times: ['10:00 AM', '12:30 PM', '5:00 PM'],
          booked: '¡Reservado! Mañana a las 12:30 PM, te esperamos.',
        },
      },
      {
        id: 'payments',
        title: 'Pagos en el sitio',
        text: 'Un anticipo o el precio completo al reservar, y el pago de productos. El dinero te llega directamente, y Lightor no cobra comisión por los pedidos.',
        price: '{il.payMonth} al mes',
        note: 'Más {il.paySetup} de puesta en marcha, una sola vez. Con Max anual no hay cuota de puesta en marcha. Por ahora, para negocios en Israel, en séqueles.',
      },
    ],
  },
  table: {
    title: 'Qué incluye cada plan',
    feature: 'Función',
    yes: 'Incluido',
    no: 'No incluido',
    groups: [
      {
        name: 'Reservas y consultas',
        hint: 'Límites, recordatorios y avisos',
        rows: [
          { label: 'Reservas al mes', cells: { free: '15', plus: '200', pro: '500', max: '800' } },
          { label: 'Consultas desde el sitio al mes', cells: { free: '15', plus: '200', pro: 'Ilimitadas', max: 'Ilimitadas' } },
          { label: 'Servicios en el menú', cells: { free: '3', plus: 'Ilimitados', pro: 'Ilimitados', max: 'Ilimitados' } },
          { label: 'Confirmación de la reserva al cliente', cells: { free: true, plus: true, pro: true, max: true } },
          { label: 'Recordatorio la mañana de la cita', cells: { free: false, plus: true, pro: true, max: true } },
          { label: 'Recordatorio una hora antes', cells: { free: false, plus: false, pro: true, max: true } },
          { label: 'Tus avisos en la app y por correo', cells: { free: true, plus: true, pro: true, max: true } },
          { label: 'Tus avisos por WhatsApp', cells: { free: 'Resumen de la mañana', plus: true, pro: true, max: true } },
          { label: 'Historial visible', why: 'Cuánto tiempo atrás ves las reservas y las consultas', cells: { free: '2 meses', plus: '1 año', pro: '2 años', max: '2 años' } },
          { label: 'Análisis y exportación de clientes', why: 'Quién viene más y quién gasta más, y un archivo para descargar', cells: { free: false, plus: true, pro: true, max: true } },
        ],
      },
      {
        name: 'El sitio',
        hint: 'Productos, dominio y blog',
        rows: [
          { label: 'Un sitio creado con IA', cells: { free: true, plus: true, pro: true, max: true } },
          { label: 'Productos, cada uno con su página', cells: { free: '5', plus: '15', pro: '100', max: '1.000' } },
          { label: 'Tu propio dominio', cells: { free: false, plus: true, pro: true, max: true } },
          { label: 'Un blog en el sitio', cells: { free: false, plus: false, pro: true, max: true } },
          { label: 'Insignia "Built with Lightor"', cells: { free: 'Visible', plus: 'Ninguna', pro: 'Ninguna', max: 'Ninguna' } },
        ],
      },
      {
        name: 'Lighty y soporte',
        hint: 'Imágenes con IA, agente de WhatsApp y ayuda',
        rows: [
          { label: 'Sitios rehechos con IA al mes', why: 'Crear todo el sitio de nuevo desde cero', cells: { free: '3', plus: '20', pro: '20', max: '20' } },
          { label: 'Imágenes con IA al mes', cells: { free: '5', plus: '10', pro: '40', max: '100' } },
          { label: 'Editar y hablar con Lighty', why: 'Cuánto puedes pedirle al mes', cells: { free: 'Básico', plus: 'El doble', pro: '5 veces más', max: '10 veces más' } },
          { label: 'Modelo de IA', why: 'Lo que hace funcionar a Lighty', cells: { free: 'Básico', plus: 'Más avanzado', pro: 'Más avanzado', max: 'Más avanzado' } },
          { label: 'Lighty responde a tus visitantes', cells: { free: false, plus: true, pro: true, max: 'El doble de chats' } },
          { label: 'Un agente de WhatsApp, con un número nuevo o el tuyo', cells: { free: 'Extra de pago', plus: 'Extra de pago', pro: 'Extra de pago', max: true } },
          { label: 'Borradores de blog al mes', cells: { free: false, plus: false, pro: '10', max: '30' } },
          { label: 'Soporte prioritario', cells: { free: false, plus: true, pro: true, max: 'Primeros en la fila' } },
          { label: 'Traslado de clientes y reservas desde otro sistema', cells: { free: false, plus: false, pro: false, max: 'Una vez, con el plan anual' } },
        ],
      },
    ],
  },
  faq: {
    title: 'Preguntas sobre los precios',
    items: [
      {
        q: '¿De verdad es gratis?',
        a: [
          'Sí. El plan gratuito no cuesta nada, sin límite de tiempo y sin tarjeta de crédito. Incluye un sitio completo, hasta 15 reservas y 15 consultas al mes, 3 servicios y 5 productos.',
          'En este plan el sitio muestra la insignia "Built with Lightor", los clientes reciben una confirmación pero no recordatorios, y la dirección está en lightor.app.',
        ],
      },
      {
        q: '¿Cómo funcionan los 60 días gratis de Lightor+?',
        a: [
          'El registro no pide teléfono ni tarjeta de crédito, y la cuenta se abre en el plan gratuito. Los 60 días empiezan el día en que confirmas un número de teléfono con un código de 6 cifras. Incluyen todo lo de Lightor+, hasta 200 reservas en cada período de 30 días.',
          'Puedes suscribirte en cualquier momento. En Lightor+ el primer cobro llega solo cuando terminan los 60 días, y te lo recordamos una semana antes. Pasar a Lightor Pro o a Lightor Max durante esos días se paga al momento, abre todo el plan al momento y termina los días gratis que quedan. Si te suscribes después de los 60 días, el cobro es inmediato.',
          'Si no te suscribes, la cuenta pasa al plan gratuito al terminar los 60 días, y tu sitio sigue en línea. Hay un solo período gratis por teléfono, correo o cuenta de Google, Apple o Facebook. Durante esos días tus avisos llegan en la app y por correo, no por WhatsApp.',
        ],
      },
      {
        q: '¿Qué pasa cuando llego a un límite?',
        a: [
          'Tu sitio sigue en línea en todos los planes. Solo cambia la forma de contactarte, hasta el mes siguiente.',
          'En el plan gratuito, después de 15 reservas o 15 consultas el sitio muestra en su lugar botones de llamada y WhatsApp. En Lightor+ las reservas se cierran al llegar a 200 y, después de 200 consultas, el formulario deja paso a los botones de llamada y WhatsApp. En Lightor Pro se cierran al llegar a 500 y en Lightor Max al llegar a 800, salvo que actives las reservas extra de pago.',
          'Cuenta cada reserva, aunque luego se cancele o la hayas hecho tú, y también cada asistente a una clase. El total aparece en la configuración de la cuenta, junto a la suscripción. Los productos que pasan del número del plan se guardan ocultos, y vuelven con un plan que los incluya. El historial más antiguo también se oculta, y vuelve con un plan superior. Pasados 2 años se borra, y tus clientes se quedan.',
        ],
      },
      {
        q: '¿Puedo cambiar de plan?',
        a: [
          'Sí, en la configuración de la cuenta, y el cambio es inmediato. Al pasar a un plan superior pagas en el momento la parte proporcional de la diferencia hasta el final del período. Al pasar a un plan inferior, lo que queda del período se descuenta del siguiente cobro. En un período que ya tiene 200 reservas o más, solo puedes pasar a Lightor+ a partir del siguiente. Con 500 o más, lo mismo vale para Lightor Pro.',
        ],
      },
      {
        q: '¿Cómo pago, y qué pasa si un pago falla?',
        a: [
          'Los pagos los procesa Paddle.com, el vendedor registrado (Merchant of Record) de todos nuestros pedidos. La suscripción se renueva automáticamente cada mes o cada año.',
          'Si un pago falla, el sitio sigue en línea, pero no recibe reservas ni consultas y no envía recordatorios hasta que se actualice el pago.',
        ],
      },
      {
        q: '¿Cómo cancelo, y hay reembolso?',
        a: [
          'Cancelas cuando quieras desde el panel (Configuración de la cuenta, y luego Suscripción) o desde el portal de clientes de Paddle. El plan sigue activo hasta el final del período pagado, y no se cobra nada más.',
          'El primer cobro de una cuenta se reembolsa completo si lo pides en un plazo de 14 días, una vez por cuenta.',
        ],
        links: ['refund'],
      },
      {
        q: '¿Cuánto cuestan los planes de pago?',
        a: [
          'Lightor+ cuesta {us.plusMonth} al mes o {us.plusYear} al año, Lightor Pro {us.proMonth} al mes o {us.proYear} al año, y Lightor Max {us.maxMonth} al mes o {us.maxYear} al año, en dólares estadounidenses. En todos, un año cuesta lo mismo que 10 meses.',
          'Dos países tienen precios propios. En Canadá: {ca.plusMonth}, {ca.proMonth} y {ca.maxMonth} dólares canadienses al mes ({ca.plusYear}, {ca.proYear} y {ca.maxYear} al año). En Israel: {il.plusMonth}, {il.proMonth} y {il.maxMonth} al mes ({il.plusYear}, {il.proYear} y {il.maxYear} al año). El precio final, con los impuestos que correspondan, aparece en la página de pago antes de confirmar.',
        ],
      },
      {
        q: '¿Cuánto cuestan las reservas extra en Lightor Pro y Lightor Max?',
        a: [
          '{us.cents} centavos de dólar cada una, {ca.cents} centavos canadienses en Canadá y {il.extra} en Israel, y solo si activas "Cobro automático de reservas extra" en la configuración de la cuenta. Viene desactivado, y entonces no se cobra nada extra y el sitio deja de recibir reservas al llegar al número que incluye el plan (500 en Pro, 800 en Max), hasta el mes siguiente.',
          'Se cobran al final de cada mes de la suscripción. Un importe menor de {us.floor} ({ca.floor} dólares canadienses en Canadá, {il.floor} en Israel) pasa al mes siguiente. Lightor+ no tiene reservas extra de pago: si necesitas más de 200, pasas a Pro o a Max.',
        ],
      },
      {
        q: '¿Mi sitio puede cobrar?',
        a: [
          'Sí, por ahora para negocios en Israel, en séqueles. Los clientes pagan un anticipo o el precio completo al reservar, y pagan los productos. El dinero llega directamente al negocio.',
          'Es un extra para cualquier plan, también el gratuito: {il.payMonth} al mes, más {il.paySetup} de puesta en marcha, una sola vez. Con una suscripción anual a Lightor Max no hay cuota de puesta en marcha.',
        ],
      },
      {
        q: '¿Qué hace el agente de WhatsApp y cuánto cuesta?',
        a: [
          'Responde a tus clientes en WhatsApp a cualquier hora, desde un número nuevo o el que ya tienes, y según los datos de tu negocio: contesta preguntas, agenda y cancela citas, envía un enlace para cambiarlas y te pasa las consultas. En Israel, en un sitio que cobra, también toma pedidos y envía un enlace de pago. Todas las conversaciones están en tu panel, donde puedes entrar y responder tú.',
          'Es un extra mensual para cualquier plan, también el gratuito: {us.agentMonth} en Estados Unidos, {ca.agentMonth} dólares canadienses en Canadá y {il.agentMonth} en Israel. En Lightor Max está incluido en el precio. Por ahora está disponible solo para negocios de estos tres países, también en Lightor Max.',
          'Lo añades en el panel, desde un navegador o desde la app para Android, y confirmas el número una sola vez desde un navegador, en la ventana de Meta (necesitas una cuenta de Facebook). Se cobra desde el primer día, también durante los 60 días gratis. El extra incluye hasta 1.000 mensajes al mes desde el número; después, el agente vuelve a responder el mes siguiente. Puedes cancelar en cualquier momento, y sigue hasta el final del mes pagado.',
        ],
      },
      {
        q: '¿Puedo conectar mi propio dominio?',
        a: [
          'Sí, con todos los planes de pago y durante los días gratis. Compras y renuevas el dominio en un registrador, no en Lightor, y conectarlo al sitio está incluido en el precio.',
          'Al pasar al plan gratuito la conexión se pausa, y el sitio vuelve a su dirección en lightor.app. Cuando vuelves a un plan de pago el dominio funciona de nuevo, y después de 30 días en pausa hay que conectarlo otra vez.',
        ],
      },
      {
        q: '¿Qué avisos recibo?',
        a: [
          'En todos los planes recibes avisos en la app y por correo, y eliges adónde llega cada tipo. Por WhatsApp, el plan gratuito incluye solo el resumen de la mañana. En los planes de pago te llegan ahí también las consultas del sitio, y la cancelación o el cambio de una cita que empieza en las próximas 24 horas.',
          'Una reserva nueva llega en la app o por correo. En Israel, si el mensaje de WhatsApp no llega, se envía un SMS.',
        ],
      },
      {
        q: '¿Qué hace Lighty en cada plan?',
        a: [
          'En todos los planes Lighty, el asistente de IA de Lightor, crea el sitio, lo edita y responde a tus preguntas, dentro de un mismo presupuesto de uso mensual. Ese presupuesto es el doble en Lightor+, 5 veces mayor en Lightor Pro y 10 veces mayor en Lightor Max.',
          'En todos los planes de pago también responde a los visitantes de tu sitio: contesta según lo que está escrito en él y muestra las horas libres, pero no reserva por ellos. En Lightor Max caben el doble de estos chats. En Lightor Pro escribe hasta 10 borradores de blog al mes, y en Lightor Max hasta 30. Nunca publica por su cuenta: tú lees, corriges y publicas. Si pasas a un plan sin blog, los artículos se guardan ocultos, y vuelven cuando regresas.',
        ],
      },
      {
        q: '¿Hay una app para el teléfono?',
        a: [
          'Sí, para Android y para iPhone, y la descarga es gratis: tu panel en el teléfono, con avisos. Tus clientes no la necesitan. Reservan y te escriben en el propio sitio.',
          'También puedes suscribirte desde la app. En las tiendas de aplicaciones las reservas extra se venden en paquetes de 100, y la suscripción se cambia o se cancela en la propia tienda.',
        ],
        links: ['play', 'appStore'],
      },
    ],
    more: '8 preguntas más',
    ask: '¿No encontraste la respuesta? Escríbenos: ',
    answer: 'Normalmente respondemos en un día laborable.',
  },
  end: { title: 'Tu sitio puede estar en línea hoy', text: 'Sin tarjeta de crédito y sin compromiso.', button: 'Crear mi sitio - gratis' },
  operator: 'EZ Webs opera Lightor.',
};

export default text;
