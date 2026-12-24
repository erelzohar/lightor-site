import type { PricingText } from '../types';

const text: PricingText = {
  seo: {
    title: 'Precios de Lightor: gratis, Lightor+ y Lightor Pro',
    description:
      'Cuánto cuesta Lightor: un plan gratis para siempre, Lightor+ por {us.plusMonth} al mes y Lightor Pro por {us.proMonth} al mes, con 60 días gratis. Qué incluye cada plan y sus límites.',
  },
  h1: ['Empieza gratis,', 'cambia de plan cuando lo necesites'],
  lead: '60 días de Lightor+ de regalo. Sin tarjeta de crédito.',
  billing: { label: 'Pago mensual o anual', month: 'Mensual', year: 'Anual, 12 meses al precio de 10' },
  per: { month: 'al mes', year: 'al año' },
  cad: 'en dólares canadienses',
  plans: {
    free: {
      name: 'Gratis',
      note: 'para siempre',
      points: [
        'Un sitio completo, listo en un minuto',
        'Hasta 15 reservas y 15 consultas al mes',
        '5 productos, cada uno con su página',
        'Una confirmación para cada reserva',
        'Tu propia dirección en lightor.app',
      ],
      button: 'Crear mi sitio',
    },
    plus: {
      name: 'Lightor+',
      tag: '60 días gratis',
      note: 'Para un sitio que trabaja todos los días',
      points: [
        'Hasta 200 reservas y 200 consultas',
        'Tu propio dominio',
        'Un recordatorio la mañana de la cita',
        'Lighty responde a tus visitantes',
        '15 productos, servicios ilimitados',
        'Sin la insignia de Lightor',
      ],
      button: 'Empezar 60 días gratis',
    },
    pro: {
      name: 'Lightor Pro',
      short: 'Pro',
      note: 'Para una agenda llena y una tienda grande',
      points: ['500 reservas, consultas ilimitadas', '100 productos', 'Un blog, con borradores de Lighty', 'Un segundo recordatorio una hora antes', '40 imágenes con IA al mes'],
      button: 'Elegir Pro',
    },
  },
  signup: 'Todos los planes empiezan con el mismo registro gratis. A Pro se pasa después, en la configuración de la cuenta.',
  account: '¿Ya tienes un sitio? Abrir la configuración de la cuenta',
  addons: [
    {
      id: 'payments',
      title: 'Pagos en el sitio',
      text: 'Un anticipo o el precio completo al reservar, y el pago de productos. El dinero te llega directamente.',
      price: '{il.payMonth} al mes',
      scope: 'Con cualquier plan, también el gratuito',
      setup: 'más {il.paySetup} de puesta en marcha, una sola vez',
      where: 'Por ahora, para negocios en Israel, en séqueles',
    },
  ],
  table: {
    title: 'Qué incluye cada plan',
    feature: 'Función',
    yes: 'Incluido',
    no: 'No incluido',
    groups: [
      {
        name: 'Reservas y consultas',
        rows: [
          { label: 'Reservas al mes', cells: { free: '15', plus: '200', pro: '500' } },
          { label: 'Consultas desde el sitio al mes', cells: { free: '15', plus: '200', pro: 'Ilimitadas' } },
          { label: 'Servicios en el menú', cells: { free: '3', plus: 'Ilimitados', pro: 'Ilimitados' } },
          { label: 'Confirmación de la reserva al cliente', cells: { free: true, plus: true, pro: true } },
          { label: 'Recordatorio la mañana de la cita', cells: { free: false, plus: true, pro: true } },
          { label: 'Recordatorio una hora antes', cells: { free: false, plus: false, pro: true } },
          { label: 'Tus avisos en la app y por correo', cells: { free: true, plus: true, pro: true } },
          { label: 'Tus avisos por WhatsApp', cells: { free: 'Resumen de la mañana', plus: true, pro: true } },
          { label: 'Historial visible', cells: { free: '2 meses', plus: '1 año', pro: '2 años' } },
          { label: 'Análisis y exportación de clientes', cells: { free: false, plus: true, pro: true } },
        ],
      },
      {
        name: 'El sitio',
        rows: [
          { label: 'Un sitio creado con IA', cells: { free: true, plus: true, pro: true } },
          { label: 'Productos, cada uno con su página', cells: { free: '5', plus: '15', pro: '100' } },
          { label: 'Tu propio dominio', cells: { free: false, plus: true, pro: true } },
          { label: 'Un blog en el sitio', cells: { free: false, plus: false, pro: true } },
          { label: 'Insignia "Built with Lightor"', cells: { free: 'Visible', plus: 'Ninguna', pro: 'Ninguna' } },
        ],
      },
      {
        name: 'Lighty y soporte',
        rows: [
          { label: 'Sitios rehechos con IA al mes', cells: { free: '3', plus: '20', pro: '20' } },
          { label: 'Imágenes con IA al mes', cells: { free: '5', plus: '10', pro: '40' } },
          { label: 'Editar y hablar con Lighty', cells: { free: 'Básico', plus: 'El doble', pro: '5 veces más' } },
          { label: 'Modelo de IA', cells: { free: 'Básico', plus: 'Más avanzado', pro: 'Más avanzado' } },
          { label: 'Lighty responde a tus visitantes', cells: { free: false, plus: true, pro: true } },
          { label: 'Borradores de blog al mes', cells: { free: false, plus: false, pro: '10' } },
          { label: 'Soporte prioritario', cells: { free: false, plus: true, pro: true } },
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
        q: '¿Cuánto cuestan Lightor+ y Lightor Pro?',
        a: [
          'Lightor+ cuesta {us.plusMonth} al mes o {us.plusYear} al año, y Lightor Pro {us.proMonth} al mes o {us.proYear} al año, en dólares estadounidenses. En los dos, un año cuesta lo mismo que 10 meses.',
          'Dos países tienen precios propios. En Canadá: {ca.plusMonth} y {ca.proMonth} dólares canadienses al mes ({ca.plusYear} y {ca.proYear} al año). En Israel: {il.plusMonth} y {il.proMonth} al mes ({il.plusYear} y {il.proYear} al año). El precio final, con los impuestos que correspondan, aparece en la página de pago antes de confirmar.',
        ],
      },
      {
        q: '¿Cómo funcionan los 60 días gratis de Lightor+?',
        a: [
          'El registro no pide teléfono ni tarjeta de crédito, y la cuenta se abre en el plan gratuito. Los 60 días empiezan el día en que confirmas un número de teléfono con un código de 6 cifras. Incluyen todo lo de Lightor+, hasta 200 reservas en cada período de 30 días.',
          'Puedes suscribirte en cualquier momento. En Lightor+ el primer cobro llega solo cuando terminan los 60 días, y te lo recordamos una semana antes. Pasar a Lightor Pro durante esos días se paga al momento, abre todo Pro al momento y termina los días gratis que quedan. Si te suscribes después de los 60 días, el cobro es inmediato.',
          'Si no te suscribes, la cuenta pasa al plan gratuito al terminar los 60 días, y tu sitio sigue en línea. Hay un solo período gratis por teléfono, correo o cuenta de Google, Apple o Facebook. Durante esos días tus avisos llegan en la app y por correo, no por WhatsApp.',
        ],
      },
      {
        q: '¿Qué pasa cuando llego a un límite?',
        a: [
          'Tu sitio sigue en línea en todos los planes. Solo cambia la forma de contactarte, hasta el mes siguiente.',
          'En el plan gratuito, después de 15 reservas o 15 consultas el sitio muestra en su lugar botones de llamada y WhatsApp. En Lightor+ las reservas se cierran al llegar a 200 y, después de 200 consultas, el formulario deja paso a los botones de llamada y WhatsApp. En Lightor Pro las reservas se cierran al llegar a 500, salvo que actives las reservas extra de pago.',
          'Cuenta cada reserva, aunque luego se cancele o la hayas hecho tú, y también cada asistente a una clase. El total aparece en la configuración de la cuenta, junto a la suscripción. Los productos que pasan del número del plan se guardan ocultos, y vuelven con un plan que los incluya. El historial más antiguo también se oculta, y vuelve con un plan superior. Pasados 2 años se borra, y tus clientes se quedan.',
        ],
      },
      {
        q: '¿Cuánto cuestan las reservas por encima de 500 en Lightor Pro?',
        a: [
          '{us.cents} centavos de dólar cada una, {ca.cents} centavos canadienses en Canadá y {il.extra} en Israel, y solo si activas "Cobro automático de reservas extra" en la configuración de la cuenta. Viene desactivado, y entonces no se cobra nada extra y el sitio deja de recibir reservas al llegar a 500, hasta el mes siguiente.',
          'Se cobran al final de cada mes de la suscripción. Un importe menor de {us.floor} ({ca.floor} dólares canadienses en Canadá, {il.floor} en Israel) pasa al mes siguiente. Lightor+ no tiene reservas extra de pago: si necesitas más de 200, pasas a Pro.',
        ],
      },
      {
        q: '¿Puedo cambiar de plan?',
        a: [
          'Sí, en la configuración de la cuenta, y el cambio es inmediato. Al pasar a Lightor Pro pagas en el momento la parte proporcional de la diferencia hasta el final del período. Al pasar a Lightor+, lo que queda del período se descuenta del siguiente cobro. En un período que ya tiene 200 reservas o más, solo puedes pasar a Lightor+ a partir del siguiente.',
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
        q: '¿Mi sitio puede cobrar?',
        a: [
          'Sí, por ahora para negocios en Israel, en séqueles. Los clientes pagan un anticipo o el precio completo al reservar, y pagan los productos. El dinero llega directamente al negocio.',
          'Es un extra para cualquier plan, también el gratuito: {il.payMonth} al mes, más {il.paySetup} de puesta en marcha, una sola vez.',
        ],
      },
      {
        q: '¿Puedo conectar mi propio dominio?',
        a: [
          'Sí, con Lightor+, con Lightor Pro y durante los días gratis. Compras y renuevas el dominio en un registrador, no en Lightor, y conectarlo al sitio está incluido en el precio.',
          'Al pasar al plan gratuito la conexión se pausa, y el sitio vuelve a su dirección en lightor.app. Cuando vuelves a un plan de pago el dominio funciona de nuevo, y después de 30 días en pausa hay que conectarlo otra vez.',
        ],
      },
      {
        q: '¿Qué avisos recibo?',
        a: [
          'En todos los planes recibes avisos en la app y por correo, y eliges adónde llega cada tipo. Por WhatsApp, el plan gratuito incluye solo el resumen de la mañana. En Lightor+ y Lightor Pro te llegan ahí también las consultas del sitio, y la cancelación o el cambio de una cita que empieza en las próximas 24 horas.',
          'Una reserva nueva llega en la app o por correo. En Israel, si el mensaje de WhatsApp no llega, se envía un SMS.',
        ],
      },
      {
        q: '¿Qué hace Lighty en cada plan?',
        a: [
          'En todos los planes Lighty, el asistente de IA de Lightor, crea el sitio, lo edita y responde a tus preguntas, dentro de un mismo presupuesto de uso mensual. Ese presupuesto es el doble en Lightor+ y 5 veces mayor en Lightor Pro.',
          'En los dos planes de pago también responde a los visitantes de tu sitio: contesta según lo que está escrito en él y muestra las horas libres, pero no reserva por ellos. En Lightor Pro escribe hasta 10 borradores de blog al mes. Nunca publica por su cuenta: tú lees, corriges y publicas. Si dejas Lightor Pro, los artículos se guardan ocultos, y vuelven cuando regresas.',
        ],
      },
      {
        q: '¿Hay una app para el teléfono?',
        a: [
          'Sí, para Android y para iPhone, y la descarga es gratis: tu panel en el teléfono, con avisos. Tus clientes no la necesitan. Reservan y te escriben en el propio sitio.',
          'También puedes suscribirte desde la app. En las tiendas de aplicaciones los planes cuestan más que aquí, las reservas extra se venden en paquetes de 100, y la suscripción se cambia o se cancela en la propia tienda.',
        ],
        links: ['play', 'appStore'],
      },
    ],
  },
  end: { title: 'Tu sitio puede estar en línea hoy', text: 'Sin tarjeta de crédito y sin compromiso.', button: 'Crear mi sitio - gratis' },
  operator: 'EZ Webs opera Lightor.',
};

export default text;
