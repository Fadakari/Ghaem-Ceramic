import Link from "next/link";
export default function Footer(){
 return <footer className="site-footer"><div className="container">
  <div className="footer-grid">
   <div><div className="footer-brand">DOMIER</div><p>دومیر ماهان پارس<br/>تولیدکننده پروفیل‌های فیبر کربن در ایران</p></div>
   <div><div className="footer-title">دسترسی سریع</div><div className="footer-links"><Link href="/about">درباره شرکت</Link><Link href="/products">محصولات</Link><Link href="/specs">مشخصات فنی</Link><Link href="/contact">تماس با ما</Link></div></div>
   <div><div className="footer-title">ارتباط با ما</div><p>کاشان، بلوار ملاصدرا، تقاطع طالقانی، جنب جرثقیل فخرایی</p><p><a href="tel:03155505061">031 5550 5061</a></p><p><a href="tel:09132613002">مدیر فنی: 0913 261 3002</a></p></div>
  </div>
  <div className="footer-bottom"><span>© دومیر ماهان پارس · تمامی حقوق محفوظ است.</span><span>DOMIER MAHAN PARS</span></div>
 </div></footer>;
}