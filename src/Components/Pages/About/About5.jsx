import React from 'react';

function About5() {
  return (
    <div className="w-full flex flex-col gap-10 mt-10 relative">
      {/* Sirf Image Center */}
      <div className="flex justify-center">
        <img src="about5.jpeg" alt="About" className="w-full max-w-5xl h-auto object-cover rounded-lg shadow-lg" 
        />
      </div>

      {/* Heading */}
      <h1 className="font-semibold tracking-wide text-2xl relative left-40">
        Sustainability conscious
      </h1>

      {/* Paragraphs */}
      <p className="relative left-40 w-[80vw] text-justify">
        There is no viable path forward that does not take into account the needs of the future generations. 
        The concept of sustainability entails that we live and work in the present in a manner that does not jeopardise the future
      </p>

      <p className="relative left-40 w-[80vw] text-justify">
        Learn about our sustainability commitment <b>here</b>
      </p>
    </div>
  );
}

export default About5;
