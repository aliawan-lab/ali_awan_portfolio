import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";
import { testimonials } from "@/data";

export function AnimatedTestimonialsDemo() {
  return (
    <section id="testimonials" className="py-20 w-full">
      <h1 className="heading">
        {" "}
        <span className="text-purple">Academic & Industry Endorsements</span>
      </h1>
      <p className="text-center text-white-200 text-sm md:text-base mt-3 max-w-2xl mx-auto">
        Professional Endorsements from Bachelor’s and Master’s Research Supervisors and Industry Leadership in Saudi Arabia, Recognizing My Expertise in GIS, Remote Sensing, Forestry and Environmental Sciences
      </p>
            <AnimatedTestimonials testimonials={testimonials} autoplay={false} />
    </section>
  );
}

export default AnimatedTestimonialsDemo;
