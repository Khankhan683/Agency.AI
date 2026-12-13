import React from "react";
import Title from "./Title";
import assets from "../assets/assets";
import toast from "react-hot-toast";
import { motion } from "motion/react";

console.log("kkj");
const ContectUs = () => {
  const Onsubmit = async (event) => {
    console.log(event.target);

    event.preventDefault();
    const formData = new FormData(event.target);

    formData.append("access_key", "0cd3868e-7491-4efa-8305-c3532e1ccc38");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        toast.success("Thank you for your submission!");
        event.target.reset();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };
  return (
    <motion.div
      initial="hidden"
      whileInView="visivle"
      viewport={{ once: true }}
      transition={{ staggerChildren: 0.2 }}
      id="contact-us"
      className="flex flex-col items-center gap-7 px-4 sm:px-12 lg:px24 xl:px40 pt-30 text-gray-700 dark:text-white "
    >
      <Title
        title="Reach out to us"
        desc="From strategy to execution, we craft digital solution that move your busines forword"
      />
      <motion.form
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        viewport={{ once: true }}
        onSubmit={Onsubmit}
        className="grid sm:grid-cols-2 gap-3 sm:gap-5 max-w-2xl w-full"
      >
        <div>
          <p className="mb-2 text-sm font-medium">Your name</p>
          <div className="flex pl-3  rounded-lg border border-gray-300 dark:border-gray-600 ">
            <img src={assets.person_icon} alt="" />
            <input
              type="text"
              placeholder="Eneter your name"
              name="name"
              required
              className="w-full p-3 text-sm outline-none"
            />
          </div>
        </div>

        <div>
          <p className="mb-2 text-sm font-medium">Email id</p>
          <div className="flex pl-3  rounded-lg border border-gray-300 dark:border-gray-600 ">
            <img src={assets.email_icon} alt="" />
            <input
              type="email"
              placeholder="Eneter your name"
              name="email"
              className="w-full p-3 text-sm outline-none"
              required
            />
          </div>
        </div>

        <div className="sm:col-span-2">
          <p className="mb-2 text-sm font-medium">Message</p>
          <textarea
            rows={8}
            placeholder="Enter your message"
            name="message"
            required
            className="w-full text-sm p-3 outline-none rounded-lg border border-gray-300 dark:border-gray-600"
          />
        </div>
        <button
          type="submit"
          className="w-max flex gap-2 px-10 py-3 border rounded-full cursor-pointer bg-primary hover:scale-103 transition-all duration-200 border-none text-white"
        >
          Submit <img src={assets.arrow_icon} alt="" className="w-4" />
        </button>
      </motion.form>
    </motion.div>
  );
};

export default ContectUs;
