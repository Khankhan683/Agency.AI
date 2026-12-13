import React from "react";
import assets from "../assets/assets";
import Title from "./Title";
import ServiceCart from "./ServiceCart";
import { motion } from "motion/react";

const Services = () => {
  const servicesData = [
    {
      title: "Advertising",
      discription:
        "We turn bold ideas into powerful digital solution that continue , engage...",
      icon: assets.ads_icon,
    },
    {
      title: "Content Marketing",
      discription: "We help your plan and diliver results",
      icon: assets.marketing_icon,
    },
    {
      title: "Advertising",
      discription:
        "We turn bold ideas into powerful digital solution that continue , engage...",
      icon: assets.ads_icon,
    },
    {
      title: "Advertising",
      discription:
        "We turn bold ideas into powerful digital solution that continue , engage...",
      icon: assets.ads_icon,
    },
  ];
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{ staggerChildren: 0.2 }}
      id="services"
      className="relative flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white "
    >
      <img
        src={assets.bgImage2}
        alt=""
        className="absolute -top-110 -left-70 -z-1 dark:hidden"
      />

      <Title
        title="How can we help?"
        desc="From stretegy to execution , we craft digital solution that moves your business forword"
      />
      <div className="flex flex-col md:grid grid-cols-2">
        {servicesData.map((service, index) => {
          return <ServiceCart key={index} service={service} index={index} />;
        })}
      </div>
    </motion.div>
  );
};

export default Services;
