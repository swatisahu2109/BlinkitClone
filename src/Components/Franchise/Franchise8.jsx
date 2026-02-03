import React, { useState } from "react";

// Sample FAQs data
const faqs = [
  {
    question: "How will I get orders after I partner with Blinkit under this program?",
    answer: "Once your store is prepared with assets, manpower, and inventory, Blinkit will make your store's assortment available to customers within a 3-4 km hyperlocal range. Orders placed by customers will be relayed to your store, and the Blinkit Delivery Partner will pick them up and deliver to customers.",
  },
  {
    question: "Can you elaborate on the setting up of the Franchise store (mini-warehouse)?",
    answer: "As part of partnership arrangement, franchise owners are expected to adhere to the following guidelines to get Store live:",
  },
  {
    question: "What aspects of the store operations will come under my purview in the store?",
    answer: "As part of the store operations at a broad level you will need to take care of material inbound processes such as receiving, inwarding, putaway, which will facilitate a smooth inbound flow of products and also outbound processes of picking, packing, billing and handing over to the products to delivery partners",
  },
  {
    question: "How will I get paid for the services as part of the partnership?",
    answer: "You will be paid commission calculated from the monthly turnover. The billing cycle will be monthly and the payments will be completed within a defined time period"
  },
  {
    question: "Will I also have to deliver the orders to the end customer?",
    answer: "No, the orders will be delivered by our delivery partners. As franchise owners, you are expected to pick, pack, bill and handover the orders to our delivery partners within a predefined time frame"
  },
  {
    question: "How will I get a return on my investment?",
    answer: "Our payout model is designed in such a way that your earnings continue to grow with business and you are able to make up to ~30% return on your investments"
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

     <div className="text-[13px] py-14 leading-7">       
      <p>For more information, write to us at <b>franchise@blinkit.com</b></p>
      <p>Have an available property? <b>Apply here</b> to rent your property to Blinkit</p>
    </div>
    </div>
   
  );
}

export default FAQAccordion;