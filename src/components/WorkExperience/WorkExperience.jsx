import React, {useRef} from 'react'
import './WorkExperience.css'
import {Work_Experience} from '../Utility/SkillData'
import ExperienceCard from './ExperienceCard'
import Slider from "react-slick";
import {Container} from 'react-bootstrap'
import { FaArrowRight, FaArrowLeft } from "react-icons/fa6";
 const WorkExperience = () => {
  const sliderRef = useRef();
  const settings = {
    dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 2,
  slidesToScroll: 1,
  arrows: false,
  responsive: [
   {
    breakpoint: 1024,
    settings: {
      slidesToShow: 1,
      slidesToScroll: 1,
    },
   },
    
  ],
  };
  const slideRight = () => {
    sliderRef.current.slickNext();
  };
  const slideLeft = () => {
    sliderRef.current.slickPrev();
  };
  return (
    <section className='exprience-container'>
       <Container>
       <h5>Client Says</h5>
        <div className='exprience-content'>
          <div className='arrows-right' >
            <span className='right' onClick={slideRight}><FaArrowRight/></span>
          </div>
          <div className='arrows-left'>
            <span className='left'  onClick={slideLeft}><FaArrowLeft/></span>
          </div>
          <Slider ref={sliderRef} {...settings}>
            { Work_Experience.map((item) => (
                <ExperienceCard key={item.title} details={item} />
            ))

            }
            </Slider>
        </div>
       </Container>
    </section>
  );
};
export default WorkExperience;