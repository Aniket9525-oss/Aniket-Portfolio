
/* ==============================
   1. MOBILE NAVIGATION
============================== */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// Close menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});


/* ==============================
   2. MOUSE 3D EFFECT
============================== */

const heroVisual = document.getElementById("heroVisual");

heroVisual.addEventListener("mousemove", (event) => {
  const rect = heroVisual.getBoundingClientRect();

  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  const rotateY = (x / rect.width - 0.5) * 15;
  const rotateX = (0.5 - y / rect.height) * 15;

  heroVisual.style.transform =
    `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
});

heroVisual.addEventListener("mouseleave", () => {
  heroVisual.style.transform = "rotateX(0deg) rotateY(0deg)";
});


/* ==============================
   3. SCROLL REVEAL ANIMATION
============================== */

const revealElements = document.querySelectorAll(
  ".section-label, .about-grid, .about-stats, .section-heading, .skill-card, .project-card, .contact-box"
);

revealElements.forEach(element => {
  element.classList.add("reveal");
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

revealElements.forEach(element => {
  observer.observe(element);
});


/* ==============================
   4. NAVBAR SCROLL EFFECT
============================== */

window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");

  if (window.scrollY > 50) {
    navbar.style.borderBottomColor = "#303820";
  } else {
    navbar.style.borderBottomColor = "rgba(197, 243, 59, 0.1)";
  }
});


/* ==============================
   5. PROJECT CARD MOUSE EFFECT
============================== */

document.querySelectorAll(".project-card").forEach(card => {

  card.addEventListener("mousemove", (event) => {

    const rect = card.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const rotateY = ((x / rect.width) - 0.5) * 5;
    const rotateX = ((y / rect.height) - 0.5) * -5;

    card.style.transform =
      `translateY(-5px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });

});

/* ==============================
   6. REAL 3D OBJECT WITH THREE.JS
============================== */

const canvas = document.getElementById("threeCanvas");

if (canvas && window.THREE) {

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    45,
    1,
    0.1,
    100
  );

  camera.position.z = 5;

  const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    alpha: true,
    antialias: true
  });

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(
    canvas.clientWidth,
    canvas.clientHeight
  );

  // 3D object
  const geometry = new THREE.TorusKnotGeometry(
    1.15,
    0.32,
    160,
    24,
    2,
    3
  );

  const material = new THREE.MeshPhysicalMaterial({
    color: 0xc5f33b,
    metalness: 0.75,
    roughness: 0.2,
    emissive: 0x526d12,
    emissiveIntensity: 0.5,
    wireframe: false
  });

  const object = new THREE.Mesh(geometry, material);
  scene.add(object);

  // Lighting
  const light1 = new THREE.PointLight(0xc5f33b, 3, 10);
  light1.position.set(3, 3, 4);
  scene.add(light1);

  const light2 = new THREE.PointLight(0xffffff, 2, 10);
  light2.position.set(-3, -2, 3);
  scene.add(light2);

  scene.add(new THREE.AmbientLight(0xffffff, 0.5));

  // Mouse interaction
  let mouseX = 0;
  let mouseY = 0;

  canvas.addEventListener("mousemove", (event) => {
    const rect = canvas.getBoundingClientRect();

    mouseX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.5;
    mouseY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.5;
  });

  // Animation
  function animate() {
    requestAnimationFrame(animate);

    object.rotation.x += 0.004;
    object.rotation.y += 0.007;

    object.rotation.x += (mouseY - object.rotation.x * 0.1) * 0.002;
    object.rotation.y += mouseX * 0.002;

    renderer.render(scene, camera);
  }

  // Responsive canvas
  const resizeObserver = new ResizeObserver(() => {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    if (width && height) {
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    }
  });

  resizeObserver.observe(canvas);

  animate();
}



    
// BACK TO TOP BUTTON
const backToTop = document.getElementById("backToTop");
if (backToTop) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      backToTop.classList.add("show");
    } else {
      backToTop.classList.remove("show");
    }
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}




// 3D LAPTOP MOUSE TILT

const laptopScene = document.querySelector(".laptop-scene");

if (laptopScene) {
  laptopScene.addEventListener("mousemove", (e) => {
    const rect = laptopScene.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    laptopScene.style.animation = "none";
    laptopScene.style.transform =
      `translateY(-5px) rotateY(${-18 + x * 15}deg) rotateX(${8 - y * 10}deg)`;
  });

  laptopScene.addEventListener("mouseleave", () => {
    laptopScene.style.transform = "";
    laptopScene.style.animation = "laptopFloat 4s ease-in-out infinite";
  });
}


const hero = document.querySelector(".hero");

if (hero) {
  hero.addEventListener("mousemove", (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 10;
    const y = (e.clientY / window.innerHeight - 0.5) * 10;

    hero.style.backgroundPosition = `${50 + x}% ${50 + y}%`;
  });

  hero.addEventListener("mouseleave", () => {
    hero.style.backgroundPosition = "center";
  });
}
// CONTACT FORM VALIDATION

document.addEventListener("DOMContentLoaded", () => {

  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  if (!contactForm) return;

  contactForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    if (!name || !email || !message) {
      formStatus.textContent = "Please fill all fields.";
      return;
    }

    formStatus.textContent = "Thank you, " + name + "! Your form is ready.";
    contactForm.reset();

  });

});
console.log("CONTACT SCRIPT LOADED");