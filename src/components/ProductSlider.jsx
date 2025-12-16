import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

export default function ProductSlider() {
  const items = [
    {
      title: "digital credit Loan",
      desc: "In today’s modern financial market, borrowers expect convenience and speed...",
      img: "images/b2.jpg",
    },
    {
      title: "Microfinance Loan",
      desc: "Microfinance customers are typically under/unbanked individuals...",
      img: "images/b2.jpg",
    },
    {
      title: "UnSecured Business Loan",
      desc: "Upgrade your business and take it to new heights with fast unsecured loans...",
      img: "images/b2.jpg",
    },
    {
      title: "Secured Business Loan",
      desc: "We offer offline as well as online Business Loans for the micro enterprise sector...",
      img: "images/b2.jpg",
    },
  ];

  return (
    <Swiper
        className=""
        modules={[Autoplay, Pagination]}
      slidesPerView={1}
      spaceBetween={20}
      loop={true}
      autoplay={{ delay: 2500, disableOnInteraction: false }}
    //   pagination={{ clickable: true }}

      breakpoints={{
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
      }}
    >
      {items.map((item, index) => (
        <SwiperSlide key={index}>
          <div className="group p-5 border border-gray-200 rounded-xl shadow hover:shadow-lg transition-all duration-300 
            bg-white relative">

            {/* Center slide uplift effect */}
            <div className="swiper-slide-active:translate-y-[-20px] transition-all duration-300"></div>

            <img src={item.img} className="rounded mb-3 w-full" alt="" />
            <p className="text-xl font-semibold mb-2">{item.title}</p>
            <p className="text-secondary text-sm mb-3">{item.desc}</p>
            <p className="text-primary text-xs flex items-center gap-1">
              Know More →
            </p>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
