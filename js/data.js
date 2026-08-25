/**
 * Datos del Menú y Configuración - Tu Carretilla Favorita
 */

const RESTAURANT_DATA = {
    name: "Tu Carretilla Favorita",
    slogan: "El auténtico sabor callejero llevado al nivel gourmet 🔥",
    phone: "+51987654321", // Reemplazar con el número real de WhatsApp
    whatsappFormatted: "51987654321",
    currency: "S/",
    address: "Av. Las Brasas 450 - Cruce con Av. El Sabor, Lima, Perú",
    schedule: {
        days: "Martes a Domingo",
        openHour: 17, // 5:00 PM (17:00)
        closeHour: 23, // 11:30 PM (23:30)
        closeMinute: 30,
        closedDays: [1] // 1 = Lunes
    },
    deliveryZones: [
        { id: "zona1", name: "Zona Centro / Cercano (Hasta 3 km)", price: 4.00, time: "20 - 30 min" },
        { id: "zona2", name: "Zona Media (3 a 6 km)", price: 6.50, time: "30 - 45 min" },
        { id: "zona3", name: "Zona Extendida (6 a 10 km)", price: 9.00, time: "40 - 55 min" },
        { id: "retiro", name: "🏪 Retiro en Local (Sin costo)", price: 0.00, time: "15 - 20 min" }
    ],
    cremasDisponibles: [
        { id: "aji-pollero", name: "Ají Pollero Tradicional (Picante sabroso)", default: true },
        { id: "tartara", name: "Tártara de la Casa con cebollita china", default: true },
        { id: "mayo-artesanal", name: "Mayonesa Artesanal al Limón", default: true },
        { id: "rocoto-carretillero", name: "Rocoto Carretillero (Bien picante)", default: false },
        { id: "huancaina", name: "Huancaína cremosa", default: false },
        { id: "ocopa", name: "Ocopa arequipeña con huacatay", default: false },
        { id: "mostaza-dulce", name: "Mostaza especiada", default: false }
    ],
    categories: [
        { id: "todos", name: "Todos", icon: "✨" },
        { id: "anticuchos", name: "Anticuchos & Brasas", icon: "🍢" },
        { id: "salchipapas", name: "Salchipapas & Burgers", icon: "🍟" },
        { id: "broaster", name: "Broaster & Alitas", icon: "🍗" },
        { id: "dulces", name: "Postres & Picarones", icon: "🍯" },
        { id: "bebidas", name: "Bebidas & Emolientes", icon: "🍹" }
    ],
    combosFlash: [
        {
            id: "combo-duo-bravo",
            title: "Combo Dúo Bravo 🔥",
            subtitle: "2 Porciones de Anticuchos + 1 Salchipapa Clásica + 1 Jarra Chicha Morada (1L)",
            price: 54.00,
            originalPrice: 65.00,
            badge: "AHORRA S/ 11.00",
            image: "assets/images/hero.jpg",
            category: "combos"
        },
        {
            id: "combo-bajon-nocturno",
            title: "Combo Bajón Nocturno 🌙",
            subtitle: "1 Salchipapa La Monstrua + 1/4 Pollo Broaster Crocante + 2 Cremas Extra Gratis",
            price: 38.50,
            originalPrice: 46.00,
            badge: "EL MÁS PEDIDO",
            image: "assets/images/salchipapa.jpg",
            category: "combos"
        },
        {
            id: "combo-dulce-tradicion",
            title: "Combo Tradición Dulce 🍯",
            subtitle: "2 Porciones de Picarones con Miel de Higo + 2 Emolientes Calientitos Especiales",
            price: 32.00,
            originalPrice: 38.00,
            badge: "PROMO NOCHE",
            image: "assets/images/picarones.jpg",
            category: "combos"
        }
    ],
    products: [
        // ANTICUCHOS & BRASAS
        {
            id: "anti-01",
            name: "Dúo Clásico de Anticuchos",
            category: "anticuchos",
            price: 22.00,
            rating: 4.9,
            reviewsCount: 328,
            tag: "🔥 Estrella",
            image: "assets/images/anticuchos.jpg",
            description: "2 palos de tierno corazón marinado 24h en ají panca, ajo y secreto de la abuela, dorados al carbón de algarrobo. Servido con papas doradas crocantes y choclo dulce desgranado.",
            includesCremas: true
        },
        {
            id: "anti-02",
            name: "Trío Carretillero Especial",
            category: "anticuchos",
            price: 29.50,
            rating: 5.0,
            reviewsCount: 194,
            tag: "👑 Más Completo",
            image: "assets/images/anticuchos.jpg",
            description: "3 palos de anticucho jugosos al carbón, acompañados de rachi sazonado a la parrilla, pancita tierna, papas doradas y choclo entero.",
            includesCremas: true
        },
        {
            id: "anti-03",
            name: "Mollejitas al Carbón & Chimichurri",
            category: "anticuchos",
            price: 19.00,
            rating: 4.8,
            reviewsCount: 112,
            tag: "Crujiente",
            image: "assets/images/hero.jpg",
            description: "Tiernas mollejitas de pollo marinadas con especias peruanas, asadas al carbón y bañadas en chimichurri de huacatay. Con papitas cóctel.",
            includesCremas: true
        },

        // SALCHIPAPAS & BURGERS
        {
            id: "salchi-01",
            name: "Salchipapa 'La Monstrua'",
            category: "salchipapas",
            price: 24.50,
            rating: 4.9,
            reviewsCount: 450,
            tag: "🚀 Favorito",
            image: "assets/images/salchipapa.jpg",
            description: "Papas nativas huayro súper crocantes, abundante salchicha frankfurter de primera, rodajas de chorizo parrillero ahumado, huevo frito a la inglesa y plátano dulce frito.",
            includesCremas: true
        },
        {
            id: "salchi-02",
            name: "Salchipapa Clásica Carretillera",
            category: "salchipapas",
            price: 16.00,
            rating: 4.8,
            reviewsCount: 280,
            tag: "Clásico",
            image: "assets/images/salchipapa.jpg",
            description: "La auténtica salchipapa de barrio: papas amarillas crujientes por fuera y suaves por dentro, salchicha en rodajas doradita y todas las cremas que quieras.",
            includesCremas: true
        },
        {
            id: "salchi-03",
            name: "Hamburguesa Carretillera a la Brasa",
            category: "salchipapas",
            price: 21.00,
            rating: 4.9,
            reviewsCount: 165,
            tag: "🍔 Gourmet",
            image: "assets/images/salchipapa.jpg",
            description: "180g de carne de res artesanal sellada a la parrilla, queso cheddar derretido, huevo frito, lechuga fresca, tomate, papas al hilo y salsa tártara casera en pan brioche.",
            includesCremas: true
        },

        // BROASTER & ALITAS
        {
            id: "broaster-01",
            name: "1/4 Pollo Broaster Ultra Crocante",
            category: "broaster",
            price: 19.50,
            rating: 4.9,
            reviewsCount: 390,
            tag: "🍗 Súper Crujiente",
            image: "assets/images/broaster.jpg",
            description: "1/4 de pollo tierno y jugoso con empanizado ultra crocante con receta secreta de 11 especias. Servido con papas fritas amarillas y ensalada fresca con vinagreta.",
            includesCremas: true
        },
        {
            id: "broaster-02",
            name: "El Mostrito Carretillero",
            category: "broaster",
            price: 26.00,
            rating: 5.0,
            reviewsCount: 520,
            tag: "🔥 Rey de la Noche",
            image: "assets/images/broaster.jpg",
            description: "El clásico que nunca falla: Arroz chaufa al wok ahumado con cebollita china + 1/4 de Pollo Broaster crocante + porción generosa de papas fritas y todas las cremas.",
            includesCremas: true
        },
        {
            id: "broaster-03",
            name: "Alitas Bravazas (8 Unidades)",
            category: "broaster",
            price: 23.00,
            rating: 4.8,
            reviewsCount: 175,
            tag: "Salsas BBQ o Maracuyá",
            image: "assets/images/broaster.jpg",
            description: "8 alitas doradas y crujientes bañadas en tu salsa favorita (BBQ Pachamanquera o Maracuyá Arequipeño picante), acompañadas de papas fritas y bastones de apio.",
            includesCremas: true
        },

        // DULCES & PICARONES
        {
            id: "dulce-01",
            name: "Picarones Tradicionales (4 Aros)",
            category: "dulces",
            price: 12.00,
            rating: 5.0,
            reviewsCount: 410,
            tag: "🍯 Miel Artesanal",
            image: "assets/images/picarones.jpg",
            description: "4 aros recién fritos y crujientes hechos con masa fermentada de zapallo macre y camote amarillo, bañados generosamente en miel caliente de chancaca, higos y hojas de naranja.",
            includesCremas: false
        },
        {
            id: "dulce-02",
            name: "El Clásico Combinado Limeño",
            category: "dulces",
            price: 10.50,
            rating: 4.8,
            reviewsCount: 198,
            tag: "Postre Patrio",
            image: "assets/images/picarones.jpg",
            description: "Dúo perfecto de Mazamorra Morada bien espesa con guindones y fruta picada + Arroz con Leche cremosito con toque de canela y canela en polvo.",
            includesCremas: false
        },

        // BEBIDAS & EMOLIENTES
        {
            id: "bebida-01",
            name: "Chicha Morada de Maíz Morado (1 Litro)",
            category: "bebidas",
            price: 12.00,
            rating: 4.9,
            reviewsCount: 285,
            tag: "100% Natural",
            image: "assets/images/chicha_emoliente.jpg",
            description: "Nuestra chicha morada casera hervida con maíz morado canteño, piña, manzana criolla, membrillo, clavo y canela. Bien helada y con jugo de limón fresco recién exprimido.",
            includesCremas: false
        },
        {
            id: "bebida-02",
            name: "Emoliente Especial Calientito / Frío (500ml)",
            category: "bebidas",
            price: 7.00,
            rating: 4.9,
            reviewsCount: 215,
            tag: "Vigorizante",
            image: "assets/images/chicha_emoliente.jpg",
            description: "Bebida tradicional a base de linaza, cebada tostada, cola de caballo, uña de gato y boldo, con extracto concentrado de maracuyá y zumo de limón al gusto.",
            includesCremas: false
        },
        {
            id: "bebida-03",
            name: "Limonada Frozen con Hierbabuena (1 Litro)",
            category: "bebidas",
            price: 11.00,
            rating: 4.8,
            reviewsCount: 140,
            tag: "Súper Refrescante",
            image: "assets/images/chicha_emoliente.jpg",
            description: "Limonada granizada al instante con limones peruanos jugosos y hojas frescas de hierbabuena. El maridaje perfecto para las brasas.",
            includesCremas: false
        }
    ],
    initialReviews: [
        {
            id: 1,
            name: "Renzo Valdivia",
            rating: 5,
            date: "Hace 2 días",
            comment: "¡Qué tales anticuchos por Dios! La carne súper suave, marinada en su punto y la porción de choclo y papas bien despachada. Las cremas caseras son de otro planeta.",
            dish: "Trío Carretillero Especial",
            avatar: "👨‍💼"
        },
        {
            id: 2,
            name: "Camila Arévalo",
            rating: 5,
            date: "Hace 4 días",
            comment: "Pedí la salchipapa Monstrua y llegó calientita y crocante por WhatsApp en 25 minutos exactos. El plátano y el huevo frito le dan el toque maestro. ¡100% recomendados!",
            dish: "Salchipapa 'La Monstrua'",
            avatar: "👩‍🎨"
        },
        {
            id: 3,
            name: "Jorge Luis Mendoza",
            rating: 5,
            date: "Hace 1 semana",
            comment: "Los picarones con miel de higo me recordaron a los mejores carritos de Barranco. Crujientes por fuera y esponjositos por dentro. Repetiré sin dudarlo.",
            dish: "Picarones Tradicionales",
            avatar: "🧔"
        },
        {
            id: 4,
            name: "Valeria Salazar",
            rating: 5,
            date: "Hace 1 semana",
            comment: "El Mostrito es colosal. El chaufa con sazón al wok y el pollo broaster bien doradito. La atención por WhatsApp súper ágil y rápida.",
            dish: "El Mostrito Carretillero",
            avatar: "👩‍⚕️"
        }
    ],
    faqs: [
        {
            q: "¿Cómo hago mi pedido y cómo se paga?",
            a: "¡Es súper fácil! Agrega tus platos favoritos al carrito en esta web, selecciona tus cremas y método de entrega (Delivery o Retiro), y haz clic en 'Pedir por WhatsApp'. Se abrirá un chat directo con tu pedido desglosado. Aceptamos Yape, Plin, Transferencias BCP/BBVA y efectivo contra entrega."
        },
        {
            q: "¿Cuál es el horario de atención para pedidos?",
            a: "Atendemos de Martes a Domingo desde las 5:00 PM hasta las 11:30 PM. Los días Lunes nos tomamos un descanso para preparar los mejores insumos frescos."
        },
        {
            q: "¿Hasta qué zonas hacen delivery y cuánto demora?",
            a: "Cubrimos diversas zonas de la ciudad con un tiempo promedio de 25 a 40 minutos. Puedes calcular el costo y tiempo exacto seleccionando tu zona en la calculadora de nuestra web."
        },
        {
            q: "¿Las cremas y salsas tienen costo adicional?",
            a: "¡Para nada! Todos los platos de anticuchos, salchipapas y broaster incluyen tus cremas favoritas sin costo adicional (Ají pollero, Tártara, Mayonesa de casa, Rocoto carretillero, etc.)."
        }
    ]
};
