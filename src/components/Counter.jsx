import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { GiMoneyStack } from "react-icons/gi";

const stats = [
  { label: "Loans Provided", value: 1250, suffix: "+" },
  { label: "Services", value: 48, suffix: "+" },
  { label: "Branches", value: 32, suffix: "+" },
  { label: "Reach", value: 120000, suffix: "+" },
];

function Counter({ value, suffix }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    let observer;
    let started = false;

    observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          started = true;
          let start = 0;
          const duration = 1500; // ms
          const stepTime = 16;
          const increment = value / (duration / stepTime);

          const counter = setInterval(() => {
            start += increment;
            if (start >= value) {
              setCount(value);
              clearInterval(counter);
            } else {
              setCount(Math.floor(start));
            }
          }, stepTime);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer && observer.disconnect();
  }, [value]);

  return (
    <span ref={ref} className="text-4xl font-bold">
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function StatsCounterSection() {
  return (
    // bg-[linear-gradient(to_right,rgba(0,0,0,0.2),rgba(0,0,0,0.255)),url('/images/bghero.jpg')]

    <section className="w-full py-25 my-10 bg-cover
      bg-primary
    ">
      <p className="bg-gray-50/10 border mx-auto backdrop-blur-sm w-fit mb-3 px-7 py-2 uppercase border-gray-50/10 rounded-4xl text-white text-sm">
              Our Success
            </p>
        <h2 className="text-white text-4xl font-semibold text-center head1 w-[95%] m-auto">We have a proven track record of success.</h2>
        <p className="text-gray-300 text-center w-[95%] m-auto">Consistently delivering successful outcomes you can trust.</p>
      <div className="w-[90%] max-w-[1400px] mx-auto px-6 mt-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8"
        >
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white/70 rounded-xl shadow-lg px-5 py-8 text-center border border-gray-100/10"
              >
              <Counter value={stat.value} suffix={stat.suffix} />
              <p className="mt-2 text-gray-600 font-medium flex items-center justify-center gap-1">
                <GiMoneyStack className="text-primary  text-xl" />
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
