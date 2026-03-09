const products = [
  {
    id: 1,
    type: "hot",
    name: "إسبريسو",
    price: "45 ج.م",
    ing: "بن مطحون مضغوط",
    ben: "تركيز فائق وطاقة هائلة",
    img: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400&q=75",
  },
  {
    id: 2,
    type: "hot",
    name: "كابتشينو",
    price: "55 ج.م",
    ing: "إسبريسو، حليب، رغوة حليب",
    ben: "مذاق كريمي يقلل التوتر",
    img: "https://images.unsplash.com/photo-1534778101976-62847782c213?w=400&q=75",
  },
  {
    id: 3,
    type: "hot",
    name: "لاتيه كراميل",
    price: "65 ج.م",
    ing: "إسبريسو، حليب، كراميل",
    ben: "يوازن السكر في الدم بالقهوة",
    img: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=400&q=75",
  },
  {
    id: 4,
    type: "hot",
    name: "قهوة تركي ",
    price: "45 ج.م",
    ing: "بن تركي، محوج، ماء",
    ben: "تحسين الذاكرة والنشاط الذهني",
    img: "imgs/قهوه تركي.jpeg",
  },
  {
    id: 5,
    type: "hot",
    name: "موكا ساخنة",
    price: "70 ج.م",
    ing: "إسبريسو، شوكولاتة، حليب",
    ben: "تعزيز هرمون السعادة",
    img: "imgs/موكا.jpeg",
  },
  {
    id: 6,
    type: "hot",
    name: "شاي ",
    price: "30 ج.م",
    ing: "أوراق شاي ممتاز، ماء مغلي",
    ben: "تنقية السموم من الجسم",
    img: "imgs/شاي.jpeg",
  },
  {
    id: 7,
    type: "hot",
    name: "شاي أخضر ياسمين",
    price: "35 ج.م",
    ing: "شاي أخضر، أزهار ياسمين",
    ben: "تهدئة الأعصاب وحرق الدهون",
    img: "https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?w=400&q=75",
  },
  {
    id: 8,
    type: "hot",
    name: "سحلب ملكي",
    price: "55 ج.م",
    ing: "سحلب، حليب، مكسرات فريش",
    ben: "تدفئة مثالية وطاقة شتوية",
    img: "imgs/سحلب ملكي.jpeg",
  },
  {
    id: 9,
    type: "hot",
    name: "هوت تشوكليت",
    price: "75 ج.م",
    ing: "كاكاو، حليب دافئ، نوتيلا",
    ben: "استرخاء عميق وتعديل مزاج",
    img: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=400&q=75",
  },
  {
    id: 10,
    type: "hot",
    name: "كركديه",
    price: "30 ج.م",
    ing: "أزهار كركديه، ماء مغلي",
    ben: "تنظيم ضغط الدم الطبيعي",
    img: "imgs/كركديه.jpeg",
  },
  {
    id: 11,
    type: "hot",
    name: "فلات وايت",
    price: "60 ج.م",
    ing: "ريستريتو، حليب ناعم",
    ben: "توازن مثالي بين الحليب والبن",
    img: "imgs/فلات ويت.jpeg",
  },
  {
    id: 12,
    type: "hot",
    name: "قهوة فرنساوي",
    price: "50 ج.م",
    ing: "بن، كريمة، فانيليا",
    ben: "نكهة هادئة ومريحة للحواس",
    img: "imgs/قهوه فرنساوي.jpeg",
  },
  {
    id: 13,
    type: "hot",
    name: "كراميل ميكياتو ",
    price: "55 ج.م",
    ing: "إسبريسو، رغوة حليب خفيفة",
    ben: "قهوة قوية بلمسة ناعمة",
    img: "imgs/كراميل ماكياتو.jpeg",
  },
  {
    id: 14,
    type: "hot",
    name: "ينسون",
    price: "25 ج.م",
    ing: "بذور ينسون طبيعي",
    ben: "مهدئ للجهاز التنفسي",
    img: "imgs/ينسون.jpeg",
  },
  {
    id: 15,
    type: "hot",
    name: "زنجبيل باليمون",
    price: "35 ج.م",
    ing: "زنجبيل فريش، ليمون، عسل",
    ben: "تقوية المناعة ومكافحة الزكام",
    img: "imgs/جنزابيل باليمون.jpeg",
  },
  {
    id: 16,
    type: "hot",
    name: "قهوة بندق",
    price: "50 ج.م",
    ing: "بن، نكهة البندق الطبيعية",
    ben: "رائحة ذكية تحسن المود",
    img: "imgs/قهوه بندق.jpeg",
  },
  {
    id: 17,
    type: "hot",
    name: "شاي مغربي",
    price: "40 ج.م",
    ing: "شاي أخضر، نعناع طازج",
    ben: "يساعد في الهضم المريح",
    img: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400&q=75",
  },
  {
    id: 18,
    type: "hot",
    name: "أمريكانو",
    price: "45 ج.م",
    ing: "إسبريسو، ماء ساخن",
    ben: "قهوة نقية بدون إضافات",
    img: "imgs/امريكانو.jpeg",
  },
  {
    id: 19,
    type: "hot",
    name: "شاي كرك",
    price: "45 ج.م",
    ing: "شاي، حليب، هيل، زعفران",
    ben: "طاقة ونكهة عربية أصيلة",
    img: "imgs/شاي كرك.jpeg ",
  },
  {
    id: 20,
    type: "hot",
    name: "قهوة عربية",
    price: "50 ج.م",
    ing: "بن فاتح، هيل، زعفران",
    ben: "أصالة وتحسين الدورة الدموية",
    img: "imgs/قهوه عربية.jpeg",
  },
  {
    id: 21,
    type: "cold",
    name: "آيس سبانش لاتيه",
    price: "75 ج.م",
    ing: "إسبريسو، حليب مكثف، ثلج",
    ben: "انتعاش مذهل ومذاق غني",
    img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=75",
  },
  {
    id: 22,
    type: "cold",
    name: "فرابوتشينو كراميل",
    price: "85 ج.م",
    ing: "قهوة مبردة، كراميل، كريمة",
    ben: "يبرد يومك ويحسن حالتك",
    img: "imgs/فرابتشينو كراميل.jpeg",
  },
  {
    id: 23,
    type: "cold",
    name: "عصير برتقال",
    price: "45 ج.م",
    ing: "برتقال طبيعي معصور",
    ben: "فيتامين C مركز للنشاط",
    img: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&q=75",
  },
  {
    id: 24,
    type: "cold",
    name: "ليمون نعناع مثلج",
    price: "50 ج.م",
    ing: "ليمون، نعناع، ثلج، صودا",
    ben: "قمة الانتعاش الصيفي",
    img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400&q=75",
  },
  {
    id: 25,
    type: "cold",
    name: "سموثي مانجو",
    price: "60 ج.م",
    ing: "مانجو طبيعي، عسل، ثلج",
    ben: "طاقة طبيعية وفيتامينات",
    img: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&q=75",
  },
  {
    id: 26,
    type: "cold",
    name: "آيس تي خوخ",
    price: "50 ج.م",
    ing: "شاي، نكهة الخوخ، ثلج",
    ben: "يروي العطش بلطف وخفة",
    img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&q=75",
  },
  {
    id: 27,
    type: "cold",
    name: "بلو لاجون موهيتو",
    price: "65 ج.م",
    ing: "سيرب أزرق، ليمون، نعناع",
    ben: "شكل رائع وانتعاش فوري",
    img: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=400&q=75",
  },
  {
    id: 28,
    type: "cold",
    name: "ميلك شيك أوريو",
    price: "75 ج.م",
    ing: "آيس كريم، حليب، أوريو",
    ben: "سعادة حقيقية في كل رشفة",
    img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&q=75",
  },
  {
    id: 29,
    type: "cold",
    name: "سموثي فراولة",
    price: "65 ج.م",
    ing: "فراولة فريش، زبادي، ثلج",
    ben: "مفيد للبشرة وصحة القلب",
    img: "imgs/سموزي فراولة.jpeg",
  },
  {
    id: 30,
    type: "cold",
    name: "آيس موكا بيضاء",
    price: "80 ج.م",
    ing: "إسبريسو، شوكولاتة بيضاء، ثلج",
    ben: "مذاق فاخر ومنعش جداً",
    img: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=400&q=75",
  },
  {
    id: 30,
    type: "cold",
    name: "مانجا سموزي ",
    price: "75 ج.م",
    ing: "إسبريسو، شوكولاتة بيضاء، ثلج",
    ben: "مذاق فاخر ومنعش جداً",
    img: "imgs/سموزي مانجا.jpeg",
  },
  {
    id: 30,
    type: "cold",
    name: "بيناكولادا",
    price: "90 ج.م",
    ing: "إسبريسو، شوكولاتة بيضاء، ثلج",
    ben: "مذاق فاخر ومنعش جداً",
    img: "imgs/بينا كولادا.jpeg",
  },
];

const grid = document.getElementById("menu-grid");
const modal = document.getElementById("modal");

function initMenu() {
  let html = "";
  products.forEach((p, i) => {
    html += `
                    <div class="card" data-type="${p.type}" onclick="openModal(${i})">
                        <div class="card-img-container">
                            <img loading="lazy" src="${p.img}" class="w-full h-full object-cover" alt="">
                        </div>
                        <div class="card-info">
                            <h3 class="card-title">${p.name}</h3>
                            <div class="flex justify-between items-center mt-1">
                                <span class="card-price">${p.price}</span>
                                <span class="text-[8px] text-gray-500 font-bold uppercase">${p.type === "hot" ? "HOT" : "COLD"}</span>
                            </div>
                        </div>
                    </div>
                `;
  });
  grid.innerHTML = html;
}

function filter(type, btn) {
  document
    .querySelectorAll(".filter-btn")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");

  const cards = grid.children;
  for (let card of cards) {
    if (type === "all" || card.dataset.type === type) {
      card.classList.remove("hidden-card");
    } else {
      card.classList.add("hidden-card");
    }
  }
}

function openModal(index) {
  const p = products[index];
  document.getElementById("m-img").src = p.img;
  document.getElementById("m-img").alt = ``;
  document.getElementById("m-title").innerText = p.name;
  document.getElementById("m-price").innerText = p.price;
  document.getElementById("m-ing").innerText = p.ing;
  document.getElementById("m-ben").innerText = p.ben;
  modal.classList.add("open");
}

function closeModal() {
  modal.classList.remove("open");
}

window.addEventListener("load", () => {
  const progress = document.getElementById("progress");
  const intro = document.getElementById("intro-screen");

  setTimeout(() => {
    progress.style.width = "100%";
  }, 100);
  setTimeout(() => {
    intro.style.opacity = "0";
    setTimeout(() => {
      intro.style.display = "none";
      initMenu();
    }, 600);
  }, 1800);
});
