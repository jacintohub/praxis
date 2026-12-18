// Content stays visible without GSAP or when reduced motion is requested.
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
if (window.gsap && !motionPreference.matches) {
  const gsap = window.gsap;
  const entrance = gsap.timeline({defaults:{duration:0.95,ease:'power3.out'}});
  entrance.from('.brand',{y:18,opacity:0})
    .from('.hero-copy > *',{y:25,opacity:0,stagger:0.13},'-=0.55');
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const section = entry.target;
      const elements = section.matches('.about')
        ? section.querySelectorAll('.about-content > *')
        : section.querySelectorAll('h2, .grid > article, .wrap > .cta');
      gsap.from(elements,{y:32,opacity:0,duration:0.85,stagger:0.11,ease:'power3.out',clearProps:'transform,opacity'});
      if (section.matches('.about')) gsap.from('.about-scene',{opacity:0,duration:1.2,ease:'power2.out',clearProps:'opacity'});
      observer.unobserve(section);
    }
  },{threshold:0.1});
  document.querySelectorAll('.section, .about').forEach(section => observer.observe(section));
  motionPreference.addEventListener('change', event => {
    if (event.matches) {
      observer.disconnect();
      gsap.globalTimeline.progress(1);
      gsap.set('.brand, .hero-copy > *, .section h2, .grid > article, .section .cta, .about-content > *, .about-scene',{clearProps:'transform,opacity'});
    }
  });
}
