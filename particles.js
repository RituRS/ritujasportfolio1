// loads tsParticles dynamically and creates musical note characters as particles
(function loadParticles(){
  const s = document.createElement('script');
  s.src = "https://cdn.jsdelivr.net/npm/tsparticles@2.12.0/tsparticles.bundle.min.js";
  s.onload = () => {
    tsParticles.load("particles-js", {
      fpsLimit: 60,
      background: { color: "transparent" },
      detectRetina: true,
      particles: {
        number: { 
          value: 45, 
          density: { 
            enable: true, 
            area: 900 
          } 
        },
        shape: {
          type: "char",
          character: {
            value: ["♪","♫","♩","♬","🎵","🎶"],
            font: "Verdana",
            style: "",
            weight: "400",
            fill: true
          }
        },
        color: { 
          value: ["#e94560","#ff7e93","#ff9fcf", "#4fc3f7", "#66bb6a"] 
        },
        opacity: { 
          value: 0.9, 
          random: { 
            enable: true, 
            minimumValue: 0.5 
          },
          animation: {
            enable: true,
            speed: 1,
            minimumValue: 0.3,
            sync: false
          }
        },
        size: { 
          value: { 
            min: 14, 
            max: 28 
          },
          animation: {
            enable: true,
            speed: 4,
            minimumValue: 0.3,
            sync: false
          }
        },
        move: { 
          enable: true, 
          speed: 1.5, 
          direction: "none", 
          outModes: { 
            default: "bounce" 
          },
          random: true,
          straight: false,
          attract: {
            enable: true,
            rotateX: 600,
            rotateY: 1200
          }
        },
        rotate: { 
          value: 15, 
          random: true, 
          direction: "random", 
          animation: { 
            enable: true, 
            speed: 10 
          } 
        },
      },
      interactivity: {
        events: { 
          onHover: { 
            enable: true, 
            mode: "repulse",
            parallax: {
              enable: true,
              force: 60,
              smooth: 10
            }
          }, 
          onClick: { 
            enable: true, 
            mode: "push" 
          } 
        },
        modes: { 
          repulse: { 
            distance: 120,
            duration: 0.4
          },
          push: {
            quantity: 4
          },
          bubble: {
            distance: 200,
            size: 10,
            duration: 2,
            opacity: 0.8
          }
        }
      },
      backgroundMask: {
        cover: {
          color: {
            value: {
              r: 0,
              g: 0,
              b: 0
            }
          },
          opacity: 0.1
        },
        enable: false
      }
    });
  };
  document.head.appendChild(s);
})();