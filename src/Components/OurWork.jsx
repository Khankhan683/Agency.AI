import React from "react";
import Title from "./Title";
import assets from "../assets/assets";
import { motion } from "motion/react";

const OurWork = () => {
  let obj = [
    {
      img: assets.work_mobile_app,
      title: "Mobile app marketing",
      description:
        "We turn bold ideas into powerful digital solution that connect, engage.... ",
    },
    {
      img: assets.work_dashboard_management,
      title: "Dashboard Managment",
      description: "We help you execute your plan and deliver result. ",
    },
    {
      img: assets.work_fitness_app,
      title: "Fitness app promotion",
      description:
        "We help you create a markiting strategy that drives result. ",
    },
  ];
  console.log(obj);
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      transition={{ staggerChildren: 0.2 }}
      viewport={{ once: true }}
      id="our-work"
      className="flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700  dark:text-white"
    >
      <Title
        title={"Our Latest work"}
        desc={
          "From stretegy to execution , we craft digital solution that moves your business forword"
        }
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl">
        {obj.map((val, index) => {
          return (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              key={index}
              className="hover:scale-102 duration-500 transition-all cursor-pointer"
            >
              <img src={val.img} alt="" className="w-full rounded-xl" />
              <h2 className="font-semibold mt-3 mb-2 text-lg ">{val.title}</h2>
              <p className="text-sm opacity-60 w-5/6">{val.description}</p>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default OurWork;
