import React, { useState } from "react";

// ==========================
// FAQs Data
// ==========================
const faqs = [
  {
    question: "Do employees get medical coverage?",
    answer:
      "Yes, all employees of Blinkit – Blinkers (as well as their spouses and children) – are covered under an extensive health insurance policy. Alongside, a Practo membership is also issued to each.",
  },
  {
    question: "What are the policies on maternity/paternity leave?",
    answer:
      "In total, there are 26 weeks of paid leave to be availed. This policy also applies to non-birthing parents, and in cases of surrogacy, adoption, and same-sex partners.",
  },
  {
    question: "How many period leave are allowed?",
    answer:
      "Our period leave policy has been designed to give our female and transgender employees the necessary time off to cater to their health when needed, during their menstrual cycle. Eligible Blinkers can avail up to 10 days of period leave in a year.",
  },
  {
    question: "What are the flexi benefits in place?",
    answer:
      "Our flexi benefit plan enables Blinkers to modify the components of their compensation based on benefits such as newspaper and periodical allowance, leave and travel allowance, vehicle running and maintenance, telephone bill expenses, etc.",
  },
  {
    question: "Does the company provide any in-house wellness support?",
    answer:
      "We all experience challenging situations in our lives. To manage these stressors and concerns, both at a personal and professional level, one can always reach out to our in-house team of counsellors.",
  },
  {
    question: "What is the duration of the probation period?",
    answer: "There's no probation period for anyone who works with us at Blinkit.",
  },
];

// ==========================
// FAQ Accordion Component
// ==========================
function FAQAccordion() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="faq-accordion">
      {faqs.map((faq, index) => (
        <div key={index} className="faq-item px-50 py-10 mt-5 border rounded-lg shadow-md">
          <div
            className="faq-question flex justify-between items-center cursor-pointer"
            onClick={() => toggleFAQ(index)}
          >
            <h3 className="font-semibold">{faq.question}</h3>
            <span className="text-xl">{activeIndex === index ? "−" : "+"}</span>
          </div>

          {activeIndex === index && (
            <p className="faq-answer mt-3 text-gray-600">{faq.answer}</p>
          )}
        </div>
      ))}
    </div>
  );
}

export default FAQAccordion;
