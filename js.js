const navLinks = document.querySelectorAll("header nav a");
const logoLink = document.querySelector(".logo");
const sections = document.querySelectorAll("section");
const menuIcon = document.getElementById("menu-icon");
const navbar = document.querySelector("header nav");
const body = document.querySelector("body");
const services = document.querySelector(".services");


handleScroll();

menuIcon.addEventListener("click", () => {
  menuIcon.classList.toggle("fa-xmark");
  navbar.classList.toggle("active");
});

const activePage = () => {
  const header = document.querySelector("header");
  const barsBox = document.querySelector(".bars-box");

  header.classList.remove("active");
  setTimeout(() => {
    header.classList.add("active");
  }, 1100);

  navLinks.forEach((link) => {
    link.classList.remove("active");
  });

  barsBox.classList.remove("active");
  setTimeout(() => {
    barsBox.classList.add("active");
  }, 1100);

  sections.forEach((section) => {
    section.classList.remove("active");
  });

  menuIcon.classList.remove("fa-xmark");
  navbar.classList.remove("active");
};

navLinks.forEach((link, idx) => {
  link.addEventListener("click", () => {
    if (!link.classList.contains("active")) {
      activePage();

      link.classList.add("active");

      setTimeout(() => {
        sections[idx].classList.add("active");
        handleScroll();
      }, 1100);
    }
  });
});

logoLink.addEventListener("click", () => {
  if (!navLinks[0].classList.contains("active")) {
    activePage();

    navLinks[0].classList.add("active");

    setTimeout(() => {
      sections[0].classList.add("active");
      handleScroll();
    }, 1100);
  }
});

const resumeBtns = document.querySelectorAll(".resume-btn");

resumeBtns.forEach((btn, idx) => {
  btn.addEventListener("click", () => {
    const resumeDetails = document.querySelectorAll(".resume-detail");
    resumeBtns.forEach((btn) => {
      btn.classList.remove("active");
    });
    btn.classList.add("active");

    resumeDetails.forEach((detail) => {
      detail.classList.remove("active");
    });
    resumeDetails[idx].classList.add("active");
  });
});

const arrowRight = document.querySelector(
  ".portfolio-box .navigation .arrow-right",
);
const arrowLeft = document.querySelector(
  ".portfolio-box .navigation .arrow-left",
);

let index = 0;

const activePortfolio = () => {
  const imgSlide = document.querySelector(".portfolio-carousel .img-slide");
  const portfolioDetails = document.querySelectorAll(".portfolio-detail");

  imgSlide.style.transform = `translateX(calc(${index * -100}% - ${index * 2
    }rem))`;

  portfolioDetails.forEach((detail) => {
    detail.classList.remove("active");
  });
  portfolioDetails[index].classList.add("active");
};

arrowRight.addEventListener("click", () => {
  if (index < 5) {
    index++;
    arrowLeft.classList.remove("disabled");
    if (index === 5) {
      arrowRight.classList.add("disabled");
    }
  }
  activePortfolio();
});

arrowLeft.addEventListener("click", () => {
  if (index > 0) {
    index--;
    arrowRight.classList.remove("disabled");
    if (index === 0) {
      arrowLeft.classList.add("disabled");
    }
  }
  activePortfolio();
});

function handleScroll() {
  if (services && services.classList.contains("active")) {
    body.style.overflowY = "scroll";
  } else {
    body.style.overflowY = "hidden";
  }
}













document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".form");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = form.querySelector(".name").value.trim();
    const email = form.querySelector(".email").value.trim();
    const phone = form.querySelector(".phone").value.trim();
    const message = form.querySelector(".textarea").value.trim();
    const sarlavha = form.querySelector(".sarlavha").value.trim()
    // Telegram API uchun kerakli ma’lumotlar
    const token = "8648019168:AAHy4A1UKKCxCBTWhqu2bJLSouiw63F1XfY";
    const chat_id = "6405355766";
    const telegramUrl = `https://api.telegram.org/bot${token}/sendMessage`;

    const text = `
📩 *Yangi ariza!*
👤 Ismi: ${name}
📧 Email: ${email}
📞 Phone: ${phone}
💬 Sarlavha: ${sarlavha}
💬 Izoh: ${message}
    `;
    console.log(text);
    if (name.length > 2 && email.includes("@gmail.com") && phone.includes("+998") && message != "" && sarlavha != "") {


      fetch(telegramUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: chat_id,
          text: text
        }),
      })
        .then(res => res.json())
        .then(data => {
          console.log(data);

          if (data.ok) {
            Swal.fire({
              title: "Yuborildi",
              text: "Xabar muvaffaqiyatli jo'natildi",
              icon: "success"
            });
            form.reset();
          } else {
            Swal.fire({
              title: "Xatolik",
              text: data.description || "Xatolik yuz berdi",
              icon: "error"
            });
          }
        })
        .catch(error => {
          console.error(error);
          Swal.fire({
            title: "Xatolik",
            text: "Server bilan ulanishda muammo",
            icon: "error"
          });
        });
    } else {
      Swal.fire({
        title: "Xatolik",
        text: "Ma'lumotlar kiritishda xatolik!",
        icon: "error"
      });
    }
  });
});