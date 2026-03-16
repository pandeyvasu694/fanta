var tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".two",
    start: "0% 95%",
    end: "70% 50%",
    scrub: true,
    // markers: true,
  },
});

tl.to(
  "#fanta",
  {
    top: "113%",
    left: "0%",
  },
  "orange",
);

tl.to(
  "#orange-cut",
  {
    top: "160%",
    left: "23%",
  },
  "orange",
);

tl.to(
  "#orange",
  {
    width: "15%",
    top: "170%",
    right: "10%",
  },
  "orange",
);

tl.to(
  "#leaf",
  {
    top: "107%",
    rotateX: "360deg",
    left: "83%",
  },
  "orange",
);

tl.to(
  "#leaf2",
  {
    top: "145%",
    rotateX: "180deg",
    left: "30%",
  },
  "orange",
);

var tl2 = gsap.timeline({
  scrollTrigger: {
    trigger: ".three",
    start: "0% 95%",
    end: "40% 50%",
    scrub: true,
    // markers: true,
  },
});

tl2.from(
  ".lemon1",
  {
    rotate: "-90deg",
    left: "-100%",
    top: "110%",
  },
  "ca",
);

tl2.from(
  "#cocacola",
  {
    rotate: "-90deg",
    top: "110%",
    left: "-100%",
  },
  "ca",
);

tl2.from(
  ".lemon2",
  {
    rotate: "90deg",
    left: "100%",
    top: "110%",
  },
  "ca",
);

tl2.from(
  "#pepsi",
  {
    rotate: "90deg",
    top: "110%",
    left: "100%",
  },
  "ca",
);

tl2.to(
  "#orange-cut",
  {
    left: "43%",
    top: "203%",
    rotateX: "360deg"
  },
  "ca",
);

tl2.to(
  "#fanta",
  {
    width: "34%",
    top: "220%",
    left: "33%",
  },
  "ca",
);
