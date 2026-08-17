import gsap from "gsap";

export function initialFX() {
  document.body.style.overflowY = "auto";
  document.getElementsByTagName("main")[0]?.classList.add("main-active");

  gsap.to("body", {
    backgroundColor: "#0b080c",
    duration: 0.5,
    delay: 1,
  });

  gsap.fromTo(
    [".landing-intro h2", ".landing-intro h1", ".landing-info h3"],
    { opacity: 0, y: 60, filter: "blur(5px)" },
    {
      opacity: 1,
      duration: 1.2,
      filter: "blur(0px)",
      ease: "power3.inOut",
      y: 0,
      stagger: 0.12,
      delay: 0.3,
    }
  );

  gsap.fromTo(
    ".landing-info-h2",
    { opacity: 0, y: 30 },
    {
      opacity: 1,
      duration: 1.2,
      ease: "power1.inOut",
      y: 0,
      delay: 0.8,
    }
  );

  gsap.fromTo(
    [".header", ".icons-section", ".nav-fade"],
    { opacity: 0 },
    {
      opacity: 1,
      duration: 1.2,
      ease: "power1.inOut",
      delay: 0.1,
    }
  );

  // Role flip animation loop
  const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });
  const delay = 4;
  const delay2 = delay * 2 + 1;

  tl.fromTo(
    ".landing-h2-2",
    { opacity: 0, y: 80 },
    { opacity: 1, duration: 1.2, ease: "power3.inOut", y: 0, delay },
    0
  )
    .fromTo(
      ".landing-h2-1",
      { y: 80 },
      { duration: 1.2, ease: "power3.inOut", y: 0, delay: delay2 },
      1
    )
    .fromTo(
      ".landing-h2-1",
      { y: 0 },
      { y: -80, duration: 1.2, ease: "power3.inOut", delay },
      0
    )
    .to(
      ".landing-h2-2",
      { y: -80, duration: 1.2, ease: "power3.inOut", delay: delay2 },
      1
    );

  const tl2 = gsap.timeline({ repeat: -1, repeatDelay: 1 });
  tl2
    .fromTo(
      ".landing-h2-info-1",
      { opacity: 0, y: 80 },
      { opacity: 1, duration: 1.2, ease: "power3.inOut", y: 0, delay },
      0
    )
    .fromTo(
      ".landing-h2-info",
      { y: 80 },
      { duration: 1.2, ease: "power3.inOut", y: 0, delay: delay2 },
      1
    )
    .fromTo(
      ".landing-h2-info",
      { y: 0 },
      { y: -80, duration: 1.2, ease: "power3.inOut", delay },
      0
    )
    .to(
      ".landing-h2-info-1",
      { y: -80, duration: 1.2, ease: "power3.inOut", delay: delay2 },
      1
    );
}
