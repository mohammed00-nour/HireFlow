
import { Link } from "react-router-dom";


export default function Hero (){
  const heroBg =
    "https://res.cloudinary.com/dv6aotwvd/image/upload/v1796193227/%D9%85%D9%82%D8%A7%D8%A8%D9%84%D8%A9-%D8%B9%D9%85%D9%842_iopt32.png";

  return (
    <section
      className="hero hero-bg bg-cover bg-center bg-no-repeat bg-fixed relative flex items-center justify-center min-h-screen"
      style={{ backgroundImage: `url("${heroBg}")` }}
    >
      <div className="hero-overlay">
        <div className="hero-container">
          <div className="hero-content">
            <span className="hero-badge">
              <span className="hero-badge-dot"></span>
              منصتك الذكية للتوظيف
            </span>

            <h1 className="hero-title text-4xl md:text-5xl lg:text-6xl font-bold mb-4  text-white ">
              فرصتك المهنية
              <span> تبدأ من هنا</span>
            </h1>

            <p>
              اكتشف آلاف الفرص الوظيفية، وتواصل مع أفضل الشركات،
              وخطّط لمستقبلك المهني مع HireFlow.
            </p>

            <div className="hero-actions">
              <Link to="/jobs" className="hero-primary-btn">
                اكتشف الوظائف
              </Link>

              <Link to="/register" className="hero-secondary-btn">
                أنشئ حسابك
              </Link>
            </div>

            <div className="hero-trust">
              <span>خطوتك الأولى نحو مستقبل أفضل</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


