'use client'
import React from 'react';
import Link from 'next/link';
import Image, { StaticImageData } from 'next/image';

import { Swiper, SwiperSlide } from "swiper/react";

import portfolio_img_1 from '@/assets/img/portfolio_1.jpg';
import portfolio_img_2 from '@/assets/img/portfolio_2.jpg';
import portfolio_img_3 from '@/assets/img/portfolio_3.jpg';

interface DataType {
  img: StaticImageData | string | any;
  title: string;
  category: string;
  id:number;
  
}[]

const portfolio_data: DataType[] = [

  {
    id: 2,
    category: 'Website Development',
    img: "https://innvobiz.com/storage/web/1750590634_6857e4aaf0ab0.webp",
    title: "Travel Africa",
  },
  {
    id: 3,
    category: 'Website Development & CMS',
    img: "https://innvobiz.com/storage/web/1750591108_6857e684085eb.webp",
    title: "Jim's Bathroom",
  },
  {
    id: 4,
    category: 'Crypto & Trading',
    img: "https://innvobiz.com/storage/web/1750594838_6857f516cc43c.webp",
    title: "Coin Dcx Crypto",
  },
  {
    id: 5,
    category: 'App Development',
    img: "https://innvobiz.com/storage/web/1739318522_67abe4fa7e059.webp",
    title: "Product Development",
  },
  {
    id: 6,
    category: 'Branding & SaaS',
    img: "https://innvobiz.com/storage/web/1739318496_67abe4e08f953.webp",
    title: "Retail",
  },
  {
    id: 7,
    category: 'Health & SaaS',
    img: "https://innvobiz.com/storage/web/1739318481_67abe4d152d3e.webp",
    title: "Health",
  },
  {
    id: 8,
    category: 'AI Development',
    img: "https://innvobiz.com/storage/web/1739318586_67abe53a9b941.webp",
    title: "AI Based App Development",
  },
  {
    id: 9,
    category: 'UI Design',
    img: "https://innvobiz.com/storage/web/1739318481_67abe4d152d3e.webp",
    title: "Project Task Management",
  },
  {
    id: 10,
    category: 'UI Design',
    img: "https://innvobiz.com/storage/web/1739318481_67abe4d152d3e.webp",
    title: "Project Task Management",
  },
];



const PortfolioHomeOne = () => {
  return (
    <>
      <div className="cs_horizontal_scroll_wrap">
        <div className="cs_height_145 cs_height_lg_60"></div>
        <div className="container">
          <div className="cs_section_heading cs_style_1 cs_type_2">
            <div className="cs_section_heading_text">
              <div className="cs_section_subtitle anim_div_ShowZoom">
                Portfolio
              </div>
              <h2 className="cs_section_title anim_heading_title">
                Some Recent Project We Successfully Done
              </h2>
            </div>
          </div>
          <div className="cs_height_100 cs_height_lg_60"></div>
        </div>
        <Swiper
          loop={true}
          speed={1000}
          slidesPerView="auto" 
          pagination={{
            el: ".cs_pagination",
            clickable: true,
          }}
          className="cs_horizontal_scrolls anim_div_ShowDowns">
        {portfolio_data.map((item, i) => {
  console.log("Portfolio item:", item); // see in browser console
  debugger; // will pause execution if dev tools are open

  return (
    <SwiperSlide key={i} className="swiper-slide">
      <div className="cs_horizontal_scroll">
        <Link href="/portfolio-details" className="cs_portfolio cs_style_1">
        <div 
  className="cs_portfolio_img" 
  style={{ position: 'relative', width: '100%', height: '300px' }}
>
  <Image
    src={item.img}
    alt="Thumb"
    fill
    style={{ objectFit: 'cover' }}
  />
</div>
          <div className="cs_portfolio_overlay"></div>
          <div className="cs_portfolio_info">
            <h2 className="cs_portfolio_title">{item.title}</h2>
            <div className="cs_portfolio_subtitle">{item.category}</div>
          </div>
        </Link>
      </div>
    </SwiperSlide>
  );
})}
        </Swiper>
      </div>
      <div className="cs_height_145 cs_height_lg_60"></div>
    </>
  );
};

export default PortfolioHomeOne;