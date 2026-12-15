import React from 'react';
import { TESTIMONIALS } from '../data/testimonials';
import { SectionHeading } from '../components/SectionHeading';
import { TestimonialCarousel } from '../components/TestimonialCarousel';
import { ImageWithFallback } from '../components/ImageWithFallback';

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="section-spacing bg-[#F8F5EF] border-b border-[#DCD6CB]"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Decorative Architectural Image */}
          <div className="lg:col-span-5 order-2 lg:order-1" data-aos="fade-in">
            <div className="aspect-[4/5] rounded-[6px] overflow-hidden border border-[#DCD6CB] bg-[#EDE8DF]">
              <ImageWithFallback
                src="/assets/images/interiors/testimonial-arch.jpg"
                alt="Illustrative quiet residential reading lounge with warm stone and wood finishes"
                className="h-full w-full object-cover"
                aspectLabel="Architectural Interior Lounge"
              />
            </div>
            <p className="mt-3 text-[12px] text-[#626C75]">
              Illustrative architectural lounge photography.
            </p>
          </div>

          {/* Right Editorial Testimonial Carousel */}
          <div className="lg:col-span-7 order-1 lg:order-2" data-aos="fade-in">
            <SectionHeading
              eyebrow="SAMPLE CLIENT EXPERIENCES"
              title="Every Property Journey Is Personal."
              description="The following fictional experiences illustrate the type of service a property consultancy may provide."
            />

            <div className="mt-8">
              <TestimonialCarousel testimonials={TESTIMONIALS} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
