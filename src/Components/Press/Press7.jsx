import React, { useState } from "react";

// ==========================
// FAQs Data
// ==========================
const faqs = [
  {
    question: "When and why was Blinkit founded?",
    answer:
      "In December 2013, Saurabh Kumar, along with Albinder Dhindsa, founded Blinkit with the vision to build technology that can transform India’s vast unorganized grocery ecosystem.  Built on proprietary technology stack, the Blinkit platform serves as a convergence of consumers looking for everyday essentials, partner stores who serve their needs efficiently, partners who deliver, and manufacturers looking for a channel to reach a nation of consumers.",
  },
  {
    question: "Who are the inventors in Blinkit?",
    answer:
      "Blinkit is a 100% subsidiary of Eternal Ltd. (Formerly known as Zomato Ltd.).",
  },
  {
    question: "Who does the Blinkit board of directors include?",
    answer:
      "The Blinkit board of directors includes Mr. Albinder Singh Dhindsa, Mr. Rishi Arora, Mr. Ali Kausar Siddiqui, Ms. Ruby Hemant Kumar Jain, Mr. Kaushik Dutta.",
  },
  {
    question: "How many cities in India does Blinkit operate in?",
    answer:
      "Blinkit currently operates in Delhi, Gurgaon, Kolkata, Lucknow, Mumbai, Bengaluru, Ahmedabad, Noida, Ghaziabad, Faridabad, Hyderabad, Jaipur, Pune, Chennai, Chandigarh, Ludhiana, Vadodara, Meerut, Kanpur, Panchkula, Kharar, Amritsar, Bhopal, Indore, Zirakpur, Jalandhar, Dehradun, Agra, Mohali, Goa, Patiala, Sonipat, Bhiwadi, Kota, Rohtak, Bahadurgarh.",
  },
  
];

<span>For media enquiries, write to us at press@blinkit.com</span>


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
