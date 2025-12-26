import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';

const PageHead = ({badge, title , desc}) => {
  useEffect(() => {
      AOS.init({ duration: 1000 });
    }, []);
  return (
    <>
      {/* <section data-aos="fade-down">
        <div className='pt-[200px] pb-[70px] text-center bg-[linear-gradient(to_bottom,rgba(0,0,0,0.8),rgba(0,0,0,0.2)),url(/images/loan4.webp)] bg-cover bg-center bg-center relative rounded-b-[15%] shadow-md
        max-lg:pt-[130px] max-lg:pb-[40px]
        '>
          <p className="bg-white/10 backdrop-blur-xs w-fit m-auto px-7 py-2 uppercase border font-medium border-gray-50/10 rounded-4xl text-white text-sm">{badge}</p>
          <h1 className="text-5xl text-white font-bold mt-2 w-[90%] m-auto max-sm:text-3xl head2">{title}</h1>
          <p className="text-white/80 mt-2 w-[90%] m-auto">{desc}</p>
        </div>
      </section> */}


      <section data-aos="fade-down">
        <div className='pt-[180px] pb-[70px] text-center bg-gradient-to-r from-primary to-blue-700 bg-cover relative shadow-md
        max-lg:pt-[130px] max-lg:pb-[40px]
        '>
          <p className="bg-gray-50/5 backdrop-blur-sm w-fit m-auto px-7 py-2 uppercase border font-medium border-gray-50/5 rounded-4xl text-white text-sm">{badge}</p>
          <h1 className="text-4xl text-white font-bold mt-2 w-[90%] m-auto max-sm:text-3xl head1">{title}</h1>
          <p className="text-white/50 mt-2 w-[90%] m-auto">{desc}</p>
        </div>
      </section>
    </>
  );
};

export default PageHead;
