(function ($) {
    "use strict";
    // Superfish on nav menu
    $('.nav-menu').superfish({
        animation: {
            opacity: 'show'
        },
        speed: 400
    });

    // Mobile Navigation
    if ($('#nav-menu-container').length) {
        var $mobile_nav = $('#nav-menu-container').clone().prop({
            id: 'mobile-nav'
        });
        $mobile_nav.find('> ul').attr({
            'class': '',
            'id': ''
        });
        $('body').append($mobile_nav);
        $('body').prepend('<button type="button" id="mobile-nav-toggle"><i class="ion-md-menu"></i></button>');
        $('body').append('<div id="mobile-body-overly"></div>');
        $('#mobile-nav').find('.menu-has-children').prepend('<i class="ion-md-arrow-dropdown"></i>');

        $(document).on('click', '.menu-has-children i', function (e) {
            $(this).next().toggleClass('menu-item-active');
            $(this).nextAll('ul').eq(0).slideToggle();
            $(this).toggleClass("ion-md-arrow-dropup ion-md-arrow-dropdown");
        });

        $(document).on('click', '#mobile-nav-toggle', function (e) {
            $('body').toggleClass('mobile-nav-active');
            $('#mobile-nav-toggle i').toggleClass('ion-md-close ion-md-menu');
            $('#mobile-body-overly').toggle();
        });

        $(document).click(function (e) {
            var container = $("#mobile-nav, #mobile-nav-toggle");
            if (!container.is(e.target) && container.has(e.target).length === 0) {
                if ($('body').hasClass('mobile-nav-active')) {
                    $('body').removeClass('mobile-nav-active');
                    $('#mobile-nav-toggle i').toggleClass('ion-md-close ion-md-menu');
                    $('#mobile-body-overly').fadeOut();
                }
            }
        });
    } else if ($("#mobile-nav, #mobile-nav-toggle").length) {
        $("#mobile-nav, #mobile-nav-toggle").hide();
    }

    // Header scroll
    $(window).scroll(function () {
        if ($(this).scrollTop() > 100) {
            $('.header').addClass('header-scrolled');
        } else {
            $('.header').removeClass('header-scrolled');
        }
    });

    if ($(window).scrollTop() > 100) {
        $('.header').addClass('header-scrolled');
    }

    // jQuery counterUp
    $('[data-toggle="counter-up"]').counterUp({
        delay: 10,
        time: 1000
    });

    // Clients carousel
    $(".clients-carousel").owlCarousel({
        autoplay: true,
        dots: true,
        loop: true,
        responsive: {0: {items: 2}, 768: {items: 4}, 900: {items: 6}}
    });

    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 100) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });

})(jQuery);




/* ------------------------------
   EXPANDING CARDS
--------------------------------*/
const panels = document.querySelectorAll('.expanding-cards .panel');
let currentIndex = 0;
let intervalTime = 4000;
let autoSlide;

function showPanel(index) {
  panels.forEach(panel => panel.classList.remove('active'));
  panels[index].classList.add('active');
  currentIndex = index;
}

function startAutoSlide() {
  autoSlide = setInterval(() => {
    let nextIndex = (currentIndex + 1) % panels.length;
    showPanel(nextIndex);
  }, intervalTime);
}

panels.forEach(panel => {
  panel.addEventListener('mouseenter', () => clearInterval(autoSlide));
  panel.addEventListener('mouseleave', () => startAutoSlide());

  panel.addEventListener('click', () => {
    showPanel([...panels].indexOf(panel));
    panel.classList.add('full-active');

    clearInterval(autoSlide);

    setTimeout(() => {
      panel.classList.remove('full-active');
      startAutoSlide();
    }, intervalTime);
  });
});

startAutoSlide();



/* ------------------------------
   CONTACT FORM FX
--------------------------------*/
const contactForm = document.getElementById('contactForm');
const formResponse = document.getElementById('formResponse');

contactForm.addEventListener('submit', function(e) {
  e.preventDefault();

  const submitBtn = contactForm.querySelector('.submit-btn');
  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending...';
  submitBtn.style.transform = 'scale(1.2)';
  submitBtn.style.boxShadow = '0 0 20px #ffd700';

  setTimeout(() => {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Send Message';
    submitBtn.style.transform = 'scale(1)';
    submitBtn.style.boxShadow = '';

    formResponse.textContent = 'Message sent successfully!';
    formResponse.style.opacity = '1';

    setTimeout(() => {
      formResponse.style.opacity = '0';
    }, 3000);

    contactForm.reset();
  }, 1500);
});

const inputs = document.querySelectorAll('.form-group input, .form-group textarea');
inputs.forEach(input => {
  input.addEventListener('mouseenter', () => {
    input.style.boxShadow = '0 0 20px #ffd700';
  });
  input.addEventListener('mouseleave', () => {
    input.style.boxShadow = '';
  });
});



/* ------------------------------
   WHATSAPP FLOATING ICON
--------------------------------*/
const whatsappBtn = document.querySelector('.whatsapp-btn');
let direction = 1;

setInterval(() => {
  let current = parseInt(getComputedStyle(whatsappBtn).bottom);
  if(current > 40) direction = -1;
  if(current < 30) direction = 1;
  whatsappBtn.style.bottom = (current + direction) + 'px';
}, 100);



/* ------------------------------
   UPDATE YEAR
--------------------------------*/
document.getElementById('year').textContent = new Date().getFullYear();



/* ------------------------------
   FOOTER ANIMATION
--------------------------------*/
const socialLinks = document.querySelectorAll('.footer-social a');
const footer = document.querySelector('.footer');

function animateSocial() {
  socialLinks.forEach((link, index) => {
    setTimeout(() => {
      link.style.transform = 'scale(1.4)';
      link.style.textShadow = '0 0 20px #ffd700';
      setTimeout(() => {
        link.style.transform = 'scale(1)';
        link.style.textShadow = 'none';
      }, 1000);
    }, index * 300);
  });
}

setInterval(animateSocial, 3000);

let lastScrollTop = 0;
window.addEventListener('scroll', () => {
  let st = window.scrollY;
  let offset = Math.sin(st / 100) * 10;
  footer.style.transform = `translateY(${offset}px)`;
});

const footerLinks = document.querySelectorAll('.footer-links ul li a');
footerLinks.forEach(link => {
  link.addEventListener('mouseenter', () => {
    link.style.transform = 'scale(1.2) rotate(-3deg)';
    link.style.color = '#ffd700';
  });
  link.addEventListener('mouseleave', () => {
    link.style.transform = 'scale(1)';
    link.style.color = '#fff';
  });
});

/* ===============================
        NEW CART SYSTEM
================================*/

let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* إضافة منتج للسلة */
function addToCart(name, price, img) {

    let exists = cart.find(item => item.name === name);

    if (exists) {
        exists.qty++;
    } else {
        cart.push({
            name,
            price: Number(price),
            img,
            qty: 1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

/* تشغيل كل أزرار Add to Cart */
document.querySelectorAll(".buy-btn").forEach(btn => {
    btn.addEventListener("click", function () {

        const card = this.closest(".service-card, .service-box");
        const name = card.querySelector("h3").innerText;
        const priceText = card.querySelector(".price").innerText.replace(/[^0-9]/g, "");
        const img = card.querySelector("img")?.src || "img/default.jpg";

        addToCart(name, priceText, img);
    });
});

/* تحديث عداد الـ Cart Icon */
function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    document.getElementById("cart-count").innerText = count;
}

updateCartCount();


const animatedElements = document.querySelectorAll(
    'h2, h3, p, .service-card, .about-col, .panel, .carousel-content'
  );

  // إضافة كلاس 'hidden' مبدئي لكل العناصر
  animatedElements.forEach(el => {
    el.classList.add('hidden');
  });

  // Observer
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in');
          entry.target.classList.remove('hidden');
          observer.unobserve(entry.target); // لمرة واحدة
        }
      });
    },
    { threshold: 0.1 } // يظهر لما 10% من العنصر يظهر
  );

  animatedElements.forEach(el => {
    observer.observe(el);
  });


// ======= Translations Object =======
const translations = {
  en: {
    page_title: "Engineers Assistance",

    // Header / Navbar
    logo_title: "Architects",
    nav_home: "Home",
    nav_about: "About",
    nav_services: "Services",
    nav_specializations: "Specializations",
    nav_contact: "Contact",
    nav_cart: "Cart",
    lang_toggle: "AR",

    // Carousel
    home_slide1_title: "Architects",
    home_slide1_desc: "We make it easy for architects to turn their ideas into realistic designs quickly and professionally.",
    home_slide1_btn: "Contact My",
    home_slide2_title: "Engineer assistance",
    home_slide2_desc: "Learn, design, and kickstart your project with confidence using our tools and expertise.",
    home_slide2_btn: "Contact My",
    home_slide3_title: "Architecture",
    home_slide3_desc: "Comprehensive design and rendering services, from floor plans to 3D models.",
    home_slide3_btn: "Contact My",
    carousel_prev: "Previous",
    carousel_next: "Next",

    // About Section
    about_title: "About Us",
    about_desc: "We provide professional architectural design services for students and industry clients, delivering high-quality architectural drawings, 3D models, and presentation storyboards. Our work is clean, functional, and tailored to meet the highest professional standards. Our team has collaborated with renowned architecture firms across Europe and the UK, contributing to projects in Spain, London, and beyond. In addition, we offer tutoring for all major architecture software, including Revit, Rhino, AutoCAD, and more, helping students and professionals develop practical, career-ready skills.",
    welcome_title: "Welcome to Our Site",
    welcome_desc: "We are a team of dedicated architectural designers, here to help you bring your vision to life with creativity, precision, and professional expertise.",
    read_more: "Read More",
    mission_title: "Our Mission",
    mission_desc: "We strive to deliver impactful and innovative solutions that enhance performance and create real value. Our mission is to achieve meaningful results through well-crafted strategies and efficient execution.",
    vision_title: "Our Vision",
    vision_desc: "We aim to shape a future built on continuous development and creativity. Our vision is to establish an integrated environment that supports growth and provides high-quality services that exceed client expectations.",
    objective_title: "Our Objective",
    objective_desc: "Our objective is to achieve clear, sustainable goals that strengthen operational efficiency. We focus on developing effective plans that improve performance and drive the organization toward long-term success.",

    // Services Section
    services_title: "Services Offered – Architectural Design & Tutoring",
    service1_title: "Architectural Drafting & Floor Plans",
    service1_desc: "Professional CAD drawings with accurate details and clean layouts.",
    service1_price: "From $25",
    service1_add: "Add to Cart",
    service1_enquire: "Enquire",
    service2_title: "Board & Presentation Storyboards",
    service2_desc: "Clean and impactful presentation boards for juries & submissions.",
    service2_price: "From $30",
    service2_add: "Add to Cart",
    service2_enquire: "Enquire",
    service3_title: "3D Modelling & Rendering (Revit / Rhino)",
    service3_desc: "High-quality 3D modeling for academic and professional work.",
    service3_price: "From $50",
    service3_add: "Add to Cart",
    service3_enquire: "Enquire",
    service4_title: "Software Tutoring",
    service4_desc: "Learn AutoCAD, Revit, Rhino, V-Ray and more with personalized sessions.",
    service4_price: "From $15",
    service4_add: "Add to Cart",
    service4_enquire: "Enquire",

    // Render Box
    render_title: "Render (Interior / Exterior / Masterplan / Other)",
    render_category_label: "Category:",
    render_interior: "Interior",
    render_exterior: "Exterior",
    render_masterplan: "Masterplan",
    render_other: "Other",
    render_quantity_label: "Quantity:",
    render_time_label: "Time:",
    render_3days: "3 days",
    render_48hours: "48 hours (+10%)",
    render_24hours: "24 hours (+20%)",
    render_price: "Price: $",
    render_buy: "BUY",
    render_enquire: "ENQUIRE",

    // 2D/3D Work
    work_title: "2D / 3D Work",
    work_type_label: "Type:",
    work_2d: "2D Plan/Section",
    work_3d: "3D Model",
    work_scale_label: "Scale / Detail:",
    work_quantity_label: "Quantity:",
    work_time_label: "Time:",
    work_3days: "3 days",
    work_48hours: "48 hours (+10%)",
    work_24hours: "24 hours (+20%)",
    work_price: "Price: $",
    work_buy: "BUY",
    work_enquire: "ENQUIRE",

    // Poster Design
    poster_title: "Poster Design (1–10)",
    poster_number_label: "Poster Number:",
    poster1: "Poster 1",
    poster2: "Poster 2",
    poster3: "Poster 3",
    poster4: "Poster 4",
    poster5: "Poster 5",
    poster6: "Poster 6",
    poster7: "Poster 7",
    poster8: "Poster 8",
    poster9: "Poster 9",
    poster10: "Poster 10",
    poster_size_label: "Size:",
    poster_a3: "A3",
    poster_a2: "A2",
    poster_a1: "A1",
    poster_time_label: "Time:",
    poster_3days: "3 days",
    poster_48hours: "48 hours (+10%)",
    poster_24hours: "24 hours (+20%)",
    poster_price: "Price: $",
    poster_buy: "BUY",
    poster_enquire: "ENQUIRE",

    // Specializations
    specializations_title: "Our Specializations",
    spec1: "Architectural visualization & technical drawings",
    spec2: "Bilingual design (Arabic & English)",
    spec3: "Fast, professional design delivery for Gulf and international clients",
    spec4: "Tutoring for all major architectural software",
    spec5: "Experience collaborating with top architecture firms across Europe and the UK",

    // Contact
    contact_title: "Get in Touch",
    contact_subtitle: "Contact Engineers Assistance for your architectural projects",
    contact_name: "Your Name",
    contact_email: "Your Email",
    contact_message: "Your Message",
    contact_send: "Send Message",

    // Footer
    footer_logo: "Engineers Assistance",
    footer_home: "Home",
    footer_about: "About",
    footer_services: "Services",
    footer_specializations: "Specializations",
    footer_contact: "Contact"
  },
  ar: {
    page_title: "مهندسين معماريين",

    // Header / Navbar
    logo_title: "مهندسين معماريين",
    nav_home: "الرئيسية",
    nav_about: "من نحن",
    nav_services: "الخدمات",
    nav_specializations: "التخصصات",
    nav_contact: "اتصل بنا",
    nav_cart: "السلة",
    lang_toggle: "EN",

    // Carousel
    home_slide1_title: "مهندسين معماريين",
    home_slide1_desc: "نجعل من السهل على المهندسين تحويل أفكارهم إلى تصاميم واقعية بسرعة وباحترافية.",
    home_slide1_btn: "اتصل بي",
    home_slide2_title: "مساعدة المهندس",
    home_slide2_desc: "تعلم وصمم وانطلق في مشروعك بثقة باستخدام أدواتنا وخبرتنا.",
    home_slide2_btn: "اتصل بي",
    home_slide3_title: "الهندسة المعمارية",
    home_slide3_desc: "خدمات تصميم وعرض شاملة، من المخططات إلى النماذج ثلاثية الأبعاد.",
    home_slide3_btn: "اتصل بي",
    carousel_prev: "السابق",
    carousel_next: "التالي",

    // About Section
    about_title: "من نحن",
    about_desc: "نحن نقدم خدمات تصميم معماري احترافية للطلاب والعملاء الصناعيين، نقدم رسومات هندسية عالية الجودة ونماذج ثلاثية الأبعاد ولوحات عرض. عملنا نظيف وعملي ومصمم وفق أعلى المعايير. فريقنا تعاون مع شركات معمارية مرموقة في أوروبا والمملكة المتحدة، في مشاريع بإسبانيا ولندن وما بعدها. بالإضافة إلى ذلك، نقدم دروس تعليمية لجميع برامج العمارة الرئيسية مثل Revit و Rhino و AutoCAD لمساعدة الطلاب والمحترفين على تطوير مهارات عملية جاهزة للوظيفة.",
    welcome_title: "مرحباً بكم في موقعنا",
    welcome_desc: "نحن فريق من مصممي العمارة المتفانين لمساعدتك في تحقيق رؤيتك بحرفية ودقة وإبداع.",
    read_more: "اقرأ المزيد",
    mission_title: "مهمتنا",
    mission_desc: "نسعى لتقديم حلول مبتكرة وفعّالة تعزز الأداء وتخلق قيمة حقيقية. مهمتنا هي تحقيق نتائج ذات معنى من خلال استراتيجيات مصممة بعناية وتنفيذ فعال.",
    vision_title: "رؤيتنا",
    vision_desc: "نسعى لتشكيل مستقبل يعتمد على التطوير المستمر والإبداع. رؤيتنا هي إنشاء بيئة متكاملة تدعم النمو وتوفر خدمات عالية الجودة تتجاوز توقعات العملاء.",
    objective_title: "هدفنا",
    objective_desc: "هدفنا هو تحقيق أهداف واضحة ومستدامة تعزز الكفاءة التشغيلية. نركز على تطوير خطط فعّالة لتحسين الأداء ودفع المنظمة نحو النجاح طويل الأمد.",

    // Services Section
    services_title: "الخدمات المقدمة – التصميم المعماري والتدريب",
    service1_title: "رسومات وتصميمات هندسية",
    service1_desc: "رسومات CAD احترافية بتفاصيل دقيقة وتصميمات نظيفة.",
    service1_price: "من $25",
    service1_add: "أضف للسلة",
    service1_enquire: "استفسار",
    service2_title: "لوحات العرض والتقديم",
    service2_desc: "لوحات عرض نظيفة وفعّالة للاجتماعات والتقديمات.",
    service2_price: "من $30",
    service2_add: "أضف للسلة",
    service2_enquire: "استفسار",
    service3_title: "النمذجة ثلاثية الأبعاد (Revit / Rhino)",
    service3_desc: "نمذجة ثلاثية الأبعاد عالية الجودة للأعمال الأكاديمية والمهنية.",
    service3_price: "من $50",
    service3_add: "أضف للسلة",
    service3_enquire: "استفسار",
    service4_title: "تدريب على البرامج",
    service4_desc: "تعلم AutoCAD و Revit و Rhino و V-Ray وأكثر من ذلك مع جلسات شخصية.",
    service4_price: "من $15",
    service4_add: "أضف للسلة",
    service4_enquire: "استفسار",

    // Render Box
    render_title: "الرندر (داخلي / خارجي / المخطط الرئيسي / آخر)",
    render_category_label: "الفئة:",
    render_interior: "داخلي",
    render_exterior: "خارجي",
    render_masterplan: "المخطط الرئيسي",
    render_other: "آخر",
    render_quantity_label: "الكمية:",
    render_time_label: "الوقت:",
    render_3days: "3 أيام",
    render_48hours: "48 ساعة (+10%)",
    render_24hours: "24 ساعة (+20%)",
    render_price: "السعر: $",
    render_buy: "شراء",
    render_enquire: "استفسار",

    // 2D/3D Work
    work_title: "أعمال 2D / 3D",
    work_type_label: "النوع:",
    work_2d: "مخطط / قسم 2D",
    work_3d: "نموذج 3D",
    work_scale_label: "المقياس / التفاصيل:",
    work_quantity_label: "الكمية:",
    work_time_label: "الوقت:",
    work_3days: "3 أيام",
    work_48hours: "48 ساعة (+10%)",
    work_24hours: "24 ساعة (+20%)",
    work_price: "السعر: $",
    work_buy: "شراء",
    work_enquire: "استفسار",

    // Poster Design
    poster_title: "تصميم الملصقات (1–10)",
    poster_number_label: "رقم الملصق:",
    poster1: "ملصق 1",
    poster2: "ملصق 2",
    poster3: "ملصق 3",
    poster4: "ملصق 4",
    poster5: "ملصق 5",
    poster6: "ملصق 6",
    poster7: "ملصق 7",
    poster8: "ملصق 8",
    poster9: "ملصق 9",
    poster10: "ملصق 10",
    poster_size_label: "الحجم:",
    poster_a3: "A3",
    poster_a2: "A2",
    poster_a1: "A1",
    poster_time_label: "الوقت:",
    poster_3days: "3 أيام",
    poster_48hours: "48 ساعة (+10%)",
    poster_24hours: "24 ساعة (+20%)",
    poster_price: "السعر: $",
    poster_buy: "شراء",
    poster_enquire: "استفسار",

    // Specializations
    specializations_title: "تخصصاتنا",
    spec1: "تصور هندسي ورسومات فنية",
    spec2: "تصميم ثنائي اللغة (العربية والإنجليزية)",
    spec3: "تسليم تصميم سريع واحترافي للعملاء الخليجيين والدوليين",
    spec4: "تدريب على جميع برامج العمارة الرئيسية",
    spec5: "خبرة في التعاون مع أفضل شركات العمارة في أوروبا والمملكة المتحدة",

    // Contact
    contact_title: "تواصل معنا",
    contact_subtitle: "اتصل بمساعدة المهندسين لمشاريعك المعمارية",
    contact_name: "اسمك",
    contact_email: "البريد الإلكتروني",
    contact_message: "رسالتك",
    contact_send: "إرسال الرسالة",

    // Footer
    footer_logo: "مساعدة المهندسين",
    footer_home: "الرئيسية",
    footer_about: "من نحن",
    footer_services: "الخدمات",
    footer_specializations: "التخصصات",
    footer_contact: "اتصل بنا"
  }
};

// ======= Language Toggle =======
document.getElementById('lang-toggle').addEventListener('click', function() {
    const currentLang = document.documentElement.lang || 'en';
    const newLang = currentLang === 'en' ? 'ar' : 'en';
    document.documentElement.lang = newLang;
    document.body.dir = newLang === 'ar' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-key]').forEach(el => {
        const key = el.getAttribute('data-key');
        if (translations[newLang][key]) {
            if(el.placeholder !== undefined && el.placeholder !== "") {
                el.placeholder = translations[newLang][key];
            } else {
                el.innerText = translations[newLang][key];
            }
        }
    });

    // Update button text
    this.innerText = translations[newLang]['lang_toggle'];
});











































