import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';

import slide1 from '../../../assets/pexels-ash-craig-122861-376464.jpg';
import slide2 from '../../../assets/pexels-janetrangdoan-1132047.jpg';
import slide3 from '../../../assets/pexels-kaip-996329.jpg';
import slide4 from '../../../assets/pexels-minan1398-1087727.jpg';
import slide5 from '../../../assets/pexels-pixabay-208512.jpg';
import SectionTitle from '../../../components/SectionTitle/SectionTitle';


const Category = () => {
    return (
       <section>
        <SectionTitle

        subHeading={"From 7 am to 10 pm"}
        
        heading={"What we deliver"}>


        </SectionTitle>
         <Swiper
        slidesPerView={4}
        spaceBetween={30}
        centeredSlides={true}
        pagination={{
          clickable: true,
        }}
        modules={[Pagination]}
        className="mySwiper mb-24"
      >
        <SwiperSlide><img src={slide1} alt="" />
        <h3 className='text4xl uppercase text-center -mt-16 text-white font-bold '>Foods</h3>
        </SwiperSlide>
        <SwiperSlide><img src={slide2} alt="" />
        <h3 className='text4xl uppercase text-center -mt-16 text-white font-bold '>Fruits</h3>
        </SwiperSlide>
        <SwiperSlide><img src={slide3} alt="" />
        <h3 className='text4xl uppercase text-center -mt-16 text-white font-bold '>Clothes</h3>
        </SwiperSlide>
        <SwiperSlide><img src={slide4} alt="" />
        <h3 className='text4xl uppercase text-center -mt-16 text-white font-bold '>Bags</h3></SwiperSlide>
        <SwiperSlide><img src={slide5} alt="" />
        <h3 className='text4xl uppercase text-center -mt-16 text-white font-bold '>Medicines</h3>
        </SwiperSlide>
        
      </Swiper>
       </section>
    );
};

export default Category;