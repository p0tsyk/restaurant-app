import type { MenuItem } from "~/assets/types";

export const menuData: MenuItem[] = [
{
    id: 1,
    name: "Чурос",
    description: "Чурос с горячим шоколадом и корицей",
    price: 200,
    category: "Десерты",
    image: new URL("../assets/Churos.jpg", import.meta.url).href,
},

{
    id: 2,
    name: "turron",
    description: "Туррон с марципаном, цукатами и сухофруктами",
    price: 250,
    category: "Десерты",
    image: new URL("../assets/turron.jpg", import.meta.url).href,
},

{
    id: 3,
    name: "tortilla",
    description: "Тортилья с картофелем и яйцом, луком(по желанию)",
    price: 350,
    category: "Основные блюда",
    image: new URL("../assets/tortilla.jpg", import.meta.url).href,
},

{
    id: 4,
    name: "tapas",
    description: "Тапас из говяжьей и свиной нарезки",
    price: 300,
    category: "Закуски",
    image: new URL("../assets/tapas.jpg", import.meta.url).href,
},

{
    id: 5,
    name:"patatas bravas",
    description: "Тапас из хрустящего жареного картофеля под пикантным томатным соусом <<Брава>>",
    price: 250,
    category: "Закуски",
    image: new URL("../assets/patatas-bravas.jpg", import.meta.url).href,
},

{
    id: 6,
    name: "paella",
    description: "Традиционная Паэлья с курицей, кроликом, зеленой стручковой фасолью, белой фасолью и улитками",
    price: 400,
    category: "Основные блюда",
    image: new URL("../assets/paella.jpg", import.meta.url).href,
},

{
    id: 7,
    name: "leche frita",
    description: "Лече фрите из кусочков заварного крема, обжаренных в панировке до хрустящей корочки",
    price: 300,
    category: "Десерты",
    image: new URL("../assets/leche-frita.jpg", import.meta.url).href,
},
{
    id: 8,
    name: "Francesinha",
    description: "Культовый португальский сэндвич со стейком, ветчиной и колбасками под слоем расплавленного сыра в пикантном соусе из пива и портвейна",
    price: 400,
    category: "Основные блюда",
    image: new URL("../assets/francesinha.jpg", import.meta.url).href,
},

{
    id: 9,
    name: "Flan",
    description: "Ванильный крем-карамель, запеченный на водяной бане и политый янтарным карамельным соусмо ",
    price: 250,
    category: "Десерты",
    image: new URL("../assets/flan.jpg", import.meta.url).href,
},

{
    id: 10,
    name: "croquetas de cordero",
    description: "Хрустящие испанские шарики из плотного мчясного рагу ягненка и нежного соуса бешамель, обжаренные во фритюре",
    price: 300,
    category: "Закуски",
    image: new URL("../assets/croquetas-de-cordero.jpg", import.meta.url).href,
},

{
    id: 11,
    name: "cosido",
    description: "Густой суп рагу  из нута, различного вида мяча, колбас чоризо, морсильи и сезонных овощей",
    price: 500,
    category: "Основные блюда",
    image: new URL("../assets/cosido.jpg", import.meta.url).href,
},

{
    id: 12,
    name: "bocadillo de postas",
    description: "Традиционный Мадридский бутерброд из хрустящего багета, доверху наполненный нежными кольцами кальмаров, обжаренными в кляре", 
    price: 250,
    category: "Закуски",
    image: new URL("../assets/bocadillo-de-postas.jpg", import.meta.url).href,
},

{
    id: 13,
    name: "Bacalhau Espiritual",
    description: "Блюдо из сушеной трески, смешанной с вымоченным в молоке хлебом и тертой морковью, запеченное под нежным соусом бешамель и сырной корочкой",
    price: 450,
    category: "Основные блюда",
    image: new URL("../assets/Bacalhau-Espiritual.jpg", import.meta.url).href,
},

]