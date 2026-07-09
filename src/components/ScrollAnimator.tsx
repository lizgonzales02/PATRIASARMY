import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollAnimator() {
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.documentElement.classList.add("motion-reduce");
      return;
    }

    document.documentElement.classList.add("js-ready");

    const context = gsap.context(() => {
      const revealGroups = gsap.utils.toArray<HTMLElement>("[data-reveal-group]");

      revealGroups.forEach((group) => {
        const items = Array.from(
          group.querySelectorAll<HTMLElement>("[data-reveal]")
        ).filter((item) => !item.classList.contains("character-spotlight-media"));
        if (!items.length) return;

        gsap.fromTo(
          items,
          {
            autoAlpha: 0,
            y: 90,
            scale: 0.97,
            filter: "blur(12px)",
          },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            filter: "blur(0px)",
            duration: 1.15,
            ease: "power3.out",
            stagger: 0.12,
            scrollTrigger: {
              trigger: group,
              start: "top 82%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      gsap.fromTo(
        ".full-hero-media",
        { scale: 1.08, yPercent: 6 },
        {
          scale: 1.18,
          yPercent: -10,
          ease: "none",
          scrollTrigger: {
            trigger: ".full-hero",
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        ".full-hero-copy",
        { yPercent: 0, opacity: 1 },
        {
          yPercent: -14,
          opacity: 0.18,
          ease: "none",
          scrollTrigger: {
            trigger: ".full-hero",
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        }
      );

      gsap.utils
        .toArray<HTMLElement>(
          ".split-feature-media, .story-promo-media, .full-quote-background"
        )
        .forEach((media) => {
        gsap.fromTo(
          media,
          { yPercent: 10, scale: 1.04 },
          {
            yPercent: -10,
            scale: 1.12,
            ease: "none",
            scrollTrigger: {
              trigger: media,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      });

      ScrollTrigger.matchMedia({
        "(min-width: 981px)": () => {
          gsap.utils.toArray<HTMLElement>(".character-spotlight").forEach((panel) => {
            const copy = panel.querySelector(".character-spotlight-copy");
            const media = panel.querySelector(".character-spotlight-media");

            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: panel,
                start: "top top",
                end: "+=60%",
                pin: true,
                scrub: 0.8,
                anticipatePin: 1,
              },
            });

            if (copy) {
              tl.fromTo(copy, { yPercent: 8 }, { yPercent: -6, ease: "none" }, 0);
            }

            if (media) {
              const image = media.querySelector(".character-spotlight-art");

              if (image) {
                tl.fromTo(
                  image,
                  { scale: 1.05, yPercent: 4 },
                  { scale: 1.14, yPercent: -4, ease: "none" },
                  0
                );
              }
            }
          });
        },
      });

      gsap.fromTo(
        ".full-quote-background",
        { scale: 1.08, yPercent: 8 },
        {
          scale: 1.16,
          yPercent: -8,
          ease: "none",
          scrollTrigger: {
            trigger: ".full-quote-panel",
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );

      ScrollTrigger.refresh();
    });

    return () => {
      context.revert();
      document.documentElement.classList.remove("js-ready");
      document.documentElement.classList.remove("motion-reduce");
    };
  }, []);

  return null;
}
