import { Hero } from "@/components/sections/Hero";
import { SignatureDishes } from "@/components/sections/SignatureDishes";
import { NoMsgStory } from "@/components/sections/NoMsgStory";
import { Testimonials } from "@/components/sections/Testimonials";
import { OrderOnline } from "@/components/sections/OrderOnline";
import { LocationTeaser } from "@/components/sections/LocationTeaser";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SignatureDishes />
      <NoMsgStory />
      <OrderOnline />
      <Testimonials />
      <LocationTeaser />
    </>
  );
}
