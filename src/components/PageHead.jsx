import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';

const PageHead = ({badge, title , desc}) => {
  useEffect(() => {
      AOS.init({ duration: 1000 });
    }, []);
  return (
    <>
      <section data-aos="fade-down">
        <div className='pt-[180px] pb-[80px] text-center bg-gradient-to-r from-primary to-blue-700 bg-cover bg-top bg-center relative rounded-bl-[50px] rounded-br-[50px] shadow-md
        max-lg:pt-[150px] max-lg:pb-[50px]
        '>
            {/* <img className="absolute opacity-8 z-10" src="/images/des1.png" alt="" /> */}
          {/* <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-white/70"></div> */}
          <p className="bg-white/70 backdrop-blur-sm w-fit m-auto px-7 py-2 uppercase border-1 border-gray-300 rounded-4xl text-gray-700 text-sm">{badge}</p>
          <h1 className="text-4xl text-white font-bold mt-2 w-[90%] m-auto max-sm:text-3xl">{title}</h1>
          <p className="text-white/50 mt-2 w-[90%] m-auto">{desc}</p>
        </div>
      </section>
    </>
  );
};

export default PageHead;
