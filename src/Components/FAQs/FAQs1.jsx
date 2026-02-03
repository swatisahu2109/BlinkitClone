import React, { useState } from "react";

// Sample FAQs data
const faqs = [
  {
    question: "General",
    answer: "Yes, all employees of Blinkit – Blinkers (as well as their spouses and children) – are covered under an extensive health insurance policy. Alongside, a Practo membership is also issued to each.",
  },
  {
    question: "Miscellaneous",
    answer: "In total, there are 26 weeks of paid leave to be availed. This policy also applies to non-birthing parents, and in cases of surrogacy, adoption, and same-sex partners.",
  },
  {
    question: "Delivery",
    answer: "Our period leave policy has been designed to give our female and transgender employees the necessary time off to cater to their health when needed, during their menstrual cycle. Eligible Blinkers can avail up to 10 days of period leave in a year.",
  },
  {
    question: "Cancellation and return",
    answer: "Our flexi benefit plan enables Blinkers to modify the components of their compensation based on benefits such as newspaper and periodical allowance, leave and travel allowance, vehicle running and maintenance, telephone bill expenses, etc.",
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
        <div key={index} className="faq-item  mt-11">
          <div className="faq-question " onClick={() => toggleFAQ(index)}>
            <h3 className="text-2xl ml-6 ">{faq.question}</h3>
            <span>{activeIndex === index ? "-" : "+"}</span>
          </div>
          {activeIndex === index && <p className="faq-answer ">{faq.answer}</p>}
        </div>
      ))}
    </div>

   
  );
}

export default FAQAccordion;