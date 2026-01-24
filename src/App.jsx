import './App.css'

const menuItems = [
  {
    name: 'Fire-Roasted Margherita',
    description: 'San Marzano tomatoes, basil oil, buffalo mozzarella, sea salt.',
    price: '$14',
    tag: 'Classic'
  },
  {
    name: 'Truffle Funghi',
    description: 'Roasted mushrooms, caramelized onions, ricotta cream, white truffle drizzle.',
    price: '$18',
    tag: 'Chef’s pick'
  },
  {
    name: 'Smoky Calabrese',
    description: 'Spicy calabrese, charred peppers, hot honey, aged provolone.',
    price: '$17',
    tag: 'Spicy'
  },
  {
    name: 'Garden Bianca',
    description: 'Garlic cream base, roasted broccolini, zucchini ribbons, lemon zest.',
    price: '$16',
    tag: 'Veggie'
  },
  {
    name: 'BBQ Ember',
    description: 'House BBQ glaze, slow-smoked chicken, pickled onions, cilantro.',
    price: '$17',
    tag: 'Signature'
  },
  {
    name: 'Midnight Pepperoni',
    description: 'Cup-and-char pepperoni, chili flakes, pecorino finish.',
    price: '$15',
    tag: 'Bestseller'
  }
]

const specials = [
  {
    title: 'Wood-Fired Weeknight',
    detail: '2 pizzas + ember salad + sparkling lemonade',
    price: '$42',
    badge: 'For 2-3',
    accent: 'Warm and shareable for cozy nights.'
  },
  {
    title: 'Family Feast',
    detail: '3 pizzas + focaccia knots + tiramisu tray',
    price: '$65',
    badge: 'Family size',
    accent: 'Everything for an effortless table.'
  },
  {
    title: 'After-Hours Box',
    detail: 'Midnight Pepperoni + garlic chili dip + cold brew cola',
    price: '$22',
    badge: 'Late-night',
    accent: 'Built for game nights and movie marathons.'
  }
]

const steps = [
  'Pick your pies or let our chef curate for you.',
  'Choose pick-up or delivery time in two taps.',
  'We fire at 900°F for a perfect char and fast send-off.',
  'Track every step and enjoy while it’s still singing hot.'
]

const testimonials = [
  {
    quote: 'Crisp, airy crust with a blistered edge—tastes like Naples on a Friday night.',
    name: 'Maya L.',
    title: 'Food Editor'
  },
  {
    quote: 'Their hot honey drizzle is unreal. We order every single week.',
    name: 'Jordan P.',
    title: 'Regular since 2021'
  },
  {
    quote: 'Fast delivery, still steaming when it arrives. The truffle pizza is a must.',
    name: 'Priya K.',
    title: 'Late-night fan'
  }
]

function App() {
  return (
    <div className="page">
      <header className="topbar">
        <div className="brand">Ember Pizza Co.</div>
        <nav>
          <a href="#menu">Menu</a>
          <a href="#specials">Specials</a>
          <a href="#how">How it works</a>
          <a href="#stories">Stories</a>
        </nav>
        <button className="cta ghost">Book a table</button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-text">
            <p className="eyebrow">Wood-fired. Hand-stretched. Always crackling.</p>
            <h1>Pizza crafted for the perfect night in—or out.</h1>
            <p className="lede">
              Slow-fermented dough, bold toppings, and a blistered crust baked at 900°F. Ready in
              minutes, delivered at peak heat.
            </p>
            <div className="hero-actions">
              <button className="cta primary">Order now</button>
              <button className="cta outline">View full menu</button>
            </div>
            <div className="stats">
              <div>
                <strong>15k+</strong>
                <span>pizzas fired this year</span>
              </div>
              <div>
                <strong>900°F</strong>
                <span>stone-deck oven heat</span>
              </div>
              <div>
                <strong>30 min</strong>
                <span>from oven to your door</span>
              </div>
            </div>
          </div>
          <div className="hero-card">
            <div className="card-top">
              <p className="badge">Tonight&apos;s pick</p>
              <h3>Smoky Calabrese</h3>
              <p className="card-desc">
                Spicy calabrese, charred peppers, smoked provolone, and a streak of hot honey to
                finish.
              </p>
            </div>
            <div className="card-bottom">
              <div>
                <span className="meta">Ready in</span>
                <strong>12 minutes</strong>
              </div>
              <div>
                <span className="meta">Pairs with</span>
                <strong>Charred Caesar</strong>
              </div>
              <button className="cta small">Add to order</button>
            </div>
            <div className="hero-image" aria-hidden="true" />
          </div>
        </section>

        <section className="section" id="menu">
          <div className="section-header">
            <p className="eyebrow">Menu highlights</p>
            <h2>Built on fire, layered with flavor.</h2>
            <p className="muted">
              Classics with a modern edge, balanced with bright, slow-cooked, and charred notes.
            </p>
          </div>
          <div className="grid menu-grid">
            {menuItems.map((item) => (
              <article key={item.name} className="menu-card">
                <div className="menu-card-head">
                  <h3>{item.name}</h3>
                  <span className="pill">{item.tag}</span>
                </div>
                <p className="muted">{item.description}</p>
                <div className="menu-card-foot">
                  <span className="price">{item.price}</span>
                  <button className="text-button">Add</button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section muted-bg" id="specials">
          <div className="section-header">
            <p className="eyebrow">Combos & specials</p>
            <h2>Curated boxes for every kind of night.</h2>
            <p className="muted">
              Thoughtfully paired pies, sides, and sweets—so dinner feels effortless.
            </p>
          </div>
          <div className="grid specials-grid">
            {specials.map((deal) => (
              <article key={deal.title} className="special-card">
                <div className="special-head">
                  <span className="pill soft">{deal.badge}</span>
                  <h3>{deal.title}</h3>
                  <p className="muted">{deal.detail}</p>
                </div>
                <div className="special-foot">
                  <div className="accent">{deal.accent}</div>
                  <div className="price">{deal.price}</div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="how">
          <div className="section-header">
            <p className="eyebrow">How it works</p>
            <h2>From dough to door in four steps.</h2>
          </div>
          <div className="steps">
            {steps.map((step, index) => (
              <div key={step} className="step">
                <div className="step-number">0{index + 1}</div>
                <p>{step}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section muted-bg" id="stories">
          <div className="section-header">
            <p className="eyebrow">Guest stories</p>
            <h2>People who crave the crackle.</h2>
          </div>
          <div className="grid testimonials">
            {testimonials.map((item) => (
              <article key={item.name} className="testimonial-card">
                <p className="quote">“{item.quote}”</p>
                <div className="credit">
                  <strong>{item.name}</strong>
                  <span className="muted">{item.title}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="cta-banner" id="order">
          <div>
            <p className="eyebrow">Ready when you are</p>
            <h2>Order now and we’ll fire it fresh.</h2>
            <p className="muted">
              Pick-up in 15 or schedule delivery. Add dips, salads, and desserts in one tap.
            </p>
          </div>
          <div className="cta-actions">
            <button className="cta primary">Start order</button>
            <button className="cta outline">Catering & events</button>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="brand">Ember Pizza Co.</div>
        <p className="muted">Open daily · 11a — 11p · Wood-fired since 2018.</p>
        <div className="footer-links">
          <a href="#menu">Menu</a>
          <a href="#specials">Specials</a>
          <a href="#how">How it works</a>
          <a href="#order">Order</a>
        </div>
      </footer>
    </div>
  )
}

export default App
