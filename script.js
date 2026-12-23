const LINE_URL = "https://lin.ee/yKkZUOh";
const data = [
  [
    "Supakorn Wongsorn",
    "ระบบเกมดีมาก เล่นได้ลื่นไหล ไม่มีสะดุด ใช้งานง่ายประทับใจครับ",
  ],
  [
    "Natthasit Nampech",
    "แอดมินบริการดีมาก ตอบไว ให้คำแนะนำชัดเจนและเป็นกันเอง",
  ],
  [
    "Thanawan Rattanapoka",
    "เข้าใช้งานสะดวก พอมีคำถามก็ทักหาแอดมินได้ ตอบกลับเร็วมากค่ะ",
  ],
  [
    "Pornlar Wilailuk",
    "แอดมินให้ข้อมูลดี แนะนำเกมที่กำลังแตกได้แม่นสุดๆเลยค่ะ",
  ],
  ["Kanjana Tongwilai", "ชอบความลื่นไหลของระบบ เปิดบนมือถือสะดวกมากค่ะ"],
  [
    "Phattharaphon Kolaka",
    "เล่นง่ายระบบโอนเงินไวมาก ได้กำไรมาก็เพราะที่นี่เลย",
  ],
  ["Thanarat Bunpat", "ครั้งแรกก็แจกเลยโบนัสจุกๆ ไม่ต้องลุ้นให้เหนื่อยใจ"],
  [
    "อำนาจ เพชรรัตน์",
    "ได้ฟรีสปินง่ายมาก กดครั้งแรกก็เข้าเลย ได้กำไรไปเลี้ยงเมียแล้วครับ",
  ],
  [
    "Pantiwa Ninsawat",
    "ตอนแรกก็กลัว แต่พอได้รับยอดเข้าบัญชีเท่านั้นแหละ ใจฟูสุดๆค่ะ",
  ],
  [
    "Praery Kodchaphan",
    "ใช้เวลาแค่ไม่กี่นาที ได้รับยอดมากกว่าทำงานทั้งเดือนอีกค่ะ",
  ],
];
const list = document.querySelector("#reviews");
// Fisher–Yates: each of the ten reviews appears exactly once.
function randomReviewOrder(previous) {
  const indices = Array.from({ length: data.length }, (_, i) => i);
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  // If storage is available, avoid repeating the entire previous order.
  if (indices.join(",") === previous) {
    indices.push(indices.shift());
  }
  return indices;
}
let previousOrder = "";
try {
  previousOrder = sessionStorage.getItem("playzone-demo-order") || "";
} catch {}
const order = randomReviewOrder(previousOrder);
try {
  sessionStorage.setItem("playzone-demo-order", order.join(","));
} catch {}
order.forEach((i, position) => {
  const [name, message] = data[i];
  const article = document.createElement("article");
  article.className = "review";
  const top = document.createElement("div");
  top.className = "review-top";
  const avatar = document.createElement("img");
  avatar.className = "avatar";
  avatar.src = "assets/profiles/" + String(i + 1).padStart(2, "0") + ".jpg";
  avatar.alt = "รูปโปรไฟล์สมมติ";
  const who = document.createElement("div");
  who.className = "who";
  const nm = document.createElement("span");
  nm.className = "name";
  nm.textContent = name;
  const date = document.createElement("time");
  date.className = "date";
  who.append(nm, date);
  const stars = document.createElement("span");
  stars.className = "stars";
  stars.textContent = "★★★★★";
  stars.setAttribute("aria-label", "คะแนนตัวอย่าง 5 จาก 5 ดาว");
  const quote = document.createElement("blockquote");
  quote.textContent = message;
  const rank = document.createElement("span");
  rank.className = "review-rank";
  //   rank.textContent = "ลำดับ " + (position + 1);
  top.append(avatar, who, stars);
  article.append(top, quote, rank);
  list.append(article);
});
const formatter = new Intl.DateTimeFormat("th-TH", {
  timeZone: "Asia/Bangkok",
  day: "numeric",
  month: "long",
  year: "numeric",
});
function updateDates() {
  const now = new Date();
  document.querySelectorAll("time.date").forEach((el) => {
    el.textContent = formatter.format(now);
    el.setAttribute("aria-label", "วันที่ตัวอย่าง " + formatter.format(now));
    el.dateTime = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Bangkok",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(now);
  });
}
updateDates();
setInterval(updateDates, 60000);
const coins = document.querySelector("#coins");
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const count = innerWidth < 480 ? 16 : 28;
  for (let i = 0; i < count; i++) {
    const coin = document.createElement("span");
    coin.className = "coin";
    const disc = document.createElement("span");
    disc.className = "coin-disc";
    coin.append(disc);
    const side = i % 2;
    const x = side ? 69 + Math.random() * 31 : Math.random() * 31;
    coin.style.setProperty("--x", x + "%");
    coin.style.setProperty("--size", 18 + Math.random() * 28 + "px");
    coin.style.setProperty("--duration", 6 + Math.random() * 9 + "s");
    coin.style.setProperty("--delay", -Math.random() * 16 + "s");
    coin.style.setProperty("--spin", 1.5 + Math.random() * 2.5 + "s");
    coin.style.setProperty("--drift", -58 + Math.random() * 116 + "px");
    coins.append(coin);
  }
}
const modal = document.querySelector("#line-dialog");
document.querySelectorAll("[data-line]").forEach((btn) =>
  btn.addEventListener("click", () => {
    if (LINE_URL) {
      window.open(LINE_URL, "_blank", "noopener,noreferrer");
    } else if (typeof modal.showModal === "function") {
      modal.showModal();
    } else {
      alert("ยังไม่ได้ตั้งค่าลิงก์ LINE OA จริง");
    }
  }),
);
