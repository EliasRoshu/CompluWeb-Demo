/* ==========================================================================
   CompluBrowser — Datos del caso de demostración (PRUEBA)
   Caso único para mostrar a los alumnos cómo funciona el simulador.
   ========================================================================== */

const CASES = {
  PRUEBA: {
    id: "PRUEBA",
    title: "Praga - Viena - Budapest",
    routeCode: "MAD-PRG / BUD-MAD",
    duration: "7 días, 6 noches",
    travelersCount: 2,
    cities: [
      { name: "Praga", country: "República Checa", nights: 2 },
      { name: "Viena", country: "Austria", nights: 2 },
      { name: "Budapest", country: "Hungría", nights: 2 }
    ],
    profile: "Pareja de 26 años (caso de demostración) que quiere recorrer Centroeuropa con presupuesto medio. Prefieren alojamiento privado (apartamento o hotel céntrico), no madrugar demasiado en los vuelos, disfrutar de puestos callejeros y mercados locales, y viajar en tren cómodo entre ciudades en lugar de autobuses largos.",
    preferences: {
      likesEarlyFlight: false,
      preferredIntercityIds: [2, 3],
      likesStreetFood: true,
      likesFineDining: false
    },
    maxBudget: 1500,
    perPersonBudget: 750,
    flights: [
      {
        id: 1,
        depart: "6:30 – 9:20",
        returnTime: "21:30 – 0:25",
        airlines: "Ida: Ryanair · Vuelta: Wizz Air",
        pricePerPerson: 90,
        totalPrice: 180,
        inconveniences: ["Madrugón extremo (6:30)", "Llegada de madrugada (0:25)", "Low-cost sin maleta"]
      },
      {
        id: 2,
        depart: "11:00 – 13:50",
        returnTime: "18:10 – 21:05",
        airlines: "Ida: Iberia · Vuelta: Austrian Airlines",
        pricePerPerson: 110,
        totalPrice: 220,
        inconveniences: ["Horarios equilibrados"]
      },
      {
        id: 3,
        depart: "15:15 – 18:05",
        returnTime: "16:00 – 18:55",
        airlines: "Ida: Czech Airlines · Vuelta: Iberia",
        pricePerPerson: 125,
        totalPrice: 250,
        inconveniences: ["Llegas por la tarde el primer día", "Precio más alto"]
      }
    ],
    accommodations: [
      {
        id: 1,
        category: "Hosteles (habitación compartida)",
        details: [
          { city: "Praga", desc: "Hostel Downtown Prague (literas compartidas)" },
          { city: "Viena", desc: "Wombat's City Hostel Vienna" },
          { city: "Budapest", desc: "Maverick City Lodge" }
        ],
        pricePerPerson: 150,
        totalPrice: 300,
        fitsProfile: false,
        tag: "Sin privacidad (habitación compartida)"
      },
      {
        id: 2,
        category: "Apartamentos (Airbnb / Booking)",
        details: [
          { city: "Praga", desc: "Apartamento céntrico, 1 dormitorio, 1 cama doble, 1 baño" },
          { city: "Viena", desc: "Estudio junto al metro, 1 dormitorio, 1 baño" },
          { city: "Budapest", desc: "Apartamento en el centro, 1 dormitorio, 1 baño" }
        ],
        pricePerPerson: 240,
        totalPrice: 480,
        fitsProfile: true,
        tag: "Privacidad y buena relación calidad-precio"
      },
      {
        id: 3,
        category: "Hoteles 3★ céntricos con desayuno",
        details: [
          { city: "Praga", desc: "Hotel Salvator Prague" },
          { city: "Viena", desc: "Motel One Wien-Staatsoper" },
          { city: "Budapest", desc: "Hotel Memories OldTown" }
        ],
        pricePerPerson: 290,
        totalPrice: 580,
        fitsProfile: true,
        tag: "Máxima comodidad y desayuno incluido"
      }
    ],
    intercity: [
      {
        id: 1,
        legs: [
          { route: "Praga → Viena", mode: "Autobús FlixBus (4h 30m)" },
          { route: "Viena → Budapest", mode: "Autobús FlixBus (3h 15m)" }
        ],
        pricePerPerson: 25,
        totalPrice: 50
      },
      {
        id: 2,
        legs: [
          { route: "Praga → Viena", mode: "Tren RegioJet (4h)" },
          { route: "Viena → Budapest", mode: "Autobús RegioJet (2h 50m)" }
        ],
        pricePerPerson: 45,
        totalPrice: 90
      },
      {
        id: 3,
        legs: [
          { route: "Praga → Viena", mode: "Tren Railjet ÖBB (4h)" },
          { route: "Viena → Budapest", mode: "Tren EuroCity (2h 35m)" }
        ],
        pricePerPerson: 65,
        totalPrice: 130
      }
    ],
    foodOptions: [
      { id: 1, title: "Compra básica de supermercado", desc: "Arroz blanco y macarrones con tomate para cocinar toda la semana.", price: 60, type: "super" },
      { id: 2, title: "Puestos callejeros y mercados locales", desc: "Trdelník, salchichas vienesas, lángos y comida rápida típica en mercados.", price: 140, type: "street" },
      { id: 3, title: "Restaurantes gastronómicos", desc: "Cenas formales con menú degustación y servicio de mesa en las tres capitales.", price: 280, type: "fine" }
    ],
    activities: [
      {
        city: "Praga",
        options: [
          { id: "pr1", name: "Castillo de Praga y Callejón del Oro", price: 40 },
          { id: "pr2", name: "Torre del Reloj Astronómico", price: 30 },
          { id: "pr3", name: "Crucero con cena por el río Moldava", price: 90 }
        ]
      },
      {
        city: "Viena",
        options: [
          { id: "vi1", name: "Palacio de Schönbrunn", price: 50 },
          { id: "vi2", name: "Museo Belvedere", price: 36 },
          { id: "vi3", name: "Ópera Estatal de Viena (entradas VIP)", price: 110 }
        ]
      },
      {
        city: "Budapest",
        options: [
          { id: "bu1", name: "Balneario Széchenyi", price: 60 },
          { id: "bu2", name: "Parlamento de Budapest", price: 34 },
          { id: "bu3", name: "Bastión de los Pescadores", price: 24 }
        ]
      }
    ],
    publicTransportCost: 80,
    incident: {
      title: "CONTRATIEMPO DE PRUEBA (SIMULACIÓN)",
      description: "Una incidencia eléctrica en la línea ferroviaria entre Viena y Budapest cancela vuestro trayecto el día del traslado. Tenéis que contratar un transporte alternativo ese mismo día para no perder la noche de alojamiento en Budapest, con un coste de 90€ entre los dos. ¿Cómo lo vais a solucionar?",
      quiz: [
        {
          text: "Utilizar el colchón de seguridad del 10% (150€) para pagar un autobús directo de última hora por 90€ y llegar ese mismo día a Budapest.",
          cost: 90,
          isCorrect: true,
          feedback: "¡Correcto! Para esto sirve reservar el colchón obligatorio del 10% (150€): cubrís los 90€ al instante sin superar el presupuesto máximo."
        },
        {
          text: "Contratar un chófer privado en coche de lujo hasta Budapest por 320€.",
          cost: 320,
          isCorrect: false,
          feedback: "Gasto desproporcionado que supera ampliamente el colchón de seguridad de 150€."
        },
        {
          text: "Quedarse una noche extra en Viena pagando otro hotel de urgencia (220€) y perder la primera noche en Budapest.",
          cost: 220,
          isCorrect: false,
          feedback: "Además de perder la noche ya pagada en Budapest, gastáis más que con el transporte alternativo."
        }
      ]
    }
  }
};
