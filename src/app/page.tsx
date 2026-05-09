'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import styles from './page.module.css';

/* ─── data ─────────────────────────────────────────────── */
const menuItems = [
  {
    name: 'Signature Espresso',
    desc: 'A bold, rich espresso crafted with deep caramel undertones.',
    price: '$6.50',
    img: '/images/espresso.png',
    tag: 'Best Seller',
  },
  {
    name: 'Vanilla Cloud Latte',
    desc: 'Light, airy vanilla cream layered over espresso and warm milk.',
    price: '$8.40',
    img: '/images/vanilla.png',
    tag: 'Popular',
  },
  {
    name: 'Matcha Harmony',
    desc: 'Japanese matcha whisked with silky steamed milk.',
    price: '$9.80',
    img: '/images/matcha.png',
    tag: 'New',
  },
  {
    name: 'Blueberry Muffin',
    desc: 'Moist muffin with fresh berries and citrus zest.',
    price: '$6.20',
    img: '/images/muffin.png',
    tag: 'Bakery',
  },
];

const testimonials = [
  {
    quote:
      'A great place to work for a few hours. The environment is peaceful, Wi-Fi is reliable, and the staff is welcoming. Easy to settle in and stay.',
    name: 'Sophia Martinez',
    role: 'Remote Designer',
    rating: 5,
  },
  {
    quote:
      'The espresso here is unlike anything else in the city. Perfectly balanced, never bitter. I come every morning and it still amazes me.',
    name: 'Liam Chen',
    role: 'Freelance Writer',
    rating: 5,
  },
  {
    quote:
      'Beautiful interiors, exceptional coffee, and a team that genuinely cares. Cafenza feels like a second home to me.',
    name: 'Aria Patel',
    role: 'UX Researcher',
    rating: 5,
  },
];

const faqs = [
  { q: 'Can I reserve a table in advance?', a: 'Yes! You can reserve a table via our reservation page or by calling us directly. We recommend booking at least 24 hours in advance for weekends.' },
  { q: 'Do you serve dairy-free and vegan options?', a: 'Absolutely. We offer oat, almond, and soy milk alternatives for all our drinks. Our bakery section also features clearly labeled vegan items.' },
  { q: 'Where do you source your coffee beans from?', a: 'We partner with small-batch farms across Ethiopia, Colombia, and Guatemala — sourcing only specialty-grade, ethically harvested beans.' },
  { q: 'Can I work or hold meetings at the café?', a: 'Of course. We have high-speed Wi-Fi, dedicated power outlets at most seats, and private nooks ideal for focus work or casual meetings.' },
  { q: 'Are non-coffee beverages available?', a: 'Yes — from matcha and chai to fresh-pressed juices and herbal teas. We have something for every palate.' },
];

const blogPosts = [
  { date: 'Feb 25, 2026', title: 'The Art of Crafting the Perfect Cup', slug: '#blog' },
  { date: 'Apr 8, 2026', title: "Inside the Barista's Craft", slug: '#blog' },
  { date: 'Mar 13, 2026', title: 'Journey from Bean to Brew', slug: '#blog' },
];

const marqueeItems = [
  'Handcrafted Coffee', 'Warm Ambiance', 'Specialty Roasts', 'Work-Friendly Space',
  'Seasonal Menu', 'Ethical Sourcing', 'Daily Fresh Pastries', 'Free Wi-Fi',
];

/* ─── helpers ───────────────────────────────────────────── */
function Stars({ count }: { count: number }) {
  return (
    <div className={styles.stars} aria-label={`${count} stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <span key={i}>★</span>
      ))}
    </div>
  );
}

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

/* ─── page ──────────────────────────────────────────────── */
export default function Home() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const heritage = useInView();
  const menu = useInView();
  const workspace = useInView();
  const cta = useInView();
  const blog = useInView();
  const faqRef = useInView();

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* ── Hero ───────────────────────────────────────────── */}
      <section className={styles.hero} id="home">
        <div className={styles.heroOverlay} />
        <Image
          src="/images/hero_coffee.png"
          alt="Cafenza – warm café atmosphere"
          fill
          priority
          style={{ objectFit: 'cover', objectPosition: 'center' }}
        />
        <div className={`${styles.heroContent} container`}>
          <p className={`section-label fade-in ${styles.heroLabel}`}>Welcome to Cafenza</p>
          <h1 className={`section-title ${styles.heroTitle} fade-in delay-1`}>
            Handcrafted coffee,<br />warm ambiance, and<br />moments worth remembering.
          </h1>
          <div className={`${styles.heroCtas} fade-in delay-2`}>
            <a href="#reservation" className="btn-primary">
              Reserve Table →
            </a>
            <a href="#ambience" className="btn-secondary">
              Explore Ambience
            </a>
          </div>
        </div>
        <div className={styles.heroScroll}>
          <span className={styles.heroScrollLine} />
          <span className={styles.heroScrollText}>Scroll</span>
        </div>
      </section>

      {/* ── Marquee ────────────────────────────────────────── */}
      <div className={styles.marqueeWrapper} aria-hidden="true">
        <div className={styles.marqueeTrack}>
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className={styles.marqueeItem}>
              <span className={styles.marqueeDot}>✦</span> {item}
            </span>
          ))}
        </div>
      </div>

      {/* ── Heritage ───────────────────────────────────────── */}
      <section
        id="about"
        className={styles.heritage}
        ref={heritage.ref}
      >
        <div className="container">
          <div className={styles.heritageGrid}>
            <div className={`${styles.heritageImg} ${heritage.visible ? styles.visible : ''}`}>
              <Image
                src="/images/interior.png"
                alt="Cafenza heritage – coffee craftsmanship"
                fill
                style={{ objectFit: 'cover' }}
              />
              <div className={styles.heritageBadge}>
                <span className={styles.heritageBadgeNum}>8+</span>
                <span className={styles.heritageBadgeLabel}>Years of Passion</span>
              </div>
            </div>

            <div className={`${styles.heritageText} ${heritage.visible ? styles.visible : ''}`}>
              <p className="section-label">Our Heritage</p>
              <h2 className={`section-title ${styles.heritageTitle}`}>
                Inspired by heritage<br />
                <em>Crafted with precision</em>
              </h2>
              <p className={`section-subtitle ${styles.heritagePara}`}>
                Our café combines exceptional coffee with comfort. Every detail — from our
                beans to our interiors — reflects our commitment to more than just a beverage.
                It's about creating a space where guests can relax, connect, and enjoy
                meaningful moments.
              </p>
              <a href="#about" className="btn-secondary">Know More</a>

              <div className={styles.stats}>
                {[
                  { num: '15K+', label: 'Cups served to happy guests every month.' },
                  { num: '8+ Years', label: 'Of passion for coffee & rooted hospitality.' },
                  { num: '98%', label: 'Loyal guests inspired by our experience.' },
                ].map((s) => (
                  <div key={s.num} className={styles.stat}>
                    <span className={styles.statNum}>{s.num}</span>
                    <span className={styles.statLabel}>{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Signature Menu ─────────────────────────────────── */}
      <section id="menu" className={styles.menuSection} ref={menu.ref}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <p className="section-label">Signature Menu</p>
            <h2 className="section-title">Handpicked selections<br />loved by our guests</h2>
          </div>

          <div className={`${styles.menuGrid} ${menu.visible ? styles.visible : ''}`}>
            {menuItems.map((item, i) => (
              <div key={item.name} className={styles.menuCard} style={{ animationDelay: `${i * 0.1}s` }}>
                <div className={styles.menuCardImg}>
                  <Image
                    src={item.img}
                    alt={item.name}
                    fill
                    style={{ objectFit: 'cover' }}
                  />
                  <span className={styles.menuTag}>{item.tag}</span>
                </div>
                <div className={styles.menuCardBody}>
                  <div className={styles.menuCardTop}>
                    <h3 className={styles.menuCardName}>{item.name}</h3>
                    <span className={styles.menuCardPrice}>{item.price}</span>
                  </div>
                  <p className={styles.menuCardDesc}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.menuCta}>
            <a href="#menu" className="btn-primary">Explore Our Menu →</a>
          </div>
        </div>
      </section>

      {/* ── Workspace ──────────────────────────────────────── */}
      <section id="workspace" className={styles.workspace} ref={workspace.ref}>
        <div className="container">
          <div className={styles.workspaceGrid}>
            <div className={`${styles.workspaceText} ${workspace.visible ? styles.visible : ''}`}>
              <p className="section-label">Café Workspace</p>
              <h2 className={`section-title ${styles.workspaceTitle}`}>
                Designed for Work,<br />Comfort &amp; Inspiration
              </h2>
              <p className={styles.workspaceSub}>
                A space where productivity &amp; ideas grow naturally
              </p>
              <p className={`section-subtitle`}>
                From morning sessions to quiet afternoons, our café offers an atmosphere
                of comfort and calm where ideas flow naturally &amp; effortlessly.
              </p>

              <div className={styles.workspaceFeatures}>
                {[
                  { icon: '⚡', label: 'Free Power Access', desc: 'Outlets at every seat' },
                  { icon: '📶', label: 'Work Friendly', desc: 'High-speed Wi-Fi included' },
                  { icon: '🌿', label: 'Calm Space', desc: 'Distraction-free environment' },
                ].map((f) => (
                  <div key={f.label} className={styles.workspaceFeature}>
                    <span className={styles.featureIcon}>{f.icon}</span>
                    <div>
                      <strong className={styles.featureLabel}>{f.label}</strong>
                      <span className={styles.featureDesc}>{f.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className={`${styles.workspaceImgWrap} ${workspace.visible ? styles.visible : ''}`}>
              <Image
                src="/images/interior.png"
                alt="Cafenza workspace – productive café environment"
                fill
                style={{ objectFit: 'cover' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ───────────────────────────────────── */}
      <section className={styles.testimonials}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <p className="section-label">Guest Experience</p>
            <h2 className="section-title">Words That Reflect<br />Our Guests&apos; Experiences</h2>
          </div>

          <div className={styles.testimonialSlider}>
            {testimonials.map((t, i) => (
              <div
                key={i}
                className={`${styles.testimonialCard} ${i === activeTestimonial ? styles.testimonialActive : ''}`}
              >
                <Stars count={t.rating} />
                <blockquote className={styles.testimonialQuote}>
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <div className={styles.testimonialAuthor}>
                  <div className={styles.testimonialAvatar}>
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <strong className={styles.testimonialName}>{t.name}</strong>
                    <span className={styles.testimonialRole}>{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.testimonialDots}>
            {testimonials.map((_, i) => (
              <button
                key={i}
                className={`${styles.dot} ${i === activeTestimonial ? styles.dotActive : ''}`}
                aria-label={`Testimonial ${i + 1}`}
                onClick={() => setActiveTestimonial(i)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ─────────────────────────────────────── */}
      <section id="reservation" className={styles.ctaBanner} ref={cta.ref}>
        <div className={styles.ctaOverlay} />
        <Image
          src="/images/ambience1.png"
          alt="Reserve your table at Cafenza"
          fill
          style={{ objectFit: 'cover', objectPosition: 'center' }}
        />
        <div className={`container ${styles.ctaContent} ${cta.visible ? styles.visible : ''}`}>
          <p className="section-label" style={{ color: 'var(--accent)' }}>Reserve a Table</p>
          <h2 className={`section-title ${styles.ctaTitle}`}>
            Begin Your Coffee<br />
            <em>Experience with Us</em>
          </h2>
          <p className={styles.ctaSubtitle}>
            Step into a space where refined ambiance, masterfully crafted coffee, and
            impeccable hospitality await you.
          </p>
          <div className={styles.ctaMeta}>
            <span>⭐ 4.9 Rating · 10k+ Guests</span>
            <span>🕐 Open Daily · 8AM – 11PM</span>
          </div>
          <div className={styles.ctaButtons}>
            <a href="#reservation" className="btn-primary">Reserve Your Table →</a>
            <a href="#menu" className="btn-secondary">View Menu</a>
          </div>
        </div>
      </section>

      {/* ── Ambience Gallery ───────────────────────────────── */}
      <section id="ambience" className={styles.gallery}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <p className="section-label">Refined Ambience</p>
            <h2 className="section-title">Moments Captured in<br />Our Beautiful Café</h2>
          </div>
          <div className={styles.galleryGrid}>
            {[
              { src: '/images/ambience1.png', span: 'wide', alt: 'Warm café corner' },
              { src: '/images/interior.png', span: 'tall', alt: 'Café interior' },
              { src: '/images/hero_coffee.png', span: 'normal', alt: 'Coffee art' },
              { src: '/images/espresso.png', span: 'normal', alt: 'Espresso shot' },
            ].map((img) => (
              <div key={img.src} className={`${styles.galleryItem} ${styles[img.span]}`}>
                <Image src={img.src} alt={img.alt} fill style={{ objectFit: 'cover' }} />
                <div className={styles.galleryItemOverlay} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Blog ───────────────────────────────────────────── */}
      <section id="blog" className={styles.blogSection} ref={blog.ref}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <p className="section-label">Coffee Journal</p>
            <h2 className="section-title">Insights on coffee,<br />culture &amp; living</h2>
          </div>

          <div className={`${styles.blogGrid} ${blog.visible ? styles.visible : ''}`}>
            {blogPosts.map((post, i) => (
              <a
                key={post.slug + i}
                href={post.slug}
                className={styles.blogCard}
                style={{ animationDelay: `${i * 0.12}s` }}
              >
                <div className={styles.blogCardImg}>
                  <Image
                    src={['/images/hero_coffee.png', '/images/interior.png', '/images/ambience1.png'][i]}
                    alt={post.title}
                    fill
                    style={{ objectFit: 'cover' }}
                  />
                </div>
                <div className={styles.blogCardBody}>
                  <span className={styles.blogDate}>{post.date}</span>
                  <h3 className={styles.blogTitle}>{post.title}</h3>
                  <span className={styles.blogRead}>Read more →</span>
                </div>
              </a>
            ))}
          </div>

          <div className={styles.menuCta}>
            <a href="#blog" className="btn-secondary">Explore Our Journal</a>
          </div>
        </div>
      </section>

      {/* ── FAQ ────────────────────────────────────────────── */}
      <section className={styles.faqSection} ref={faqRef.ref}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <p className="section-label">FAQ</p>
            <h2 className="section-title">Your Questions About<br />Our Café Answered</h2>
          </div>

          <div className={`${styles.faqList} ${faqRef.visible ? styles.visible : ''}`}>
            {faqs.map((faq, i) => (
              <div
                key={i}
                className={`${styles.faqItem} ${activeFaq === i ? styles.faqOpen : ''}`}
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                <button
                  className={styles.faqQuestion}
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  aria-expanded={activeFaq === i}
                >
                  <span>{faq.q}</span>
                  <span className={styles.faqIcon}>{activeFaq === i ? '−' : '+'}</span>
                </button>
                <div className={styles.faqAnswer}>
                  <p>{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
