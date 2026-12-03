/* ==========================================================================
   CompluBrowser — Datos del caso de demostración (PRUEBA)
   Caso único y divertido para enseñar en clase cómo funciona el simulador.
   ========================================================================== */

const CASES = {
  PRUEBA: {
    id: "PRUEBA",
    title: "Ámsterdam - Berlín - Praga (Operación Post-TFG)",
    routeCode: "MAD-AMS / PRG-MAD",
    duration: "7 días, 6 noches",
    travelersCount: 3,
    cities: [
      { name: "Ámsterdam", country: "Países Bajos", nights: 2 },
      { name: "Berlín", country: "Alemania", nights: 2 },
      { name: "Praga", country: "República Checa", nights: 2 }
    ],
    profile: "Trío calavera de 3 compañeros de piso de la UCM que acaban de entregar el TFG y se van de celebración. Tienen alma de festival pero presupuesto de becario: buscan hosteles con ambiente (nada de hoteles pijos de 4 estrellas), no les importa madrugar a las 6 de la mañana si el vuelo es barato, les encanta comer en puestos callejeros (currywurst, patatas fritas, kebabs) y pasan de restaurantes de etiqueta. Eso sí: después de sobrevivir a la biblioteca, se niegan a pasar 12 horas encerrados en un autobús nocturno si hay tren disponible.",
    preferences: {
      likesEarlyFlight: true,
      preferredIntercityIds: [2, 3],
      likesStreetFood: true,
      likesFineDining: false
    },
    maxBudget: 1800,
    perPersonBudget: 600,
    flights: [
      {
        id: 1,
        depart: "6:15 – 8:50",
        returnTime: "22:00 – 0:45",
        airlines: "Ida: Ryanair · Vuelta: Wizz Air",
        pricePerPerson: 90,
        totalPrice: 270,
        inconveniences: ["Madrugón nivel examen de las 8:30", "Asiento en el centro sin reclinar entre bebés llorando", "Solo una mísera mochila tamaño estuche debajo del asiento"]
      },
      {
        id: 2,
        depart: "11:20 – 13:55",
        returnTime: "18:15 – 21:00",
        airlines: "Ida: KLM · Vuelta: Iberia",
        pricePerPerson: 120,
        totalPrice: 360,
        inconveniences: ["Horarios de persona normal", "Incluye equipaje de mano"]
      },
      {
        id: 3,
        depart: "15:40 – 18:15",
        returnTime: "16:00 – 18:45",
        airlines: "Ida y vuelta en el jet privado del bicho",
        pricePerPerson: 3000,
        totalPrice: 9000,
        inconveniences: ["Realmente sales cuando quieras", "Es el jet del bicho", "Puede que conozcas a Georgina"]
      }
    ],
    accommodations: [
      {
        id: 1,
        category: "Hosteles (habitación triple con ambiente)",
        details: [
          { city: "Ámsterdam", desc: "Generator Amsterdam (en un antiguo edificio universitario)" },
          { city: "Berlín", desc: "The Circus Hostel (con microcervecería propia)" },
          { city: "Praga", desc: "Czech Inn (futbolín gratis y noche de karaoke)" }
        ],
        pricePerPerson: 180,
        totalPrice: 540,
        fitsProfile: true,
        tag: "Ideal para celebrar el TFG con ambiente joven"
      },
      {
        id: 2,
        category: "Apartamentos (Airbnb / Booking)",
        details: [
          { city: "Ámsterdam", desc: "Piso compartido cerca del canal, 2 dormitorios, 1 baño" },
          { city: "Berlín", desc: "Loft en Kreuzberg, 1 dormitorio y sofá cama, 1 baño" },
          { city: "Praga", desc: "Apartamento en Žižkov, 2 dormitorios, 1 baño" }
        ],
        pricePerPerson: 210,
        totalPrice: 630,
        fitsProfile: true,
        tag: "Cocina propia y cero vecinos quejosos"
      },
      {
        id: 3,
        category: "Hoteles 4★ de lujo",
        details: [
          { city: "Ámsterdam", desc: "NH Collection Amsterdam Barbizon Palace" },
          { city: "Berlín", desc: "Hotel Adlon Kempinski (ala clásica)" },
          { city: "Praga", desc: "Grandior Hotel Prague" }
        ],
        pricePerPerson: 280,
        totalPrice: 840,
        fitsProfile: false,
        tag: "Decides que se peguen el lujazo de sus vidas, solo se vive una vez. (Tienes que pedir prestado a cofidis)"
      }
    ],
    intercity: [
      {
        id: 1,
        legs: [
          { route: "Ámsterdam → Berlín", mode: "Autobús nocturno FlixBus (11h 30m, parada en gasolinera)" },
          { route: "Berlín → Praga", mode: "Autobús FlixBus (5h)" }
        ],
        pricePerPerson: 30,
        totalPrice: 90
      },
      {
        id: 2,
        legs: [
          { route: "Ámsterdam → Berlín", mode: "Tren Intercity DB (6h 20m)" },
          { route: "Berlín → Praga", mode: "Autobús RegioJet con café gratis, si, como lo escuchas. (6h 30m)" }
        ],
        pricePerPerson: 50,
        totalPrice: 150
      },
      {
        id: 3,
        legs: [
          { route: "Ámsterdam → Berlín", mode: "Tren directo ICE (Alta Velocidad) (5h 50m)" },
          { route: "Berlín → Praga", mode: "Tren EuroCity panorámico junto al Elba (4h 10m)" }
        ],
        pricePerPerson: 70,
        totalPrice: 210
      }
    ],
    foodOptions: [
      { id: 1, title: "Dieta de época de exámenes (Otra vez)", desc: "Tuppers de arroz blanco y macarrones con tomate de bote. Prohibido repetir comida. Te quema las neuronas.", price: 75, type: "super" },
      { id: 2, title: "Ruta de street food épica", desc: "Patatas fritas holandesas, döner y currywurst en Berlín, y trdelník con queso frito en Praga.", price: 180, type: "street" },
      { id: 3, title: "Restaurantes con estrella Michelin", desc: "Menú degustación de 9 platos con maridaje (y porciones microscópicas).", price: 467, type: "fine" }
    ],
    activities: [
      {
        city: "Ámsterdam",
        options: [
          { id: "am1", name: "Crucero fiestero por los canales", price: 45 },
          { id: "am2", name: "Heineken Experience, con cerveza ilimitada", price: 67 },
          { id: "am3", name: "Museo Van Gogh", price: 66 }
        ]
      },
      {
        city: "Berlín",
        options: [
          { id: "be1", name: "Fiestón tremendo el ultimo día, terminais sin saber donde estáis pero por arte de magia habéis aprendido alemán", price: 45 },
          { id: "be2", name: "Jugar los 3 al Clash Royale en un banco (Os gastais los datos del roaming y tenéis que comprar más)", price: 20 },
          { id: "be3", name: "Museo de la RDA (DDR Museum)", price: 67 }
        ]
      },
      {
        city: "Praga",
        options: [
          { id: "pg1", name: "Castillo de Praga y Callejón del Oro", price: 54 },
          { id: "pg2", name: "Tour nocturno de leyendas y cervecerías", price: 67 },
          { id: "pg3", name: "Museo de la Alquimia y Reloj Astronómico", price: 36 }
        ]
      }
    ],
    publicTransportCost: 90,
    incident: {
      title: "CONTRATIEMPO DE ÚLTIMA HORA: EL DRAMA DEL VIAJE",
      description: "Justo el día del traslado entre Berlín y Praga, uno de los tres se queda dormido en la bañera del hostel (se durmió ahi por que estaba fría y tenia calor) y perdéis el tren reservado. El siguiente tren directo del mismo día cuesta 135€ entre los tres (45€ cada uno). Tenéis que llegar a Praga hoy para no perder la noche de alojamiento. ¿Cómo lo vais a solucionar?",
      quiz: [
        {
          text: "Tirar del colchón de seguridad del 10% (180€) para pagar los 135€ de los nuevos billetes y obligar al dormilón a invitar a la primera ronda en Praga, ademas de vacilarle el resto del viaje..",
          cost: 135,
          isCorrect: true,
          feedback: "¡Correcto! Para esto existe el colchón del 10% (180€): cubrís los 135€ al instante sin descuadrar el presupuesto y salváis la noche en Praga."
        },
        {
          text: "Alquilar un patinete eléctrico para cada uno y hacer los 350 km por la autopista alemana hasta Praga, sin límite de velocidad.",
          cost: 300,
          isCorrect: false,
          feedback: "La policía alemana os para en el kilómetro 4: multa, grúa y acabáis pagando un traslado de urgencia mucho más caro."
        },
        {
          text: "Quedarse en Berlín otra noche pagando otro hostel de última hora (150€) y comprar vuelos caros al día siguiente.",
          cost: 290,
          isCorrect: false,
          feedback: "Perdéis la noche ya pagada en Praga y el gasto total se dispara por encima del colchón de seguridad."
        }
      ]
    }
  }
};
