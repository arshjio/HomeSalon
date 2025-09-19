const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      if (el.tagName === "IMG") {
        el.src = el.dataset.src;
      } else {
        el.style.backgroundImage = `url(${el.dataset.bg})`;
      }
      el.classList.add("loaded");
      observer.unobserve(el);
    }
  });
});

document.querySelectorAll(".lazy, .lazy-bg").forEach(el => observer.observe(el));



const box1 = document.getElementById("box1");
const box2 = document.getElementById("box2");
const box3 = document.getElementById("box3");
const box4 = document.getElementById("box4");
const box5 = document.getElementById("box5");
const box6 = document.getElementById("box6");
const box7 = document.getElementById("box7");
const box8 = document.getElementById("box8");
const box9 = document.getElementById("box9");


const hairCut = document.getElementById("haircut");
const blowDry = document.getElementById("blowdry");
const color = document.getElementById("color");
const spa = document.getElementById("spa");
const keratin = document.getElementById("keratin");
const face = document.getElementById("face");
const deTan = document.getElementById("deTan");
const wax = document.getElementById("wax");
const massage = document.getElementById("massage");

if (box1 && hairCut) {
    box1.onclick = () => {
      hairCut.scrollIntoView({behavior:"smooth",block:"center"});
    }
}

if (box2 && blowDry) {
    box2.onclick = () => {
      blowDry.scrollIntoView({behavior:"smooth",block:"center"});
    }
}

if (box3 && color) {
    box3.onclick = () => {
      color.scrollIntoView({behavior:"smooth",block:"center"});
    }
}

if (box4 && spa) {
    box4.onclick = () => {
      spa.scrollIntoView({behavior:"smooth",block:"center"});
    }
}

if (box5 && keratin) {
    box5.onclick = () => {
      keratin.scrollIntoView({behavior:"smooth",block:"center"});
    }
}

if (box6 && face) {
    box6.onclick = () => {
      face.scrollIntoView({behavior:"smooth",block:"center"});
    }
}

if (box7 && deTan) {
    box7.onclick = () => {
      deTan.scrollIntoView({behavior:"smooth",block:"center"});
    }
}

if (box8 && wax) {
    box8.onclick = () => {
      wax.scrollIntoView({behavior:"smooth",block:"center"});
    }
}

if (box9 && massage) {
    box9.onclick = () => {
      massage.scrollIntoView({behavior:"smooth",block:"center"});
    }
}

if (box1 && hairCut) {
    box1.onclick = () => {
      hairCut.scrollIntoView({behavior:"smooth",block:"center"});
    }
}
