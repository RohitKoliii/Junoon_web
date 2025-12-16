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
    // bg-gradient-to-r from-primary/30 to-blue-500/20 
    // <section className="w-full py-20 my-10 bg-[url(images/bghero.jpg)] bg-cover">
    <section className="w-full py-25 my-10 bg-cover
      bg-[linear-gradient(to_right,rgba(0,0,0,0.2),rgba(0,0,0,0.255)),url('/images/bghero.jpg')]
    ">
      <div className="w-[90%] max-w-[1400px] mx-auto px-6">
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
              className="bg-white/70 rounded-2xl shadow-lg px-5 py-8 text-center border border-gray-300"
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
