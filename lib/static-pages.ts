export type StaticPageContent = {
  eyebrow: string;
  title: string;
  description: string;
  steps?: Array<{ title: string; text: string }>;
  sections?: Array<{ title: string; items: string[] }>;
  table?: {
    title: string;
    description: string;
    headers: string[];
    rows: string[][];
  };
  faq?: Array<{ question: string; answer: string }>;
  note?: {
    title: string;
    text: string;
  };
};

export const infoPages: Record<string, StaticPageContent> = {
  "como-comprar": {
    eyebrow: "Información",
    title: "¿Cómo comprar?",
    description: "Un proceso simple, directo y pensado para que cierres tu compra sin fricción.",
    steps: [
      {
        title: "Elegís tus botines",
        text: "Explorás el catálogo, filtrás por tipo de cancha y elegís el modelo que querés jugar."
      },
      {
        title: "Agregás al carrito",
        text: "Seleccionás tu talle y armás el pedido con todos los pares que necesitás."
      },
      {
        title: "Te contactás por WhatsApp",
        text: "El carrito prepara el mensaje con tu pedido para que podamos confirmar disponibilidad."
      },
      {
        title: "Coordinamos pago y envío",
        text: "Definimos el medio de pago, datos de entrega y fecha estimada antes de despachar."
      }
    ],
    note: {
      title: "Compra asistida",
      text: "VANTA prioriza la compra conversacional: elegís, consultás y cerrás con atención personalizada."
    }
  },
  envios: {
    eyebrow: "Información",
    title: "Envíos",
    description: "Coordinamos cada entrega para que el pedido llegue claro, cuidado y con seguimiento.",
    sections: [
      {
        title: "Cobertura",
        items: ["Envíos a CABA, GBA e interior del país.", "Opciones de retiro o entrega según zona.", "Confirmación previa de dirección y datos de contacto."]
      },
      {
        title: "Tiempos estimados",
        items: ["CABA y GBA: coordinación según disponibilidad.", "Interior: tiempos sujetos al operador logístico.", "Siempre avisamos antes de preparar el despacho."]
      },
      {
        title: "Seguimiento",
        items: ["Compartimos comprobante o referencia de envío cuando corresponde.", "El seguimiento se conversa por WhatsApp para evitar dudas."]
      }
    ]
  },
  "medios-de-pago": {
    eyebrow: "Información",
    title: "Medios de pago",
    description: "Opciones simples para resolver tu compra de manera clara y segura.",
    sections: [
      {
        title: "Opciones disponibles",
        items: ["Transferencia bancaria.", "Mercado Pago.", "Efectivo en entregas o retiros coordinados."]
      },
      {
        title: "Confirmación",
        items: ["El pago se coordina por WhatsApp antes de confirmar el pedido.", "No se realizan cobros automáticos desde esta web.", "Compartimos instrucciones finales según el método elegido."]
      }
    ],
    note: {
      title: "Sitio ilustrativo",
      text: "La web muestra productos y flujo de compra, pero no procesa pagos reales de forma automática."
    }
  },
  "preguntas-frecuentes": {
    eyebrow: "Información",
    title: "Preguntas frecuentes",
    description: "Respuestas rápidas para comprar con confianza y elegir mejor tu próximo par.",
    faq: [
      {
        question: "¿Hacen envíos?",
        answer: "Sí. Coordinamos envíos a CABA, GBA e interior del país según disponibilidad y zona de entrega."
      },
      {
        question: "¿Cómo pago?",
        answer: "Podés coordinar el pago por transferencia, Mercado Pago o efectivo según el tipo de entrega."
      },
      {
        question: "¿Los productos tienen cambio?",
        answer: "Sí, los cambios se revisan caso por caso. El producto debe estar sin uso, con su estado original y dentro del plazo informado al comprar."
      },
      {
        question: "¿Cuánto tarda el envío?",
        answer: "Depende de la zona y del operador logístico. Te confirmamos una estimación antes de cerrar la compra."
      },
      {
        question: "¿Cómo sé mi talle?",
        answer: "Podés usar la guía de talles como referencia y escribirnos si estás entre dos medidas. Te ayudamos a elegir."
      }
    ]
  },
  "guia-de-talles": {
    eyebrow: "Información",
    title: "Guía de talles",
    description: "Una referencia clara para elegir botines con mejor calce y menos dudas.",
    table: {
      title: "Equivalencias orientativas",
      description: "Los talles pueden variar levemente según marca y modelo. Si estás entre dos talles, consultanos antes de cerrar la compra.",
      headers: ["AR", "US", "EU", "Pie aprox."],
      rows: [
        ["38", "6", "38", "24 cm"],
        ["39", "6.5", "39", "24.5 cm"],
        ["40", "7.5", "40", "25.5 cm"],
        ["41", "8.5", "41", "26 cm"],
        ["42", "9", "42", "27 cm"],
        ["43", "10", "43", "27.5 cm"],
        ["44", "10.5", "44", "28.5 cm"]
      ]
    },
    sections: [
      {
        title: "Cómo medir",
        items: ["Apoyá el pie sobre una hoja contra una pared.", "Marcá la punta del dedo más largo.", "Medí desde el talón hasta la marca y compará con la tabla."]
      },
      {
        title: "Consejo VANTA",
        items: ["Para botines de fútbol, buscá ajuste firme sin dolor.", "Si usás medias gruesas o plantillas, contemplá ese espacio.", "Cada marca puede calzar distinto: Nike, Adidas y Puma no siempre coinciden."]
      }
    ]
  }
};

export const legalPages: Record<string, StaticPageContent> = {
  "terminos-y-condiciones": {
    eyebrow: "Legal",
    title: "Términos y condiciones",
    description: "Condiciones generales de uso y compra asistida dentro del ecommerce VANTA.",
    sections: [
      {
        title: "Uso del sitio",
        items: ["El contenido publicado tiene finalidad comercial e informativa.", "La disponibilidad, precios y talles pueden variar hasta la confirmación por WhatsApp.", "El usuario se compromete a brindar datos correctos para coordinar la operación."]
      },
      {
        title: "Compra",
        items: ["La compra se confirma únicamente cuando VANTA valida stock, pago y entrega.", "Esta web no realiza cobros reales ni procesos automáticos de compra.", "Los términos finales se informan durante la coordinación del pedido."]
      }
    ]
  },
  "terminos-legales": {
    eyebrow: "Legal",
    title: "Términos legales",
    description: "Información base sobre el alcance del sitio, sus contenidos y el uso responsable de la plataforma.",
    sections: [
      {
        title: "Alcance",
        items: ["VANTA opera como marca de venta asistida de botines y artículos vinculados.", "Las imágenes, nombres de marcas y referencias se utilizan para identificar productos disponibles.", "El sitio puede actualizar contenido, precios y condiciones sin aviso previo."]
      },
      {
        title: "Responsabilidad",
        items: ["La información se publica con criterio comercial y puede requerir confirmación manual.", "Las condiciones particulares de cada pedido se acuerdan antes del cierre de compra."]
      }
    ]
  },
  "politica-de-privacidad": {
    eyebrow: "Legal",
    title: "Política de privacidad",
    description: "Cómo cuidamos los datos que compartís al consultar o comprar en VANTA.",
    sections: [
      {
        title: "Datos que podemos solicitar",
        items: ["Nombre y apellido.", "Teléfono o contacto de WhatsApp.", "Dirección o zona de entrega.", "Información necesaria para coordinar pago y envío."]
      },
      {
        title: "Uso de la información",
        items: ["Usamos tus datos para responder consultas, preparar pedidos y coordinar entregas.", "No vendemos tus datos a terceros.", "Solo compartimos información necesaria con operadores logísticos o medios vinculados a la operación."]
      },
      {
        title: "Seguridad",
        items: ["Mantenemos un criterio de mínima información necesaria.", "Podés pedir corrección o eliminación de tus datos de contacto escribiendo por WhatsApp."]
      }
    ]
  },
  "politica-de-cambios": {
    eyebrow: "Legal",
    title: "Política de cambios",
    description: "Condiciones claras para solicitar cambios de talle o producto.",
    sections: [
      {
        title: "Condiciones",
        items: ["El producto debe estar sin uso, limpio y en su estado original.", "Debe conservar etiquetas, caja o empaque cuando corresponda.", "El cambio queda sujeto a stock disponible."]
      },
      {
        title: "Proceso",
        items: ["Escribinos por WhatsApp indicando número de pedido o detalle de compra.", "Revisamos el caso y confirmamos opciones disponibles.", "Los costos logísticos se informan antes de avanzar."]
      }
    ]
  },
  "politica-de-reembolsos": {
    eyebrow: "Legal",
    title: "Política de reembolsos",
    description: "Criterios base para analizar devoluciones o reintegros.",
    sections: [
      {
        title: "Evaluación",
        items: ["Cada solicitud se analiza según estado del producto, motivo y momento del reclamo.", "No se aceptan devoluciones de productos usados o dañados por uso.", "Si hubo error de preparación o disponibilidad, buscamos una solución prioritaria."]
      },
      {
        title: "Reintegro",
        items: ["Cuando corresponde, el reintegro se realiza por el mismo medio acordado o por transferencia.", "Los plazos pueden variar según entidad de pago.", "La confirmación se informa siempre por WhatsApp."]
      }
    ]
  }
};
