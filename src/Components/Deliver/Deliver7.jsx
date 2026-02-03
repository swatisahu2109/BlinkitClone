import React, { useState } from "react";

// Sample FAQs data
const faqs = [
  {
    question: "Who are Blinkit delivery partners?",
    answer: "They are independent contractors who partner with Blinkit to pick up grocery items ordered by consumers on the Blinkit app and deliver those items to the convenience of the consumers doorstep. They use their own 2-wheelers to make these deliveries and pick their own schedule", 
  },
  {
    question: "Are there any specific requirements I need to meet to become a delivery partner with Blinkit?",
    answer: "Yes, here’s a quick list for your reference: Be 18 years of age or older, Own a two-wheeler, Own an Android phone with an active internet connection, Have an address proof and active bank account",
  },
  {
    question: "How do I become a delivery partner with Blinkit?",
    answer: "It’s simple, here are the 2 easy steps to become a Blinkit delivery partner: fill the above form, our team will connect with you for the further process",
  },
  {
    question: "What are the work timings?",
    answer: "The working hours are flexible and you have an option to choose your own slots. We are happy to share more information at the time of your interview",
  },
  {
    question: "When will I start getting the orders to deliver?",
    answer: "Once you submit all the required documents and your registration is complete with us, our team will run a background verification check. On successful clearance of the same and completion of the onboarding and delivery training module, you will be eligible to start working and delivering orders with us",
  },
  {
    question: "What is the mode of payment?",
    answer: "The earnings you make will be transferred into your bank account on a weekly basis",
  },
  {
    question: "Do I get any bonuses?",
    answer: "Yes, we offer two kinds of bonuses: Joining Bonus: once you join us and complete a certain number of order deliveries within a specified time frame, you will receive this bonus, Referral Bonus: you can refer your friends to become our delivery partners to avail this bonus",
  },
  {
    question: "Is there any joining fees to get on-board as a Blinkit delivery partner?",
    answer: "Yes, a one-time joining fee is applicable during the on-boarding process. This is collected for various training and support purposes. More details will be shared at the time of your interview",
  },
  {
    question: "How much can I earn?",
    answer: "We follow the ‘per packet model’, wherein, your earnings will be based on every delivery you make. Plus, you also get additional incentives based on the weight you carry and the distance you cover",
  },
  {
    question: "How can a delivery partner report their grievances or issues?",
    answer: "To report any grievances or issues, please send an email to info@blinkit.com.",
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

     <div className="text-[14px] py-11 leading-7">       
      <p>For more information, write to us at<b>deliveryjob@blinkit.com</b></p>
    </div>
    </div>
   
  );
}

export default FAQAccordion;