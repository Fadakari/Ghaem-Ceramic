import Link from "next/link";
export default function HomePage(){
 return <>
 <section className="hero"><div className="container">
  <div className="hero-grid">
   <div><div className="eyebrow">DOMIER MAHAN PARS · ADVANCED MATERIALS</div>
    <h1>استحکامِ مهندسی،<br/><em>در وزنِ کمتر.</em></h1>
    <p className="hero-copy">دومیر ماهان پارس، تولیدکننده پروفیل‌های فیبر کربن؛ ترکیبی از وزن بسیار کم، استحکام کششی بالا و سختی قابل‌توجه برای کاربردهای مهندسی.</p>
    <div className="actions"><Link className="btn btn-primary" href="/products">آشنایی با پروفیل‌ها <span>←</span></Link><Link className="btn btn-outline" href="/contact">درخواست مشاوره</Link></div>
   </div>
   <div className="hero-art"><span className="hero-index">01 / MATERIAL STUDY</span>
    <svg viewBox="0 0 620 390" role="img" aria-label="نمای شماتیک پروفیل‌های فیبر کربن">
     <defs><linearGradient id="carbon" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#515154"/><stop offset=".48" stopColor="#171719"/><stop offset="1" stopColor="#080809"/></linearGradient><pattern id="weave" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M0 0L9 9M9 0L0 9" stroke="#aaa" strokeOpacity=".13" strokeWidth=".7"/></pattern></defs>
     <g transform="translate(40 48) skewY(24)"><path d="M20 20H450V68H20Z" fill="url(#carbon)"/><path d="M20 20H450V68H20Z" fill="url(#weave)"/><path d="M20 20H450" stroke="#858588" strokeWidth="2"/><path d="M450 20l42 18v48l-42-18Z" fill="#252527"/><path d="M20 68l42 18h430" fill="none" stroke="#777" strokeWidth="2"/></g>
     <g transform="translate(100 155) skewY(24)"><path d="M0 0H330V28H280V112H50V28H0Z" fill="url(#carbon)" stroke="#777" strokeWidth="2"/><path d="M0 0H330V28H280V112H50V28H0Z" fill="url(#weave)"/><path d="M50 28V112M280 28V112" stroke="#9b9b9d" strokeWidth="2"/></g>
     <g transform="translate(390 72) skewY(24)"><path d="M0 0H130V38H100V110H30V38H0Z" fill="url(#carbon)" stroke="#777" strokeWidth="2"/><path d="M0 0H130V38H100V110H30V38H0Z" fill="url(#weave)"/></g>
    </svg><span className="art-caption">CARBON FIBRE PROFILES</span>
   </div>
  </div>
  <div className="stat-strip"><div className="stat"><strong>1.6</strong><span>چگالی تقریبی · g/cm³</span></div><div className="stat"><strong>1500+</strong><span>استحکام کششی · MPa</span></div><div className="stat"><strong>120+</strong><span>مدول الاستیسیته · GPa</span></div><div className="stat"><strong>5–7×</strong><span>نسبت استحکام به وزن در برابر فولاد</span></div></div>
 </div></section>
 <section className="section section-white"><div className="container"><div className="section-head"><div><div className="section-kicker">PRODUCT RANGE</div><h2>پروفیل، متناسب با نیاز پروژه</h2></div><p>مقاطع مهندسی فیبر کربن برای زمانی که کاهش وزن، استحکام و پایداری سازه اهمیت دارد.</p></div>
  <div className="product-grid"><article className="product-card"><span className="product-num">01 / U PROFILE</span><div><h3>پروفیل U</h3><p>مقطع باز با کاربردهای سازه‌ای و نگهدارنده</p><Link className="text-link" href="/products">مشاهده جزئیات ←</Link></div></article><article className="product-card"><span className="product-num">02 / CHANNEL</span><div><h3>پروفیل ناودانی</h3><p>راهکاری سبک برای ساختارهای مهندسی</p><Link className="text-link" href="/products">مشاهده جزئیات ←</Link></div></article><article className="product-card"><span className="product-num">03 / CUSTOM</span><div><h3>مقاطع سفارشی</h3><p>بررسی نیاز پروژه و امکان‌سنجی مقطع موردنظر</p><Link className="text-link" href="/contact">ثبت درخواست ←</Link></div></article></div>
 </div></section>
 <section className="section"><div className="container split"><div className="editorial-panel"><div className="section-kicker">WHY CARBON FIBRE</div><h2>وقتی وزن کمتر،<br/>تفاوت ایجاد می‌کند.</h2><p>فیبر کربن با چگالی پایین و خواص مکانیکی قابل‌توجه، امکان طراحی سازه‌هایی سبک‌تر و در عین حال مستحکم را فراهم می‌کند.</p></div>
 <div className="feature-list"><div className="feature"><span className="feature-no">01</span><div><h3>وزن بسیار کم</h3><p>چگالی حدود ۱٫۶ گرم بر سانتی‌متر مکعب؛ به‌مراتب سبک‌تر از فولاد و آلومینیوم.</p></div></div><div className="feature"><span className="feature-no">02</span><div><h3>استحکام کششی بالا</h3><p>استحکام کششی اعلام‌شده بیش از ۱۵۰۰ مگاپاسکال.</p></div></div><div className="feature"><span className="feature-no">03</span><div><h3>سختی و پایداری</h3><p>مدول الاستیسیته بیش از ۱۲۰ گیگاپاسکال.</p></div></div><Link className="text-link" href="/technology">آشنایی با ویژگی‌های فنی ←</Link></div></div></section>
 <section className="section section-white"><div className="container section-head"><div><div className="section-kicker">LET’S DISCUSS YOUR PROJECT</div><h2>برای انتخاب مقطع مناسب،<br/>با ما در ارتباط باشید.</h2></div><Link className="btn btn-primary" href="/contact">تماس با دومیر ماهان پارس ←</Link></div></section>
 </>;
}