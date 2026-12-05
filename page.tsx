
"use client";

import { useEffect, useState } from "react";

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5">
      <path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5Z" />
    </svg>
  );
}

function LeafDecoration({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 260" fill="none" className={className}>
      <path d="M18 245C70 190 106 120 158 12" stroke="currentColor" strokeWidth="1.3" />
      {Array.from({ length: 8 }).map((_, i) => (
        <g key={i}>
          <path
            d={`M${35 + i * 15} ${210 - i * 27} Q${-5 + i * 15} ${180 - i * 27} ${20 + i * 15} ${150 - i * 27} Q${65 + i * 15} ${165 - i * 27} ${35 + i * 15} ${210 - i * 27}Z`}
            stroke="currentColor"
            strokeWidth="1"
          />
        </g>
      ))}
    </svg>
  );
}


const mainMenu = [
  { category: "Завтраки", dishes: [
    [
  "Рисовая каша с манговым пюре и семенами чиа",
  "1 100 ₸",
  "https://krukam.pl/data/include/img/news/1750061245.jpg"
],
    [
  "Каша на кокосовом молоке",
  "1 700 ₸",
"https://cdn.bellinigroup.ru/upload/202311/654dabac3c08d_1080x1080_fit.jpg"
],
    ["Овсянка с бананом и орехами", "1 100 ₸"],
    ["Гранола", "1 900 ₸"],
    ["Шакшука", "1 900 ₸"],
    ["Турецкий завтрак", "4 300 ₸"],
    ["Сырники", "1 800 / 2 000 ₸"],
    ["Блинчики", "1 900 ₸"],
    ["Сэндвич с сыром", "1 000 ₸"],
    ["Сэндвич с сыром и колбасой", "1 300 ₸"],
    ["Яичница с сосисками", "2 600 ₸"],
    ["Блины с начинкой", "1 900 ₸"],
  ]},
  { category: "Супы", dishes: [
    ["Куриный суп с лапшой", "1 700 ₸"],
    ["Борщ со сметаной", "2 400 ₸"],
    ["Чечевичный суп", "1 600 ₸"],
    ["Том-ям с морепродуктами", "2 900 ₸"],
    ["Сырный суп", "1 600 ₸"],
    ["Рамен", "2 200 ₸"],
    ["Окрошка", "2 600 ₸"],
  ]},
  { category: "Салаты", dishes: [
    ["Цезарь с курицей", "3 300 ₸"],
    ["Греческий", "2 400 ₸"],
    ["Салат с курицей и ананасом", "2 200 ₸"],
    ["Летний", "1 600 ₸"],
    ["Салат с куртом", "1 600 ₸"],
  ]},
  { category: "Бургеры", dishes: [
    ["Бургер с говядиной (классический / острый / грибной)", "3 000 ₸"],
    ["Бургер с курицей (классический / острый / грибной)", "2 400 ₸"],
    ["Детский бургер", "1 300 ₸"],
    ["Бургер с клюквенным соусом", "3 000 ₸"],
  ]},
  { category: "Горячее", dishes: [
    ["Пельмени с говядиной", "2 200 ₸"],
    ["Вареники с картофелем", "1 600 ₸"],
    ["Феттучини с курицей и грибами", "3 300 ₸"],
    ["Феттучини с лососем в сливочном соусе", "4 600 ₸"],
    ["Карбонара", "2 800 ₸"],
    ["Куриный шницель с пюре", "2 700 ₸"],
    ["Курица в кисло-сладком соусе с рисом", "2 300 ₸"],
    ["Куриные голубцы в шпинатных листьях под соусом 4 сыра", "2 900 ₸"],
    ["Тефтели", "2 900 ₸"],
    ["Бифштекс с булгуром", "3 000 ₸"],
    ["Пюре с наггетсами", "1 700 ₸"],
    ["Мясо в жаровне с овощами", "3 900 ₸"],
  ]},
  { category: "Пицца", dishes: [
    ["Пицца половина на половину", "2 900 ₸"],
    ["Пепперони", "3 000 ₸"],
    ["Маргарита", "2 700 ₸"],
    ["Сырная", "2 900 ₸"],
    ["Курица и грибы", "3 000 ₸"],
    ["Цезарь", "3 600 ₸"],
    ["Гавайская", "3 500 ₸"],
    ["Мексиканская", "3 800 ₸"],
    ["Песто", "4 000 ₸"],
    ["Дорблю с грушей", "4 600 ₸"],
    ["Персональная пицца", "1 300 ₸"],
  ]},
  { category: "Хачапури и гарниры", dishes: [
    ["По-аджарски", "2 400 ₸"],
    ["По-мегрельски", "2 000 ₸"],
    ["Фокачча S / L", "250 / 550 ₸"],
    ["Картофель фри", "1 600 ₸"],
    ["Наггетсы", "1 600 ₸"],
  ]},
  { category: "Кофе", dishes: [
    ["Эспрессо", "950 ₸"],
    ["Американо", "1 100 ₸"],
    ["Латте", "1 300 ₸"],
    ["Капучино", "1 200 ₸"],
    ["Флэт уайт", "1 100 ₸"],
    ["Раф", "1 300 ₸"],
    ["Латте макиато", "1 300 ₸"],
  ]},
  { category: "Чай и горячие напитки", dishes: [
    ["Глинтвейн", "1 000 / 2 700 ₸"],
    ["Облепиховый чай", "1 000 / 2 700 ₸"],
    ["Чёрный чай", "350 / 1 100 ₸"],
    ["Зелёный чай", "350 / 1 100 ₸"],
    ["Горячий шоколад", "1 200 ₸"],
    ["Матча", "1 200 ₸"],
    ["Малина-мёд", "1 000 / 2 700 ₸"],
    ["Карак", "2 700 ₸"],
  ]},
  { category: "Бабл-ти", dishes: [
    ["Манго-маракуйя", "1 700 ₸"],
    ["Шоколад", "1 700 ₸"],
    ["Классическая матча", "1 700 ₸"],
    ["Бабл-гам", "1 700 ₸"],
  ]},
  { category: "Молочные коктейли", dishes: [
    ["Молочный коктейль (сироп на выбор)", "1 300 ₸"],
    ["Банановый", "1 600 ₸"],
    ["Клубничный", "1 600 ₸"],
    ["Пина колада", "1 600 ₸"],
  ]},
  { category: "Лимонады и морсы", dishes: [
    ["Мохито", "1 000 / 2 700 ₸"],
    ["Блю Лагуна", "1 000 / 2 700 ₸"],
    ["Ягодный", "1 000 / 2 700 ₸"],
    ["Пина колада", "1 000 / 2 700 ₸"],
    ["Облепиховый морс", "1 000 / 2 700 ₸"],
    ["Клюквенный морс", "1 000 / 2 700 ₸"],
    ["Манго-маракуйя", "1 000 / 2 700 ₸"],
    ["Клюква-бабл-гам", "1 000 / 2 700 ₸"],
  ]},
  { category: "Кофейные напитки", dishes: [
    ["Глясе", "1 700 ₸"],
    ["Моккачино", "2 000 ₸"],
    ["Банановый кофе", "1 600 ₸"],
    ["Бамбл", "1 500 ₸"],
  ]},
  { category: "Дополнительно", dishes: [
    ["Сироп", "220 ₸"],
    ["Альтернативное молоко", "550 ₸"],
    ["Мороженое 150 г", "700 ₸"],
    ["Десерты «Мамин тортик»", "Уточнить у персонала"],
  ]},
];

const bistroMenu = [
  { category: "Завтраки", dishes: [
    ["Рисовая каша (200 г)", "580 ₸"],
    ["Овсяная каша (200 г)", "640 ₸"],
    ["Блинчик (1 шт.)", "200 ₸"],
    ["Сосиска (1 шт.)", "450 ₸"],
    ["Яйцо (1 шт.)", "150 ₸"],
  ]},
  { category: "Супы", dishes: [
    ["Чечевичный (250 г)", "600 ₸"],
    ["Суп с лапшой (250 г)", "800 ₸"],
    ["Борщ (250 г)", "1 000 ₸"],
    ["Том-ям с курицей (250 г)", "1 500 ₸"],
  ]},
  { category: "Салаты", dishes: [
    ["Оливье (150 г)", "750 ₸"],
    ["Крабовый (150 г)", "750 ₸"],
    ["Витаминный (100 г)", "400 ₸"],
    ["Винегрет (150 г)", "500 ₸"],
  ]},
  { category: "Гарниры", dishes: [
    ["Рис (200 г)", "300 ₸"],
    ["Гречка (200 г)", "300 ₸"],
    ["Макароны (200 г)", "300 ₸"],
    ["Картофельное пюре (200 г)", "750 ₸"],
  ]},
  { category: "Горячее", dishes: [
    ["Куриная котлета (120 г)", "800 ₸"],
    ["Говяжья котлета (120 г)", "1 200 ₸"],
    ["Курица в сливочно-грибном соусе (150 г)", "1 500 ₸"],
    ["Куриный бризоль (180 г)", "1 400 ₸"],
    ["Куриный рулет (120 г)", "1 650 ₸"],
    ["Мясо по-французски (230 г)", "2 400 ₸"],
    ["Куырдак (250 г)", "1 700 ₸"],
  ]},
  { category: "Дополнительно", dishes: [
    ["Сметана", "100 ₸"],
    ["Хлеб", "50 ₸"],
    ["Лимон", "50 ₸"],
    ["Сгущёнка", "150 ₸"],
    ["Подлива", "150 ₸"],
    ["Компот", "300 ₸"],
  ]},
  { category: "Десерты", dishes: [
    ["Десерты «Мамин тортик»", "Уточнить у официанта"],
  ]},
];


function MenuCatalog({
  title,
  subtitle,
  categories,
  dark,
}: {
  title: string;
  subtitle: string;
  categories: { category: string; dishes: string[][] }[];
  dark: boolean;
}) {
  return (
    <div className="py-16 md:py-20">
      <div className="mb-12 text-center">
        <p className="mb-4 text-xs uppercase tracking-[0.3em] text-[#89966c]">
          {subtitle}
        </p>
        <h2 className="font-serif text-5xl tracking-wide md:text-7xl">
          {title}
        </h2>
        <div className="mx-auto mt-6 h-px w-20 bg-[#89966c]" />
      </div>

      {categories.map((category, categoryIndex) => (
        <div key={category.category} className="mb-16">
          <div className="mb-7 flex items-center gap-5">
            <span className="text-xs tracking-widest text-[#89966c]">
              {String(categoryIndex + 1).padStart(2, "0")}
            </span>
            <h3 className="font-serif text-3xl md:text-4xl">
              {category.category}
            </h3>
            <div className={`h-px flex-1 ${dark ? "bg-[#394638]" : "bg-[#deddd0]"}`} />
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
            {category.dishes.map(([name, price, photo], index) => (
              <article
                key={`${name}-${index}`}
                className={`group overflow-hidden rounded-2xl border transition duration-300 hover:-translate-y-1 hover:shadow-xl ${
                  dark
                    ? "border-[#394638] bg-[#202a21]"
                    : "border-[#deddd0] bg-[#faf9f3]"
                }`}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#dfe2d2]">
                  <img
  src={photo || "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80"}
  alt={name}
  loading="lazy"
  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
/>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/15 to-transparent" />
                </div>

                <div className="p-3 md:p-5">
                  <h4 className="min-h-[44px] text-sm font-medium leading-6 md:text-base">
                    {name}
                  </h4>
                  <p className="mt-3 font-serif text-lg text-[#89966c] md:text-xl">
                    {price}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}


export default function Home() {
  const [dark, setDark] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setDark(localStorage.getItem("zaytun-theme") === "dark");
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) {
      localStorage.setItem("zaytun-theme", dark ? "dark" : "light");
    }
  }, [dark, ready]);

  const bg = dark ? "bg-[#171e18]" : "bg-[#f6f4ec]";
  const text = dark ? "text-[#f1eee4]" : "text-[#293629]";
  const muted = dark ? "text-[#b1b9a9]" : "text-[#777c6c]";
  const line = dark ? "border-[#394638]" : "border-[#deddd0]";
  const soft = dark ? "bg-[#202a21]" : "bg-[#eeede3]";

  return (
    <main className={`${bg} ${text} relative min-h-screen overflow-hidden transition-colors duration-500`}>
      {/* Decorative background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-48 top-40 h-[500px] w-[500px] rounded-full bg-[#9da77d]/10 blur-[100px]" />
        <div className="absolute -left-48 top-[950px] h-[500px] w-[500px] rounded-full bg-[#a8a77b]/10 blur-[100px]" />
        <div className="absolute right-0 top-[750px] opacity-[0.07]">
          <LeafDecoration className="h-72 w-52" />
        </div>
        <div className="absolute left-0 top-[1550px] rotate-180 opacity-[0.06]">
          <LeafDecoration className="h-72 w-52" />
        </div>
      </div>

      <header className={`relative z-10 mx-auto flex max-w-7xl items-center justify-between border-b ${line} px-6 py-6`}>
        <a href="#" className="font-serif text-3xl font-semibold tracking-[0.2em]">
          ZAYTUN<span className="text-[#89966c]">.</span>
        </a>

        <nav className="hidden gap-10 text-sm md:flex">
          <a href="#about" className={`transition hover:text-[#89966c] ${muted}`}>О ресторане</a>
          <a href="#menu" className={`transition hover:text-[#89966c] ${muted}`}>Меню</a>
          <a href="#delivery" className={`transition hover:text-[#89966c] ${muted}`}>Доставка</a>
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setDark(!dark)}
            aria-label="Переключить тему"
            className={`rounded-full border ${line} p-3 transition hover:border-[#89966c] hover:text-[#89966c]`}
          >
            {dark ? <SunIcon /> : <MoonIcon />}
          </button>
          <a href="#menu" className="rounded-full bg-[#354735] px-6 py-3 text-sm text-white transition hover:bg-[#52684e]">
            Меню <span className="ml-2">↗</span>
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-[1.05fr_0.95fr] md:py-28">
        <div className="relative">
          <div className="mb-8 flex items-center gap-3">
            <span className="h-px w-10 bg-[#89966c]" />
            <p className="text-xs uppercase tracking-[0.28em] text-[#89966c]">Ресторан · Житикара</p>
          </div>

          <h1 className="max-w-2xl font-serif text-6xl leading-[1.06] md:text-[82px]">
            Вкус, к которому хочется <span className="italic text-[#89966c]">вернуться.</span>
          </h1>

          <p className={`mt-8 max-w-md text-base leading-8 ${muted}`}>
            Место для приятных встреч, неспешных разговоров,
            любимых блюд и уютных моментов каждый день.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-5">
            <a href="#menu" className="rounded-full bg-[#354735] px-8 py-4 text-sm text-white">
  Открыть меню ↗
</a>
            <a
  href="#about"
  className={`text-sm underline decoration-[#89966c] underline-offset-8 ${muted}`}
>
  Познакомиться с нами
</a>
          </div>

          <div className={`mt-16 flex gap-12 border-t ${line} pt-7`}>
            <div>
              <p className="font-serif text-2xl">08:00 — 22:00</p>
              <p className={`mt-2 text-xs uppercase tracking-widest ${muted}`}>Каждый день</p>
            </div>
            <div>
              <p className="font-serif text-2xl">ZAYTUN</p>
              <p className={`mt-2 text-xs uppercase tracking-widest ${muted}`}>Ресторан</p>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[520px]">
          <div className="absolute -right-4 -top-5 h-32 w-32 rounded-full border border-[#89966c]/40" />
          <div className="absolute -bottom-5 -left-5 h-40 w-40 rounded-full border border-[#89966c]/30" />

          <div className="relative flex aspect-[4/5] flex-col items-center justify-center overflow-hidden rounded-t-[48%] rounded-b-[35%] bg-[#dfe2d2] text-[#354735]">
            <div className="absolute inset-0 bg-gradient-to-br from-[#f0eee1] via-[#dfe2d2] to-[#aeb99a]" />
            <div className="absolute inset-5 rounded-t-[48%] rounded-b-[35%] border border-[#66785c]/30" />
            <LeafDecoration className="absolute left-4 top-12 h-52 w-36 -rotate-12 opacity-30" />
            <LeafDecoration className="absolute bottom-8 right-0 h-60 w-40 rotate-180 opacity-25" />
            <div className="relative z-10 text-center">
              <p className="font-serif text-6xl tracking-[0.18em]">ZAYTUN</p>
              <span className="mx-auto mt-6 block h-px w-16 bg-[#657657]" />
              <p className="mt-5 text-[10px] uppercase tracking-[0.35em]">Hospitality · Taste · Moments</p>
            </div>
            <span className="absolute bottom-10 text-[9px] uppercase tracking-[0.2em] text-[#52634b]">
              Визуальная концепция
            </span>
          </div>

          <div className={`absolute -bottom-8 -left-8 max-w-[190px] rounded-2xl border ${line} ${dark ? "bg-[#263228]" : "bg-[#faf9f3]"} p-5 shadow-xl`}>
            <p className="font-serif text-2xl italic text-[#89966c]">Olive tree</p>
            <p className={`mt-2 text-xs leading-5 ${muted}`}>Символ тепла, гостеприимства и гармонии</p>
          </div>
        </div>
      </section>

      {/* About strip */}
      <section id="about" className={`relative z-10 border-y ${line} ${soft} px-6 py-20`}>
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[0.7fr_1.3fr] md:items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#89966c]">Наша философия</p>
            <h2 className="mt-5 font-serif text-5xl leading-tight">Простые моменты. <span className="italic text-[#89966c]">Особенный вкус.</span></h2>
          </div>
          <div className="md:pl-20">
            <p className={`max-w-xl text-lg leading-9 ${muted}`}>
              ZAYTUN — название, которое с арабского переводится как «оливковое дерево».
              Мы хотим, чтобы знакомство с нашим рестораном начиналось с приятной атмосферы
              и продолжалось любимыми вкусами.
            </p>
            <div className="mt-8 h-px w-full bg-[#89966c]/30" />
          </div>
        </div>
      </section>

      
     
      {/* Menu */}
      <section id="menu" className={`relative z-10 border-y ${line} ${soft} px-6`}>
        <div className="mx-auto max-w-7xl">
          <MenuCatalog
            title="МЕНЮ"
            subtitle="ZAYTUN · ОСНОВНОЕ МЕНЮ"
            categories={mainMenu}
            dark={dark}
          />

          <div className={`h-px w-full ${line} border-t`} />

          <MenuCatalog
            title="БИСТРО"
            subtitle="ZAYTUN · БЫСТРО · БИСТРО · ВКУСНО"
            categories={bistroMenu}
            dark={dark}
          />
        </div>
      </section>


      {/* Delivery */}
      <section id="delivery" className="relative z-10 overflow-hidden bg-[#354735] px-6 py-24 text-white md:py-32">
        <div className="absolute -right-10 top-0 opacity-10">
          <LeafDecoration className="h-80 w-64" />
        </div>
        <div className="relative mx-auto max-w-7xl">
          <p className="text-xs uppercase tracking-[0.3em] text-[#c4cfac]">Доставка</p>
          <div className="mt-8 grid gap-10 md:grid-cols-2 md:items-end">
            <h2 className="max-w-xl font-serif text-6xl leading-tight md:text-7xl">
              Любимые блюда — <span className="italic text-[#c4cfac]">у вас дома.</span>
            </h2>
            <div>
              <p className="max-w-md leading-8 text-[#d1d8ca]">
                Доставка по городу и до квартиры. Подробности заказа можно уточнить у ресторана.
              </p>
              <p className="mt-8 text-sm text-[#c4cfac]">Ежедневно · 08:00–22:00</p>
            </div>
          </div>
        </div>
      </section>

      <footer className={`relative z-10 mx-auto flex max-w-7xl flex-col justify-between gap-5 px-6 py-9 text-sm ${muted} md:flex-row md:items-center`}>
        <span className="font-serif text-2xl font-semibold tracking-[0.2em]">ZAYTUN.</span>
        <span>Житикара · Ежедневно 08:00–22:00</span>
        <span>Концепт сайта · 2026</span>
      </footer>
    </main>
  );
}
