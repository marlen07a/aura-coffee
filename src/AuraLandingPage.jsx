import { useState, useEffect } from 'react';
import {
  Coffee,
  Leaf,
  Cookie,
  Wifi,
  Star,
  MapPin,
  Clock,
  Phone,
  Mail,
  Send,
  Menu as MenuIcon,
  X,
  Globe,
  Share2,
  CheckCircle2,
} from 'lucide-react';

const SEND_EMAILS = false;

const HERO_IMAGE = '/hero-roastery.jpg';

const NAV_LINKS = [
  { label: 'Меню', href: '#menu' },
  { label: 'Наша история', href: '#story' },
  { label: 'Где мы', href: '#location' },
  { label: 'Отзывы', href: '#reviews' },
];

const VALUE_PROPS = [
  {
    icon: Leaf,
    title: 'Этичные закупки зерна',
    description:
      'Мы закупаем зерно напрямую у трёх семейных ферм в Эфиопии, Колумбии и Гватемале — по цене выше справедливой торговли — и обжариваем каждую партию в течение недели после прибытия.',
  },
  {
    icon: Cookie,
    title: 'Своя пекарня',
    description:
      'Наши пекари приходят в 5 утра, чтобы вручную раскатать круассаны и сформовать хлеб на закваске — поэтому в витрине никогда не бывает выпечки старше нескольких часов.',
  },
  {
    icon: Wifi,
    title: 'Атмосфера для работы',
    description:
      'Бесплатный гигабитный Wi-Fi, розетки за каждым столиком и никакой спешки. Приходите с ноутбуком и оставайтесь столько, сколько нужно для дела.',
  },
];

const MENU_TABS = [
  { id: 'espresso', label: 'Эспрессо-бар' },
  { id: 'coldbrew', label: 'Холодный кофе' },
  { id: 'pastries', label: 'Выпечка' },
];

const MENU_DATA = {
  espresso: [
    {
      name: 'Фирменный эспрессо Aura',
      price: '295 ₽',
      description: 'Двойной эспрессо из нашего купажа — тёмный шоколад и обжаренный фундук.',
      tags: [],
    },
    {
      name: 'Кортадо',
      price: '325 ₽',
      description: 'Эспрессо и взбитое молоко в равных частях, подаётся в стакане на 120 мл.',
      tags: [],
    },
    {
      name: 'Латте с ванильным бобом',
      price: '395 ₽',
      description: 'Домашний сироп из ванильного боба и взбитое молоко на выбор.',
      tags: ['Веган'],
    },
    {
      name: 'Капучино с корицей и кардамоном',
      price: '415 ₽',
      description: 'Капучино на микропене, посыпанный свежемолотым кардамоном и корицей.',
      tags: [],
    },
    {
      name: 'Аффогато',
      price: '435 ₽',
      description: 'Шарик ванильного джелато, «утопленный» прямо за столом в горячем эспрессо.',
      tags: ['Без глютена'],
    },
  ],
  coldbrew: [
    {
      name: 'Классический колд брю',
      price: '340 ₽',
      description: '18-часовая настойка на гватемальских зёрнах, подаётся со льдом.',
      tags: ['Веган', 'Без глютена'],
    },
    {
      name: 'Нитро колд брю',
      price: '395 ₽',
      description: 'Каскадный разлив с азотом — естественно сладкая, кремовая текстура.',
      tags: ['Веган', 'Без глютена'],
    },
    {
      name: 'Колд брю с овсяным молоком и кленовым сиропом',
      price: '435 ₽',
      description: 'Колд брю, овсяное молоко и капля настоящего кленового сиропа.',
      tags: ['Веган'],
    },
    {
      name: 'Колд брю с мёдом и лавандой',
      price: '435 ₽',
      description: 'Местный цветочный мёд и домашний лавандовый сироп.',
      tags: ['Без глютена'],
    },
    {
      name: 'Эспрессо-тоник',
      price: '415 ₽',
      description: 'Двойной эспрессо, тоник, лёд и апельсиновая цедра.',
      tags: ['Веган', 'Без глютена'],
    },
  ],
  pastries: [
    {
      name: 'Круассан с миндалём',
      price: '360 ₽',
      description: 'Дважды выпеченный, с миндальным кремом внутри и обжаренным миндалём сверху.',
      tags: [],
    },
    {
      name: 'Утренняя булочка',
      price: '325 ₽',
      description: 'Слоёное тесто с корицей и сахаром на апельсиновой цедре.',
      tags: [],
    },
    {
      name: 'Банановый хлеб с грецким орехом',
      price: '340 ₽',
      description: 'Влажный банановый хлеб с кусочками обжаренного грецкого ореха.',
      tags: ['Веган'],
    },
    {
      name: 'Шоколадный торт без муки',
      price: '395 ₽',
      description: 'Плотный, насыщенный, присыпанный какао.',
      tags: ['Без глютена'],
    },
    {
      name: 'Скон на закваске',
      price: '300 ₽',
      description: 'С изюмом и тростниковым сахаром, печётся каждое утро.',
      tags: [],
    },
  ],
};

const TESTIMONIALS = [
  {
    initials: 'МР',
    name: 'Мария Р.',
    role: 'Постоянный гость с 2022 года',
    quote:
      'Каждое утро начинается отсюда. Ради их колд брю стоит пройти через весь город, а бариста помнят мой заказ наизусть.',
  },
  {
    initials: 'ДК',
    name: 'Денис К.',
    role: 'Дизайнер-фрилансер',
    quote:
      'Уже провёл здесь три встречи с клиентами за этот месяц. Хороший кофе, отличный Wi-Fi, и никто не торопит.',
  },
  {
    initials: 'ПС',
    name: 'Полина С.',
    role: 'Local food-блогер',
    quote: 'Один только миндальный круассан заслуживает отдельного обзора. Хрустящий, в меру сладкий, съедается за четыре укуса.',
  },
];

const HOURS = [
  { day: 'Понедельник – пятница', time: '6:30 – 18:00' },
  { day: 'Суббота', time: '7:00 – 19:00' },
  { day: 'Воскресенье', time: '7:00 – 16:00' },
];

const TAG_STYLES = {
  'Веган': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'Без глютена': 'bg-amber-50 text-amber-700 border-amber-200',
};

function TagBadge({ tag }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${TAG_STYLES[tag]}`}
    >
      {tag}
    </span>
  );
}

function StarRow({ count = 5 }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`Оценка ${count} из 5`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-amber-500 text-amber-500" />
      ))}
    </div>
  );
}

export default function AuraLandingPage() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState('espresso');
  const [form, setForm] = useState({ name: '', email: '', date: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => setMobileNavOpen(false);

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    if (!SEND_EMAILS) {
      setSubmitted(true);
      setForm({ name: '', email: '', date: '', message: '' });
      return;
    }

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: '72ea5ffb-089b-4773-a42c-db5d8873d91c',
          subject: 'Новая заявка на бронирование — Aura Coffee',
          ...form,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setSubmitted(true);
        setForm({ name: '', email: '', date: '', message: '' });
      } else {
        alert('Ошибка при отправке: ' + result.message);
      }
    } catch (error) {
      console.error('Ошибка сети:', error);
      alert('Не удалось отправить заявку. Проверьте подключение к интернету.');
    }
  };

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();

    if (!SEND_EMAILS) {
      setNewsletterSubmitted(true);
      setNewsletterEmail('');
      return;
    }

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: '72ea5ffb-089b-4773-a42c-db5d8873d91c',
          subject: 'Новая подписка на рассылку — Aura Coffee',
          email: newsletterEmail,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setNewsletterSubmitted(true);
        setNewsletterEmail('');
      } else {
        alert('Ошибка при подписке: ' + result.message);
      }
    } catch (error) {
      console.error('Ошибка сети:', error);
    }
  };

  return (
    <div className="min-h-screen bg-stone-100 font-sans text-stone-900 antialiased">
      <header
        className={`sticky top-0 z-50 border-b transition-shadow ${
          isScrolled ? 'border-stone-200 bg-white/90 shadow-sm backdrop-blur' : 'border-transparent bg-white/70 backdrop-blur'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8">
          <a href="#top" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-stone-900 text-amber-500">
              <Coffee className="h-5 w-5" />
            </span>
            <span className="font-display text-lg font-semibold tracking-tight text-stone-900">Aura</span>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-stone-600 transition-colors hover:text-stone-900"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:block">
            <a
              href="#location"
              className="inline-flex items-center rounded-2xl bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-amber-700 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2"
            >
              Забронировать столик
            </a>
          </div>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-2xl p-2 text-stone-700 hover:bg-stone-100 md:hidden"
            aria-label={mobileNavOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={mobileNavOpen}
            onClick={() => setMobileNavOpen((v) => !v)}
          >
            {mobileNavOpen ? <X className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>
        </div>

        {mobileNavOpen && (
          <div className="border-t border-stone-200 bg-white px-4 pb-4 pt-2 md:hidden">
            <nav className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={handleNavClick}
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-stone-700 hover:bg-stone-100"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#location"
                onClick={handleNavClick}
                className="mt-2 inline-flex items-center justify-center rounded-2xl bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-amber-700"
              >
                Забронировать столик
              </a>
            </nav>
          </div>
        )}
      </header>

      <section id="top" className="mx-auto max-w-7xl px-4 pb-16 pt-12 md:px-8 md:pb-24 md:pt-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-sm font-medium text-amber-700">Семейный бизнес с 2016 года</p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.1] tracking-tight text-stone-900 sm:text-5xl lg:text-6xl">
              Кофе с душой, жизнь в удовольствие
            </h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-stone-600">
              Мы обжариваем зерно небольшими партиями, закупаем его напрямую у трёх семейных ферм
              и завариваем каждую чашку вручную — потому что хороший кофе не терпит спешки.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#menu"
                className="inline-flex items-center justify-center rounded-2xl bg-stone-900 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-stone-800 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-900 focus-visible:ring-offset-2"
              >
                Смотреть меню
              </a>
              <a
                href="#location"
                className="inline-flex items-center justify-center rounded-2xl border border-stone-300 bg-white px-6 py-3.5 text-sm font-semibold text-stone-900 shadow-sm transition-all hover:border-stone-400 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-900 focus-visible:ring-offset-2"
              >
                Как нас найти
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-stone-200 shadow-xl">
              <img
                src={HERO_IMAGE}
                alt="Интерьер Aura Specialty Coffee & Roastery"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="absolute -bottom-6 -left-4 flex items-center gap-3 rounded-2xl border border-stone-200 bg-white px-5 py-4 shadow-lg sm:-left-8">
              <StarRow />
              <div className="h-8 w-px bg-stone-200" />
              <div className="text-sm">
                <p className="font-semibold text-stone-900">4,9 / 5</p>
                <p className="text-stone-500">340+ отзывов</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="story" className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
              Что мы вкладываем в каждую чашку
            </h2>
            <p className="mt-3 text-lg text-stone-600">Три принципа, которые определяют всё, что мы подаём.</p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
            {VALUE_PROPS.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-2xl border border-stone-200 bg-white p-8 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
                  <Icon className="h-6 w-6" strokeWidth={1.75} />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-stone-900">{title}</h3>
                <p className="mt-2 leading-relaxed text-stone-600">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="menu" className="bg-stone-100 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
                Сварено, испечено и приготовлено под заказ
              </h2>
              <p className="mt-3 text-lg text-stone-600">Меню меняется по сезонам — вот то, что остаётся неизменным.</p>
            </div>

            <div
              role="tablist"
              aria-label="Категории меню"
              className="inline-flex w-full gap-1 rounded-2xl bg-white p-1 shadow-sm sm:w-auto"
            >
              {MENU_TABS.map((tab) => (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 rounded-2xl px-4 py-2.5 text-sm font-medium transition-colors sm:flex-none ${
                    activeTab === tab.id
                      ? 'bg-stone-900 text-white shadow-sm'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
            {MENU_DATA[activeTab].map((item) => (
              <div
                key={item.name}
                className="flex items-start justify-between gap-4 rounded-2xl border border-stone-200 bg-white p-5 transition-colors hover:border-amber-300"
              >
                <div>
                  <h3 className="font-display text-lg font-semibold text-stone-900">{item.name}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-stone-600">{item.description}</p>
                  {item.tags.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <TagBadge key={tag} tag={tag} />
                      ))}
                    </div>
                  )}
                </div>
                <span className="whitespace-nowrap font-display text-lg font-semibold text-amber-700">
                  {item.price}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="reviews" className="bg-stone-900 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Что говорят наши постоянные гости
            </h2>
            <div className="flex items-center gap-2 text-stone-300">
              <StarRow />
              <span className="text-sm">Средняя оценка 4,9 на основе 340+ отзывов</span>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="rounded-2xl border border-stone-800 bg-stone-800/60 p-6 shadow-sm"
              >
                <StarRow />
                <p className="mt-4 leading-relaxed text-stone-100">&laquo;{t.quote}&raquo;</p>
                <div className="mt-6 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-600 text-sm font-semibold text-white">
                    {t.initials}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">{t.name}</p>
                    <p className="text-sm text-stone-400">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="location" className="bg-stone-100 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
              Спланируйте визит
            </h2>
            <p className="mt-3 text-lg text-stone-600">
              Заходите просто так — или забронируйте столик, чтобы он вас уже ждал.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
            <div className="rounded-2xl bg-stone-900 p-8 text-white shadow-sm">
              <h3 className="flex items-center gap-2 font-display text-xl font-semibold">
                <Clock className="h-5 w-5 text-amber-500" />
                Часы работы
              </h3>
              <div className="mt-5 divide-y divide-stone-700">
                {HOURS.map((h) => (
                  <div key={h.day} className="flex items-center justify-between py-3 text-sm">
                    <span className="text-stone-300">{h.day}</span>
                    <span className="font-medium text-white">{h.time}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 space-y-3 border-t border-stone-700 pt-6">
                <div className="flex items-start gap-3 text-sm text-stone-300">
                  <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-amber-500" />
                  <span>ул. Берёзовая, 214, Москва, 119019</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-stone-300">
                  <Phone className="h-4 w-4 flex-shrink-0 text-amber-500" />
                  <a href="tel:+77719084207" className="transition-colors hover:text-white">
                    +7 (771) 908-42-07
                  </a>
                </div>
                <div className="flex items-center gap-3 text-sm text-stone-300">
                  <Mail className="h-4 w-4 flex-shrink-0 text-amber-500" />
                  <a href="mailto:marlen.amangeldi.07@mail.ru" className="transition-colors hover:text-white">
                    marlen.amangeldi.07@mail.ru
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-stone-200 bg-white p-8 shadow-sm">
              <h3 className="font-display text-xl font-semibold text-stone-900">Забронировать столик</h3>
              <p className="mt-1 text-sm text-stone-600">Подтвердим по email в течение дня.</p>

              {submitted ? (
                <div
                  role="status"
                  className="mt-6 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-800"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold">Заявка отправлена</p>
                    <p className="mt-1 text-sm text-emerald-700">
                      Спасибо — мы скоро свяжемся с вами, чтобы подтвердить столик.
                    </p>
                  </div>
                </div>
              ) : (
                <form className="mt-6 space-y-4" onSubmit={handleFormSubmit}>
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-stone-700">
                      Имя
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleFormChange}
                      className="w-full rounded-2xl border border-stone-300 px-4 py-2.5 text-sm text-stone-900 outline-none transition-colors focus:border-amber-600 focus:ring-2 focus:ring-amber-600/20"
                      placeholder="Ваше имя"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-stone-700">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleFormChange}
                      className="w-full rounded-2xl border border-stone-300 px-4 py-2.5 text-sm text-stone-900 outline-none transition-colors focus:border-amber-600 focus:ring-2 focus:ring-amber-600/20"
                      placeholder="you@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="date" className="mb-1.5 block text-sm font-medium text-stone-700">
                      Дата
                    </label>
                    <input
                      id="date"
                      name="date"
                      type="date"
                      required
                      value={form.date}
                      onChange={handleFormChange}
                      className="w-full rounded-2xl border border-stone-300 px-4 py-2.5 text-sm text-stone-900 outline-none transition-colors focus:border-amber-600 focus:ring-2 focus:ring-amber-600/20"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-stone-700">
                      Сообщение
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={form.message}
                      onChange={handleFormChange}
                      className="w-full resize-none rounded-2xl border border-stone-300 px-4 py-2.5 text-sm text-stone-900 outline-none transition-colors focus:border-amber-600 focus:ring-2 focus:ring-amber-600/20"
                      placeholder="Количество гостей, повод, пожелания..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-amber-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-amber-700 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2"
                  >
                    <Send className="h-4 w-4" />
                    Отправить заявку
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-stone-900 text-stone-400">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
            <div>
              <a href="#top" className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-stone-800 text-amber-500">
                  <Coffee className="h-5 w-5" />
                </span>
                <span className="font-display text-lg font-semibold text-white">Aura</span>
              </a>
              <p className="mt-4 max-w-sm text-sm leading-relaxed">
                Спешиалти кофе и домашняя выпечка — обжариваем и печём каждый день сами.
              </p>

              <div className="mt-5 flex items-center gap-3">
                <a
                  href="#"
                  aria-label="Сайт Aura"
                  className="flex h-10 w-10 items-center justify-center rounded-2xl border border-stone-700 transition-colors hover:border-amber-600 hover:text-amber-500"
                >
                  <Globe className="h-4 w-4" />
                </a>
                <a
                  href="#"
                  aria-label="Поделиться Aura"
                  className="flex h-10 w-10 items-center justify-center rounded-2xl border border-stone-700 transition-colors hover:border-amber-600 hover:text-amber-500"
                >
                  <Share2 className="h-4 w-4" />
                </a>
                <a
                  href="#"
                  aria-label="Закрыть"
                  className="flex h-10 w-10 items-center justify-center rounded-2xl border border-stone-700 transition-colors hover:border-amber-600 hover:text-amber-500"
                >
                  <X className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="md:justify-self-end md:text-right">
              <h3 className="font-display text-base font-semibold text-white">Узнавайте первыми о сезонных обжарках</h3>
              <p className="mt-2 text-sm">Одно письмо в месяц. Никакого спама.</p>
              
              {newsletterSubmitted ? (
                <p className="mt-4 text-sm font-medium text-emerald-400">
                  ✓ Вы успешно подписались на рассылку!
                </p>
              ) : (
                <form
                  className="mt-4 flex flex-col gap-2 sm:flex-row md:justify-end"
                  onSubmit={handleNewsletterSubmit}
                >
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-500" />
                    <input
                      id="newsletter-email"
                      type="email"
                      required
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-2xl border border-stone-700 bg-stone-800 py-2.5 pl-10 pr-4 text-sm text-white placeholder-stone-500 outline-none transition-colors focus:border-amber-600 sm:w-64"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center rounded-2xl bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-amber-700"
                  >
                    Подписаться
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-4 border-t border-stone-800 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-center gap-2 text-sm">
              <MapPin className="h-4 w-4 text-stone-500" />
              ул. Берёзовая, 214, Москва, 119019
            </p>
            <p className="text-sm text-stone-500">
              &copy; {new Date().getFullYear()} Aura Specialty Coffee &amp; Roastery. Все права защищены.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}