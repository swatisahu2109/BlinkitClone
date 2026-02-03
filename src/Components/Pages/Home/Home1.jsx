// import React from 'react';

// function Home1() {
//   return (
//     <div className='flex justify-between mb-8 '>
//       <h1 className='text-2xl ml-24 mt-8 font-bold'>Dairy, Bread & Eggs</h1>
//       <h1 className='text-[20px] text-green-600 font-semibold mt-8 mr-14'>see all</h1>
      
//     </div>
//   );
// }

// export default Home1;


import React from 'react';

function Home1() {
  return (
    <div className="w-full">
      <div className="mx-auto max-w-7xl flex items-center justify-between px-4 sm:px-6 lg:px-8 py-6">
        
        {/* Section Title */}
        <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">
          Dairy, Bread & Eggs
        </h1>

        {/* See All Action */}
        <button className="text-sm sm:text-base md:text-lg font-semibold text-green-600 hover:text-green-700 hover:underline transition">
          See all
        </button>

      </div>
    </div>
  );
}

export default Home1;
