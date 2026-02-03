import React, { useState } from "react";

// Sample FAQs data
const faqs = [
  {
    question: "Are there any specific requirements to become a Blinkit warehouse partner?",
    answer: "Yes, here’s a quick list for your reference: you must be at least 18 years old, minimum education qualification – 10th pass certificate, copy of Aadhaar card & PAN card, valid bank account", 
  },
  {
    question: "What are the benefits of working in a Blinkit warehouse?",
    answer: "In addition to earning upto ₹25000 per month, you also get one nutritious meal per shift, medical insurance coverage, plus Provident Fund in addition to the salary. We also offer 14 days paid leave for Covid",
  },
  {
    question: "What is the duration of the work-shifts?",
    answer: "We operate through two work shifts, day and night, each of which has a 9-hour work duration",
  },
  {
    question: "Is there any special bonus for working in the night shift?",
    answer: "Yes, we do offer an additional night allowance to the employees working in the night shift",
  },
  {
    question: "Are there any other incentives included apart from the salary?",
    answer: "Yes, we offer a range of incentives based on various factors like performance, attendance, etc. We can share more information on this at the time of your interview",
  },
  {
    question: "Is there any on-the-job training involved?",
    answer: "Yes, once you join us, you will be enlisted for an in-house training program depending upon the process (Inbound, Inventory or Outbound) and the role that you have been selected for",
  },
  {
    question: "Do we receive any documentation at the time of joining?",
    answer: "Yes, you will receive an appointment letter at the time of your joining",
  },
  {
    question: "What is the mode of payment?",
    answer: "Your salary will be transferred directly into your bank account on a monthly basis",
  },
 
];

function FAQAccordion() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="faq-accordion">
      {faqs.map((faq, index) => (
        <div key={index} className="faq-item px-8  mt-5">
          <div className="faq-question " onClick={() => toggleFAQ(index)}>
            <h3 className="">{faq.question}</h3>
            <span className="">{activeIndex === index ? "-" : "+"}</span>
          </div>
          {activeIndex === index && <p className="faq-answer">{faq.answer}</p>}
        </div>
      ))}

     <div className="text-[14px] py-8 leading-7">       
      <p>For more information, write to us at<b>warehousejob@blinkit.com</b></p>
    </div>
    </div>
   
  );
}

export default FAQAccordion;