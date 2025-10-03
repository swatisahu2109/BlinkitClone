import React from 'react'

function Blog3() {
    const users = [
        {
            id:1 ,
            imgUrl:'https://blinkit.com/blog/sites/default/files/styles/banner_thumbnail/public/2024-07/data%20warehouse%20journey%20dbt.png?itok=3AlcU6Es',
            title:'Team Blinkit | July 16, 2024 | 6 mins read',
            desc:'Data Warehouse Journey With dbt',
            desc1:'The data team has grown tremendously at Blinkit in the past 12 months; with increasing demands of optimisations, growth and efficiencies from business our an'      
          },

          {
            id:2 ,
            imgUrl:'https://blinkit.com/blog/sites/default/files/styles/banner_thumbnail/public/2024-07/blog-blinkit-web_3.png?itok=GGWCJbbO',
            title:'nupur.bharadwaj | July 8, 2024 | 6 mins read',
            desc:'Blinkit at WWDC 24',
            desc1:'When I told Tim Cook about the 10 minute iPhone delivery by Blinkit his reaction was, “that’s crazy”, and all I could think'      
          },

          {
            id: 3,
            imgUrl:'https://blinkit.com/blog/sites/default/files/styles/banner_thumbnail/public/2024-03/Blog%20Header-1920x553%20%281%29.png?itok=p0lCJiot',
            title:'kanishka.chaudhry | March 7, 2024 | 4 mins read',
            desc:'How we implemented continuous corners using squircles in the Blinkit iOS app?',
            desc1:'In 1981, Xerox PARC introduced the first Graphical User Interface (GUI), marking a significant shift in computing.'      
          },

          {
          id: 4,
          imgUrl:'https://blinkit.com/blog/sites/default/files/styles/banner_thumbnail/public/2023-05/Print_web%20%281%29.jpg?itok=ysidjLTI',
          title:'ritik.harchani | May 19, 2023 | 5 mins read',
          desc:'India’s First Instant Print Delivery Store: Leveraging IoT to deliver printouts to your doorstep',
          desc1:'A geeky walk through on what made Blinkit’s print services a reality, and how we set up our infrastructure to create this quick and scalable application'      
        },

        {
          id:5 ,
          imgUrl:'https://blinkit.com/blog/sites/default/files/styles/banner_thumbnail/public/2023-05/Frame%20228_0.png?itok=vIBlIjf3',
          title:'Vaibhav Bhutani | May 12, 2023 | 5 mins read',
          desc:'Meet Recipe Rover: Blinkit’s generative AI recipe engine',
          desc1:'Blinkit introduces Recipe Rover, an AI-powered feature that revolutionizes the culinary experience for customers by providing personalized recipe recommendations, seamless ingredient discovery, and visually stunning recipe pages'      
        },

        {
          id: 6,
          imgUrl:'https://blinkit.com/blog/sites/default/files/styles/banner_thumbnail/public/2023-03/in-focus_Sumanth%20Reddy_web.png?itok=lsH2zGOs',
          title:'Team Blinkit | March 16, 2023 | 4 mins read',
          desc:'In Focus: Sumanth Reddy',
          desc1:'Sumanth Reddy is helping us build a resilient application platform at Blinkit. He currently works as a part of Software Resilience Engineering (SRE)–enabling scalable database migrations for Blinkit’s applications'      
        },

        {
          id: 7,
          imgUrl:'https://blinkit.com/blog/sites/default/files/styles/banner_thumbnail/public/2023-03/in-focus_sancheeta-lambda.png?itok=4plNYuO1',
          title:'Akash Vishwakarma | March 8, 2023 | 4 mins read',
          desc:'Make your reports faster: A beginner’s guide to Tableau Optimisation',
          desc1:'In today’s world, given the pace at which data operates, we need a tool that can help us to generate reports faster and bring out insights within milliseconds'      
        },

        {
        id: 8,
        imgUrl:'https://blinkit.com/blog/sites/default/files/styles/banner_thumbnail/public/2023-02/Web.png?itok=a0Mh9da7',
        title:'Team Blinkit | February 23, 2023 | 4 mins read',
        desc:'In Focus: Jay Dihenkar',
        desc1:'Jay Dihenkar is a Staff Engineer at Blinkit. He joined us in December 2020 and has helped different teams manage and streamline their build and release processes'      
      },

      {
        id:9 ,
        imgUrl:'https://blinkit.com/blog/sites/default/files/styles/banner_thumbnail/public/2023-02/image%20%281%29.png?itok=RLxbK2dJ',
        title:'Apoorv Arora | February 15, 2023 | 3 mins read',
        desc:'Introducing Brand Stores',
        desc1:'A new avenue on Blinkit for brands to showcase their products effectively – tailored to their own unique style and aesthetic'      
      },

      {
        id:10 ,
        imgUrl:'https://blinkit.com/blog/sites/default/files/styles/banner_thumbnail/public/2022-12/Rukmini%20Bhattacharya-web1.png?itok=nH-uwY9u',
        title:'Rukmini Bhattacharya | December 22, 2022 | 5 mins read',
        desc:'My journey at Blinkit: A series of epiphanies',
        desc1:'Rukmini works as the City CEO of Bengaluru and heads growth. Here she recollects her journey transition from Zomato and fostering new experiences working with Blinkit'      
      },

      {
        id:11 ,
        imgUrl:'https://blinkit.com/blog/sites/default/files/styles/banner_thumbnail/public/2022-12/PAAS%20header%20-%20Web%20-%20new.png?itok=aeLpVnfK',
        title:'Apoorv Arora | December 12, 2022 | 2 mins read',
        desc:'Printouts delivered in minutes',
        desc1:'Our printout delivery service is here, and is already picking up steam in Gurugram, Delhi, and Bengaluru'      
      },

      {
        id:12 ,
        imgUrl:'https://blinkit.com/blog/sites/default/files/styles/banner_thumbnail/public/2022-12/Drishti%20Makhija-web1.png?itok=xVq01xi8',
        title:'Tech Team | December 1, 2022 | 5 mins read',
        desc:'First 6 Months at Blinkit: Drishti Makhija',
        desc1:'Drishti is now a part of the tech team within the Product Listing and Search pod. She’s always had the inclination to work at scale while making an impact'      
      },

      {
        id:13 ,
        imgUrl:'https://blinkit.com/blog/sites/default/files/styles/banner_thumbnail/public/2022-11/desktop%20%3D%201920_552.png?itok=ioujSKOO',
        title:'Tech Team | November 22, 2022 | 7 mins read',
        desc:'How love for food made me participate in HackaNoodle?',
        desc1:'When asked, what brought me to the hackathon hosted by Blinkit, I said, "to have food"'      
      },

      {
        id:14 ,
        imgUrl:'https://blinkit.com/blog/sites/default/files/styles/banner_thumbnail/public/2022-10/Silent%20stores%20-%20Desktop_0.png?itok=pJWQFxcA',
        title:'Raghav Gupta | October 17, 2022 | 2 mins read',
        desc:'Blinkit launches first silent store',
        desc1:'Run by 20 specially abled individuals, Laxmi Nagar store is a first of its kind in our ecosystem'      
      },

      {
        id:15 ,
        imgUrl:'https://blinkit.com/blog/sites/default/files/styles/banner_thumbnail/public/2022-09/women%20in%20tech-kirti%20gupta-web.png?itok=UmWW_R0T',
        title:'Tech Team | September 8, 2022 | 6 mins read',
        desc:'Women in Tech: Kirti Gupta',
        desc1:'To break away from any bias, you have to ensure that it’s your work quality and results that define you, not your gender'      
      },

      {
        id:16 ,
        imgUrl:'https://blinkit.com/blog/sites/default/files/styles/banner_thumbnail/public/2022-08/abhishek%20kashyap_web.png?itok=PQB3-G2p',
        title:'Tech Team | August 25, 2022 | 5 mins read',
        desc:'First 3 Months at Blinkit: Abhishek Kashyap',
        desc1:'Abhishek Aditya Kashyap is a Product Manager at Blinkit with four years of experience in the Data Science domain'      
      },

      {
        id:17 ,
        imgUrl:'https://blinkit.com/blog/sites/default/files/styles/banner_thumbnail/public/2022-04/ReDash-web-1.png?itok=fOq-Hup6',
        title:'Shubham Gupta | April 22, 2022 | 6 mins read',
        desc:'Evolution of Redash at Blinkit',
        desc1:"Here's a peek into how we are juicing up Redash into the ultimate analytics beast that it's meant to be"      
      },

      {
        id:18 ,
        imgUrl:'https://blinkit.com/blog/sites/default/files/styles/banner_thumbnail/public/2022-03/Ishita%20gandhi_web_4.png?itok=e0tGsixI',
        title:'Team Blinkit | March 7, 2022 | 3 mins read',
        desc:'My Journey So Far: Ishita Gandhi',
        desc1:"A story about developing a fondness for street dogs and doing one's bit to make a difference in the lives of several speechless furry friends"      
      },

     

          
    ]
    return (
        <div className='grid md:grid-cols-2 grid-cols-1 w-[75%] m-auto pl-8 '>
        
        {users.map((user) => (
            <div key={user.id} className=''>
            <img src={user.imgUrl} className='hover:scale-105 duration-700 h-60 w-[85%] mt-10 '></img>
            <h1 className='text-[11px] mt-6'>{user.title}</h1>
            <h1 className='text-xl mt-4 font-semibold w-[80%]'>{user.desc}</h1>    
            <h1 className='mt-10 text-[13px] text-justify w-[80%] font-sans text-gray-700'>{user.desc1}</h1>
            </div>
        ))}

    </div>
      )
}

export default Blog3