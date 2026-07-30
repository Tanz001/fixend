import { useCallback, useEffect, useRef, useState } from "react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import Autoplay from "embla-carousel-autoplay";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const testimonials = [
  {
    name: "Antonis Karaztsaz",
    role: "Greece",
    content:
      "The developer has been working with us for the past 12 months so I can provide an objective recommendation for him. He is a talented developer commanding a strong degree of professionalism. He has been diligently working on executing successfully the tasks he was assigned while putting his developing creativity to work towards solving any problems that have come up. I highly recommend him as your next partner for App development needs.",
    rating: 5,
    date: "1 year ago",
  },
  {
    name: "Steve Glukh",
    role: "United States",
    content:
      "Pleasure to work with. Professional communication and prompt responses, as well as great work. Will continue to work with on existing and new projects, as I believe he is honest and hardworking to deliver the project as expected.",
    rating: 5,
    date: "2 years ago",
  },
  {
    name: "Connective Mind",
    role: "United States",
    content:
      "The developer was diligent and understood our project quickly. He was always attentive to communication and rapidly corrected what was requested. I highly recommend him.",
    rating: 5,
    date: "2 years ago",
  },
  {
    name: "Gluedme",
    role: "United States",
    content:
      "Very helpful with the process and faster than expected delivery. Communication was above expectations. Revisions were completed quickly. Overall a great experience from start to finish.",
    rating: 5,
    date: "2 years ago",
  },
];

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export function Testimonials() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);
  const autoplay = useRef(
    Autoplay({ delay: 5000, stopOnInteraction: false, stopOnMouseEnter: true })
  );

  useEffect(() => {
    if (!api) return;

    const sync = () => {
      setCount(api.scrollSnapList().length);
      setCurrent(api.selectedScrollSnap());
    };

    sync();
    api.on("select", sync);
    api.on("reInit", sync);

    return () => {
      api.off("select", sync);
      api.off("reInit", sync);
    };
  }, [api]);

  const scrollTo = useCallback(
    (index: number) => api?.scrollTo(index),
    [api]
  );

  return (
    <section id="testimonials" className="py-20 bg-muted/30 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Client{" "}
              <span className="tech-gradient bg-clip-text text-transparent">
                Testimonials
              </span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Don't just take our word for it. Hear from the leaders who have
              transformed their businesses with our innovative technology
              solutions.
            </p>
          </div>

          <Carousel
            setApi={setApi}
            opts={{
              align: "start",
              loop: true,
            }}
            plugins={[autoplay.current]}
            className="relative"
            onMouseEnter={() => autoplay.current.stop()}
            onMouseLeave={() => autoplay.current.play()}
          >
            <CarouselContent className="-ml-4 md:-ml-6">
              {testimonials.map((testimonial) => (
                <CarouselItem
                  key={testimonial.name}
                  className="pl-4 md:pl-6 basis-full md:basis-1/2"
                >
                  <Card className="h-full border-border/50 bg-card/50 backdrop-blur-sm transition-shadow duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
                    <CardContent className="flex h-full min-h-[320px] flex-col p-6 sm:p-8">
                      <div className="mb-6 flex items-start justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full tech-gradient text-sm font-bold text-white shadow-md shadow-primary/20">
                            {getInitials(testimonial.name)}
                          </div>
                          <div>
                            <h4 className="text-lg font-bold leading-tight">
                              {testimonial.name}
                            </h4>
                            <p className="text-sm font-semibold text-primary">
                              {testimonial.role}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {testimonial.date}
                            </p>
                          </div>
                        </div>
                        <Quote className="h-8 w-8 shrink-0 text-primary/25" />
                      </div>

                      <div className="mb-4 flex gap-1">
                        {Array.from({ length: testimonial.rating }).map((_, i) => (
                          <Star
                            key={i}
                            className="h-4 w-4 fill-yellow-400 text-yellow-400"
                          />
                        ))}
                      </div>

                      <p className="flex-1 text-foreground/90 leading-relaxed">
                        &ldquo;{testimonial.content}&rdquo;
                      </p>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>

            <div className="mt-8 flex items-center justify-center gap-4">
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="h-10 w-10 rounded-full border-border/60 bg-background/80 transition-colors hover:bg-primary hover:text-primary-foreground"
                onClick={() => api?.scrollPrev()}
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>

              <div className="flex items-center gap-2">
                {Array.from({ length: count }).map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => scrollTo(index)}
                    aria-label={`Go to testimonial ${index + 1}`}
                    aria-current={current === index}
                    className={cn(
                      "h-2.5 rounded-full transition-all duration-300",
                      current === index
                        ? "w-8 tech-gradient"
                        : "w-2.5 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                    )}
                  />
                ))}
              </div>

              <Button
                type="button"
                variant="outline"
                size="icon"
                className="h-10 w-10 rounded-full border-border/60 bg-background/80 transition-colors hover:bg-primary hover:text-primary-foreground"
                onClick={() => api?.scrollNext()}
                aria-label="Next testimonial"
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  );
}
