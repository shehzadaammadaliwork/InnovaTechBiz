'use client'
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';

interface DataType {
  img: string;
  sub_title: string;
  title: string;
  des: string;
}[]

const about_slider: DataType[] = [
  {
    img: "/assets/img/about_img.jpg",
    sub_title: "Our Top Notch Industries",
    title: `Financial`,
    des: `We help the financial services sector manage risk and unlock Big Data’s potential – with advanced analytics, Machine Learning, and more.
Our financial software development services empower financial institutions to deliver industry-leading solutions with enhanced operational efficiency, reduced transaction costs, and streamlined risk management. We also offer QuickBooks integration, taxation services, and business registration to help clients manage finances and compliance with ease.`,
  },
  {
    img: "/assets/img/about_img.jpg",
    sub_title: "Our Top Notch Industries",
    title: `Healthcare`,
    des: `We help the healthcare sector improve patient outcomes and operational efficiency – with advanced analytics, AI, and digital health solutions.
Our healthcare software development services empower providers to deliver better care through secure electronic health records (EHR), telemedicine platforms, and smart diagnostics. We also offer medical billing solutions, healthcare compliance management, and patient registration systems to streamline operations and ensure regulatory adherence.`,
  },
  {
    img: "/assets/img/about_img.jpg",
    sub_title: "Our Top Notch Industries",
    title: `Retail`,
    des: `We enable the retail sector to drive growth, enhance customer engagement, and achieve operational excellence through advanced e-commerce solutions, AI-powered analytics, and intelligent inventory management systems.
Our tailored retail software services empower businesses to deliver personalized customer experiences, optimize supply chain efficiency, and make data-driven decisions. Additionally, we provide integrated POS systems, QuickBooks-enabled financial management, and comprehensive business registration services to ensure seamless operations and regulatory compliance..`,
  },
  {
    img: "/assets/img/about_img.jpg",
    sub_title: "Our Top Notch Industries",
    title: `Technology`,
    des: `We empower the technology sector to innovate, scale, and maintain a competitive edge through cutting-edge software development, cloud solutions, and AI-driven analytics.
Our expertise spans custom enterprise applications, Microsoft Azure cloud services, Microsoft 365, and Power Platform solutions—helping organizations achieve digital transformation with speed and precision. Additionally, we offer system integration, IT infrastructure optimization, and end-to-end technology consulting to drive sustainable growth and operational excellence.`,
  },
]

const AboutHomeOne = () => {
  return (
    <>
      <div className="cs_height_130 cs_height_lg_60"></div>
      <Swiper
        loop={true}
        speed={1000}
        modules={[Navigation, Pagination]}
        navigation={{
          nextEl: ".cs_swiper_button_next",
          prevEl: ".cs_swiper_button_prev",
        }}
        pagination={{
          el: ".cs_pagination",
          clickable: true,
          type: "fraction",

          renderFraction: function (currentClass, totalClass) {
            return `<span class="${currentClass}"></span> 
             ${' / '}
             <span class="${totalClass}"></span>`;
          },

        }}
        className="cs_slider cs_slider_2">
        {about_slider.map((item, index) => (
          <SwiperSlide key={index} className="swiper-slide">
            <div className="cs_about cs_style_1">
              <div className="cs_about_bg cs_bg" style={{ backgroundImage: `url(${item.img})` }}></div>
              <div className="container">
                <div className="cs_about_text">
                  <div className="cs_section_heading cs_style_1">
                    <div className="cs_section_heading_text">
                      <div className="cs_section_subtitle">{item.sub_title}</div>
                      <h2 className="cs_section_title">
                        {item.title}
                      </h2>
                    </div>
                  </div>
                  <div className="cs_height_40 cs_height_lg_30"></div>
                  <p className="cs_m0">
                    {item.des}
                  </p>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}

        <div className="container">
          <div className="cs_swiper_controll">
            <div className="cs_pagination cs_style2 cs_primary_font"></div>
            <div className="cs_swiper_navigation_wrap">

              <div style={{ cursor: 'pointer' }} className="cs_swiper_button_prev">
                <svg width="82" height="24" viewBox="0 0 82 24" fill="none"
                  xmlns="http://www.w3.org/2000/svg">
                  <path d="M82 1H2L24 23" stroke="currentColor" />
                </svg>
              </div>
              <div style={{ cursor: 'pointer' }} className="cs_swiper_button_next">
                <svg width="82" height="24" viewBox="0 0 82 24" fill="none"
                  xmlns="http://www.w3.org/2000/svg">
                  <path d="M0 23H80L58 1" stroke="currentColor" />
                </svg>
              </div>

            </div>
          </div>
        </div>
      </Swiper>
    </>
  );
};

export default AboutHomeOne;