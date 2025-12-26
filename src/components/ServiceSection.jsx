import { FaMoneyBill1Wave } from "react-icons/fa6";
import { IoMdBusiness } from "react-icons/io";
import { BsFillHandbagFill } from "react-icons/bs";
import { FaArrowRight } from "react-icons/fa6";
import { Link } from 'react-router-dom';

import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';

const ServiceSection = () => {
  const services = [
    {
      icons : <FaMoneyBill1Wave className='text-3xl text-primary'/>,
      title : "Digital credit Loan",
      para : "In today’s modern financial market, borrowers expect convenience and speed. At Junoon Capital Services Pvt. Ltd.",
      url : "/salary_advance_loan"
    },
    {
      icons : <IoMdBusiness className='text-3xl text-primary'/>,
      title : "UnSecured Business Loan",
      para : "Upgrade your business and take it to new-fangled heights with a capital infusion from Junoon Capital Services Pvt. Ltd. fast unsecured Business Loans.",
      url : "/unsecured_business_loan"
    },
    {
      icons : <BsFillHandbagFill className='text-3xl text-primary'/>,
      title : "Secured Business Loan",
      para : "We offer offline as well as online Business Loan in India for the Micro enterprise sector and have designed our offering to match your unique needs.",
      url : "/secured_business_loan"
    }
  ]

  useEffect(() => {
      AOS.init({ duration: 1000 });
    }, []);

  return (
    <>
      <section>
        <div className='w-[90%] mx-auto my-15 max-w-[1400px] py-5'>
            <h2 data-aos="fade-up" className='text-4xl font-semibold text-blue-900 max-md:text-3xl head2'>Our Products and Services</h2>
            <p data-aos="fade-up" className='text-secondary'>We provide we aim to provide end-to-end banking services and financial assistance to rural India</p>
            <div className='grid grid-cols-3 gap-5 my-5 max-lg:grid-cols-2 max-md:grid-cols-1 head2'>
                {
                  services?.map((item, i)=> {
                    return(
                      <Link data-aos="fade-up" to={item?.url} className='shadow-xl p-5 rounded-md cursor-pointer border-b-3 border-gray-100 border-1 border-b-primary hover:translate-y-[-10px] transition-all duration-300'>
                        <p className='bg-red-50 w-fit p-2 rounded mb-3'>{item?.icons}</p>
                        <p className='flex items-center text-xl gap-1 font-semibold'>{item?.title}</p>   
                        <p className='text-secondary text-sm my-2'>{item?.para}</p>
                        <p className='text-primary text-xs flex items-center gap-1'>Now More <FaArrowRight /></p>
                      </Link>
                    )
                  })
                }
            </div>
        </div>
      </section>
    </>
  )
}

export default ServiceSection
