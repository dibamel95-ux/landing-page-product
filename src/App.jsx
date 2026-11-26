import { useState } from "react";
import "./App.css";

const landingConfig = {
  brandName: "Natura",
  brandHighlight: "Glow.",
  footerTagline: "الجمال يبدأ بالاهتمام بنفسك ✿",
  copyright: "© 2026 NaturaGlow. All rights reserved.",
  hero: {
    eyebrow: "✦ عناية طبيعية لبشرتك",
    titleLine1: "بشرة مشرقة،",
    titleLine2: "تبدأ بالعناية",
    description:
      "اكتشفي سر الإشراقة الطبيعية مع تركيبة مصممة لتمنح بشرتك عناية يومية مميزة.",
    basePrice: 2500,
    priceNote: "للقطعة الواحدة",
    ctaText: "اكتشفي العروض",
    trustBadges: ["✓ الدفع عند الاستلام", "✓ توصيل متوفر"],
    imageUrl:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=900",
    imageAlt: "منتج العناية بالبشرة",
    floatingCard: {
      icon: "✦",
      title: "عناية يومية",
      subtitle: "لإشراقة طبيعية",
    },
  },
  benefits: [
    {
      id: 1,
      icon: "✿",
      title: "تركيبة مميزة",
      description: "مكونات مختارة بعناية لتناسب روتينك اليومي.",
    },
    {
      id: 2,
      icon: "♡",
      title: "عناية لطيفة",
      description: "امنحي بشرتك الاهتمام الذي تستحقه.",
    },
    {
      id: 3,
      icon: "✧",
      title: "سهولة الاستخدام",
      description: "خطوة بسيطة ضمن روتين العناية الخاص بك.",
    },
  ],
  offers: [
    {
      id: 1,
      quantity: 1,
      price: 2500,
      title: "قطعة واحدة",
      description: "للتجربة الأولى",
    },
    {
      id: 2,
      quantity: 2,
      price: 4500,
      title: "قطعتان",
      description: "الأكثر اختياراً",
      popular: true,
    },
    {
      id: 3,
      quantity: 3,
      price: 6200,
      title: "3 قطع",
      description: "أفضل قيمة",
    },
  ],
  orderNotes: [
    {
      id: 1,
      title: "الدفع عند الاستلام",
      subtitle: "ادفعي عند وصول طلبك.",
    },
    {
      id: 2,
      title: "تأكيد الطلب",
      subtitle: "نتواصل معك لتأكيد التفاصيل.",
    },
  ],
};

const initialFormState = {
  name: "",
  phone: "",
  wilaya: "",
  address: "",
};

const ALGERIAN_PHONE_REGEX = /^0[5-7][0-9]{8}$/;

export default function App() {
  const [selectedOfferId, setSelectedOfferId] = useState(2);
  const [form, setForm] = useState(initialFormState);
  const [phoneError, setPhoneError] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const { brandName, brandHighlight, hero, benefits, offers, orderNotes } =
    landingConfig;

  const currentOffer =
    offers.find((offer) => offer.id === selectedOfferId) || offers[0];

  const handleFieldChange = (e) => {
    const { name, value } = e.target;

    if (name === "phone" && phoneError) {
      setPhoneError("");
    }

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleOrderSubmit = (e) => {
    e.preventDefault();

    if (!ALGERIAN_PHONE_REGEX.test(form.phone.trim())) {
      setPhoneError("يرجى إدخال رقم هاتف صحيح (مثال: 0550123456).");
      return;
    }

    setPhoneError("");
    setIsSubmitted(true);
  };

  const handleResetOrder = () => {
    setIsSubmitted(false);
    setPhoneError("");
    setForm(initialFormState);
  };

  return (
    <div className="page" dir="rtl">
      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#" className="logo">
          {brandName}
          <span>{brandHighlight}</span>
        </a>

        <div className="nav-links">
          <a href="#benefits">المميزات</a>
          <a href="#offers">العروض</a>
          <a href="#order">اطلبي الآن</a>
        </div>

        <a href="#order" className="nav-btn">
          اطلبي الآن ↗
        </a>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">{hero.eyebrow}</span>

          <h1>
            {hero.titleLine1}
            <br />
            <span>{hero.titleLine2}</span>
          </h1>

          <p>{hero.description}</p>

          <div className="hero-price">
            <strong>{hero.basePrice.toLocaleString("en-US")} دج</strong>
            <span>{hero.priceNote}</span>
          </div>

          <a href="#offers" className="primary-btn">
            {hero.ctaText} <span>←</span>
          </a>

          <div className="hero-trust">
            {hero.trustBadges.map((badge) => (
              <span key={badge}>{badge}</span>
            ))}
          </div>
        </div>

        <div className="hero-image">
          <div className="image-circle" aria-hidden="true"></div>

          <img src={hero.imageUrl} alt={hero.imageAlt} />

          <div className="floating-card">
            <span>{hero.floatingCard.icon}</span>
            <div>
              <strong>{hero.floatingCard.title}</strong>
              <small>{hero.floatingCard.subtitle}</small>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="benefits section" id="benefits">
        <div className="section-heading">
          <span>WHY NATURAGLOW</span>
          <h2>لماذا تختارين منتجنا؟</h2>
          <p>عناية بسيطة، لتفاصيل تصنع الفرق.</p>
        </div>

        <div className="benefit-grid">
          {benefits.map((benefit) => (
            <article className="benefit-card" key={benefit.id}>
              <div className="benefit-icon">{benefit.icon}</div>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* OFFERS */}
      <section className="offers section" id="offers">
        <div className="section-heading">
          <span>SPECIAL OFFERS</span>
          <h2>اختاري الباقة المناسبة لك</h2>
          <p>كلما اخترت كمية أكبر، استفدت من سعر أفضل.</p>
        </div>

        <div className="offer-grid">
          {offers.map((offer) => {
            const isSelected = selectedOfferId === offer.id;

            return (
              <button
                key={offer.id}
                type="button"
                className={`offer-card ${isSelected ? "active" : ""}`}
                onClick={() => setSelectedOfferId(offer.id)}
              >
                {offer.popular && <span className="popular">الأكثر طلباً</span>}

                <div className="offer-check">{isSelected ? "✓" : ""}</div>

                <h3>{offer.title}</h3>
                <p>{offer.description}</p>

                <strong>{offer.price.toLocaleString("en-US")} دج</strong>

                <small>{offer.quantity} × منتج</small>
              </button>
            );
          })}
        </div>

        <div className="selected-summary">
          <span>الباقة المختارة: {currentOffer.quantity} قطعة</span>
          <strong>{currentOffer.price.toLocaleString("en-US")} دج</strong>
        </div>
      </section>

      {/* ORDER */}
      <section className="order-section section" id="order">
        <div className="order-info">
          <span className="eyebrow">YOUR ORDER</span>
          <h2>خطوتك الأولى نحو عناية أفضل</h2>
          <p>املئي معلوماتك وسنتواصل معك لتأكيد طلبك.</p>

          {orderNotes.map((note) => (
            <div className="order-note" key={note.id}>
              <span>✓</span>
              <div>
                <strong>{note.title}</strong>
                <small>{note.subtitle}</small>
              </div>
            </div>
          ))}
        </div>

        <div className="order-form">
          {isSubmitted ? (
            <div className="success-message">
              <div className="success-icon">✓</div>
              <h2>تم تسجيل طلبك!</h2>
              <p>
                شكراً {form.name}، طلبك ({currentOffer.title}) بقيمة{" "}
                {currentOffer.price.toLocaleString("en-US")} دج جاهز للتأكيد.
              </p>
              <button
                type="button"
                onClick={handleResetOrder}
                className="primary-btn"
              >
                العودة
              </button>
            </div>
          ) : (
            <>
              <h3>معلومات الطلب</h3>

              <form onSubmit={handleOrderSubmit}>
                <label htmlFor="order-name">الاسم الكامل</label>
                <input
                  id="order-name"
                  name="name"
                  value={form.name}
                  onChange={handleFieldChange}
                  placeholder="أدخلي اسمك الكامل"
                  required
                />

                <label htmlFor="order-phone">رقم الهاتف</label>
                <input
                  id="order-phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleFieldChange}
                  placeholder="05XXXXXXXX"
                  pattern="0[5-7][0-9]{8}"
                  required
                />
                {phoneError && (
                  <small className="error-text">{phoneError}</small>
                )}

                <label htmlFor="order-wilaya">الولاية</label>
                <input
                  id="order-wilaya"
                  name="wilaya"
                  value={form.wilaya}
                  onChange={handleFieldChange}
                  placeholder="مثلاً: عنابة"
                  required
                />

                <label htmlFor="order-address">العنوان</label>
                <textarea
                  id="order-address"
                  name="address"
                  value={form.address}
                  onChange={handleFieldChange}
                  placeholder="البلدية والحي..."
                  required
                />

                <div className="total">
                  <span>المجموع</span>
                  <strong>
                    {currentOffer.price.toLocaleString("en-US")} دج
                  </strong>
                </div>

                <button className="submit-btn" type="submit">
                  تأكيد الطلب ←
                </button>

                <small className="privacy">
                  معلوماتك تستخدم فقط لمعالجة طلبك.
                </small>
              </form>
            </>
          )}
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <a href="#" className="logo">
          {brandName}
          <span>{brandHighlight}</span>
        </a>
        <p>{landingConfig.footerTagline}</p>
        <small>{landingConfig.copyright}</small>
      </footer>
    </div>
  );
}
