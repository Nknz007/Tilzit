import { useState, useEffect } from 'react';
import { ArrowDown, ArrowRight, Menu as MenuIcon, X, Camera, MapPin, Clock3 } from 'lucide-react';

   
const dishes = [
  {
    name: 'Яйца Бенедикт',
    category: 'Завтраки',
    description: 'Бриошь, два яйца пашот, голландский соус',
    price: '590 ₽',
    tag: 'Любимое',
    image: 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&w=900&q=85'
  },
  {
    name: 'Тёплые сырники',
    category: 'Завтраки',
    description: 'Со сметаной, ягодами и сезонным вареньем',
    price: '420 ₽',
    tag: 'Классика',
    image: 'https://prostokvashino.ru/upload/resize_cache/iblock/6f2/800_800_0/6f2fdbbc9a46e42ca62c14a4d1bbe502.jpg'
  },
  {
    name: 'Большой бранч',
    category: 'Бранчи',
    description: 'Авокадо, яйцо, зелень и тост на закваске',
    price: '690 ₽',
    tag: 'Сытный выбор',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=85'
  },
  {
    name: 'Капучино',
    category: 'Кофе и напитки',
    description: 'Эспрессо и нежная молочная пена',
    price: '250 ₽',
    tag: 'Любимое',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85'
  },
  {
    name: 'Чизкейк',
    category: 'Десерты',
    description: 'Нежный сливочный десерт',
    price: '390 ₽',
    tag: 'Классика',
    image: 'https://images.unsplash.com/photo-1687030047985-9e7fff0739b6?auto=format&fit=crop&w=900&q=85'
  },
  {
    name: 'Осенний латте',
    category: 'Сезонное',
    description: 'Кофе с пряностями и молочной пеной',
    price: '320 ₽',
    tag: 'Сезонное',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85'
  }
];


function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('Завтраки');
  const [cart, setCart] = useState([]);

const [customerName, setCustomerName] = useState('');
const [customerPhone, setCustomerPhone] = useState('');
const [fulfillment, setFulfillment] = useState('Самовывоз');
const [deliveryAddress, setDeliveryAddress] = useState('');
const [orderComment, setOrderComment] = useState('');
const [isSubmitting, setIsSubmitting] = useState(false);
const [orderMessage, setOrderMessage] = useState('');
useEffect(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12
    }
  );

  const elements = document.querySelectorAll('.reveal');

  elements.forEach((element) => observer.observe(element));

  return () => observer.disconnect();
}, []);

  const categories = ['Завтраки', 'Бранчи', 'Кофе и напитки', 'Десерты', 'Сезонное'];

  const closeMenu = () => setMenuOpen(false);

const addToCart = (dish) => {
  setCart(currentCart => {
    const existing = currentCart.find(item => item.name === dish.name);

    if (existing) {
      return currentCart.map(item =>
        item.name === dish.name
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    }

    return [...currentCart, { ...dish, quantity: 1 }];
  });
};

const changeQuantity = (dishName, amount) => {
  setCart(currentCart =>
    currentCart
      .map(item =>
        item.name === dishName
          ? { ...item, quantity: item.quantity + amount }
          : item
      )
      .filter(item => item.quantity > 0)
  );
};

 const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
const cartTotal = cart.reduce(
  (sum, item) =>
    sum + Number(item.price.replace(/[^\d]/g, '')) * item.quantity,
  0
);

const submitOrder = async (event) => {
  event.preventDefault();

  if (cart.length === 0) {
    setOrderMessage('Корзина пуста.');
    return;
  }

  if (!customerName.trim() || !customerPhone.trim()) {
    setOrderMessage('Заполни имя и телефон.');
    return;
  }

  if (fulfillment === 'Доставка' && !deliveryAddress.trim()) {
    setOrderMessage('Укажи адрес доставки.');
    return;
  }

  setIsSubmitting(true);
  setOrderMessage('');

  try {
    const response = await fetch('https://tilzit-api.onrender.com/api/order', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name: customerName.trim(),
        phone: customerPhone.trim(),
        fulfillment,
        address: fulfillment === 'Доставка' ? deliveryAddress.trim() : '',
        comment: orderComment.trim(),
        items: cart.map(item => ({
          name: item.name,
          price: item.price,
          quantity: item.quantity
        })),
        total: cartTotal
      })
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || 'Не удалось отправить заказ');
    }

    setOrderMessage('Заказ успешно отправлен! Скоро мы свяжемся с вами.');
    setCart([]);
    setCustomerName('');
    setCustomerPhone('');
    setFulfillment('Самовывоз');
    setDeliveryAddress('');
    setOrderComment('');

  } catch (error) {
    setOrderMessage(error.message || 'Ошибка отправки заказа.');
  } finally {
    setIsSubmitting(false);
  }
};




 
 


  return (
    <main>
      <div className="announcement">КАЛИНИНГРАД · ЗАВТРАКИ КАЖДЫЙ ДЕНЬ ДО 16:00</div>
      <header className="header">
        <a className="brand" href="#top" aria-label="Тильзит — на главную">Тильзит<span>®</span></a>
        <nav className="desktop-nav" aria-label="Главная навигация">
          <a href="#menu">Меню</a>
          <a href="#about">О кафе</a>
          <a href="#delivery">Доставка</a>
          <a href="#contacts">Контакты</a>
        </nav>
        <a className="header-cta" href="#menu">Выбрать завтрак <ArrowRight size={15} /></a>
        <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}>
          {menuOpen ? <X /> : <MenuIcon />}
        </button>
      </header>

      {menuOpen && (
        <nav className="mobile-nav" aria-label="Мобильная навигация">
          <a href="#menu" onClick={closeMenu}>Меню</a>
          <a href="#about" onClick={closeMenu}>О кафе</a>
          <a href="#delivery" onClick={closeMenu}>Доставка</a>
          <a href="#contacts" onClick={closeMenu}>Контакты</a>
        </nav>
      )}

      <section className="hero reveal" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> КАФЕ ЗАВТРАКОВ И БРАНЧЕЙ</p>
          <h1>Утро,<br /><em>которое</em><br />хочется<br className="mobile-break" /> продлить.</h1>
          <p className="hero-description">Место для неспешных завтраков, долгих разговоров и ещё одной чашки хорошего кофе.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#menu">Смотреть меню <ArrowRight size={16} /></a>
            <a className="text-link" href="#about">Познакомиться <ArrowDown size={15} /></a>
          </div>
          <div className="hero-note"><span className="note-dot" /> ОТКРЫТЫ КАЖДЫЙ ДЕНЬ <span>08:00 — 18:00</span></div>
        </div>
        <div className="hero-visual">
          <img src="https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=1400&q=90" alt="Красивый завтрак на столе в мягком утреннем свете" />
          <div className="image-caption"><span>01 / 03</span><span>ХОРОШЕЕ УТРО НАЧИНАЕТСЯ ЗДЕСЬ</span></div>
          <div className="round-stamp"><span>GOOD<br />MORNING</span><b>✳</b><span>ТИЛЬЗИТ · 2026</span></div>
        </div>
        <div className="hero-bottom"><span>КАЛИНИНГРАД, РОССИЯ</span><span>54°43' С.Ш. · 20°30' В.Д.</span></div>
      </section>

       <section className="intro section-wrap reveal" id="about">
        <p className="eyebrow">НЕ СПЕША. СО ВКУСОМ.</p>
        <div className="intro-grid">
          <h2>Здесь утро<br />становится <em>ритуалом.</em></h2>
          <p>Мы верим, что хороший день начинается с простых вещей: любимого завтрака, ароматного кофе и места, в котором хочется остаться чуть дольше.</p>
        </div>
      </section>

      <section className="menu-section section-wrap reveal" id="menu">
        <div className="section-heading">
          <div><p className="eyebrow">ЧТО СЕГОДНЯ НА СТОЛЕ</p><h2>Меню <em>Тильзит</em></h2></div>
          <a className="text-link" href="#delivery">Как заказать <ArrowRight size={15} /></a>
        </div>
        <div className="category-tabs" role="tablist" aria-label="Категории меню">
          {categories.map(category => (
            <button key={category} role="tab" aria-selected={activeCategory === category} className={activeCategory === category ? 'category active' : 'category'} onClick={() => setActiveCategory(category)}>{category}</button>
          ))}
        </div>
         
<div className="dish-grid">
  {dishes
    .filter(dish => dish.category === activeCategory)
    .map((dish, index) => (
      <article className="dish-card reveal" key={dish.name}>
        <div className="dish-image">
          <img src={dish.image} alt={dish.name} loading="lazy" />
          <span>{dish.tag}</span>
        </div>

        <div className="dish-info">
          <div>
            <h3>{dish.name}</h3>
            <p>{dish.description}</p>
          </div>
          <strong>{dish.price}</strong>
        </div>

        <button
          className="add-to-cart"
          onClick={() => addToCart(dish)}
        >
          + Добавить в корзину
        </button>
      </article>
    ))}
</div>

 
<div className="cart-section">
  <div className="cart-heading">
    <h2>Ваша <em>корзина</em></h2>
    <span>{cartCount} шт.</span>
  </div>

  {cart.length === 0 ? (
    <p className="cart-empty">
      {orderMessage || 'Пока здесь пусто. Выберите что-нибудь вкусное!'}
    </p>
  ) : (
    <>
      <div className="cart-items">
        {cart.map(item => (
          <div className="cart-item" key={item.name}>
            <div>
              <h3>{item.name}</h3>
              <p>{item.price}</p>
            </div>

            <div className="cart-controls">
              <button
                type="button"
                onClick={() => changeQuantity(item.name, -1)}
              >
                −
              </button>

              <span>{item.quantity}</span>

              <button
                type="button"
                onClick={() => changeQuantity(item.name, 1)}
              >
                +
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-total">
        <span>Итого</span>
        <strong>{cartTotal.toLocaleString('ru-RU')} ₽</strong>
      </div>

      <div className="checkout-form">
        <h2>Оформление <em>заказа</em></h2>
        <p>Оставьте свои данные, и мы подготовим ваш заказ.</p>

        <form onSubmit={submitOrder}>
          <label>
            Ваше имя
            <input
              type="text"
              value={customerName}
              onChange={e => setCustomerName(e.target.value)}
              placeholder="Как к вам обращаться?"
              required
            />
          </label>

          <label>
            Телефон
            <input
              type="tel"
              value={customerPhone}
              onChange={e => setCustomerPhone(e.target.value)}
              placeholder="+7 (___) ___-__-__"
              required
            />
          </label>

          <label>
            Способ получения
            <select
              value={fulfillment}
              onChange={e => setFulfillment(e.target.value)}
            >
              <option value="Самовывоз">Самовывоз</option>
              <option value="Доставка">Доставка</option>
            </select>
          </label>

          {fulfillment === 'Доставка' && (
            <label>
              Адрес доставки
              <input
                type="text"
                value={deliveryAddress}
                onChange={e => setDeliveryAddress(e.target.value)}
                placeholder="Улица, дом, квартира"
                required
              />
            </label>
          )}

          <label>
            Комментарий к заказу
            <textarea
              value={orderComment}
              onChange={e => setOrderComment(e.target.value)}
              placeholder="Пожелания к заказу..."
              rows="3"
            />
          </label>

          <button
            className="checkout-submit"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Отправляем...' : 'Подтвердить заказ'}
          </button>
        </form>

        {orderMessage && (
          <p className="order-message">{orderMessage}</p>
        )}
      </div>
    </>
  )}
</div>


        <p className="menu-disclaimer">Демонстрационное меню и цены — для учебного проекта. Состав и стоимость блюд будут уточнены.</p>
      </section>

      <section className="delivery-band reveal" id="delivery">
        <div className="delivery-inner">
          <div><p className="eyebrow">ВАШЕ УТРО — ВАШИ ПРАВИЛА</p><h2>Завтракать можно<br /><em>и дома.</em></h2><p>Соберём любимые блюда с собой или привезём к вашей двери.</p></div>
          <a className="button button-light" href="#contacts">Доставка и самовывоз <ArrowRight size={16} /></a>
        </div>
      </section>

      <footer id="contacts" className="footer section-wrap reveal">
        <div className="footer-top"><a className="brand footer-brand" href="#top">Тильзит<span>®</span></a><p>Хорошее утро<br />начинается здесь.</p></div>
        <div className="footer-grid">
          <div><p className="footer-label">МЫ ЗДЕСЬ</p><p><MapPin size={15} /> Калининград, Россия</p><p>Точный адрес уточняется</p></div>
          <div><p className="footer-label">КОГДА ЗАГЛЯНУТЬ</p><p><Clock3 size={15} /> Ежедневно · 08:00–18:00</p></div>
          <div><p className="footer-label">СЛЕДИТЕ ЗА НАМИ</p><a href="https://instagram.com" target="_blank" rel="noreferrer"><Camera size={15} /> Instagram</a></div>
        </div>
        <div className="footer-bottom"><span>© 2026 ТИЛЬЗИТ</span><span>КОНЦЕПТ ДЛЯ ПОРТФОЛИО</span><a href="#top">НАВЕРХ ↑</a></div>
      </footer>
    </main>
  );
}

export default App;