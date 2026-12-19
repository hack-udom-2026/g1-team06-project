const LOCAL = "http://localhost:8787";
const ONLINE = "https://hack-g1-team06-project.hack-udom-2026.workers.dev";

async function getJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("โหลดไม่สำเร็จ: " + url);
  }
  return response.json();
}

async function main() {
  const onlineCafes = await getJson(ONLINE + "/api/cafes");
  const onlineReviews = await getJson(ONLINE + "/api/reviews");
  const localCafes = await getJson(LOCAL + "/api/cafes");
  const localReviews = await getJson(LOCAL + "/api/reviews");

  const onlineNameOf = new Map(onlineCafes.map((cafe) => [cafe.id, cafe.name]));
  const localIdOf = new Map(localCafes.map((cafe) => [cafe.name, cafe.id]));
  const localKeys = new Set(
    localReviews.map((review) => review.cafe_id + "|" + review.name + "|" + review.rating + "|" + review.comment)
  );

  let added = 0;
  let skipped = 0;

  for (const review of onlineReviews) {
    const cafeName = onlineNameOf.get(review.cafe_id);
    const localId = cafeName ? localIdOf.get(cafeName) : undefined;
    if (!localId) {
      skipped++;
      console.log("ข้าม (ยังไม่มีร้านนี้ในเครื่องเรา):", cafeName || review.cafe_id);
      continue;
    }

    const key = localId + "|" + review.name + "|" + review.rating + "|" + review.comment;
    if (localKeys.has(key)) {
      skipped++;
      continue;
    }

    const response = await fetch(LOCAL + "/api/cafes/" + encodeURIComponent(localId) + "/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: review.name, rating: review.rating, comment: review.comment })
    });
    if (response.ok) {
      added++;
      console.log("ดึงรีวิวลงเครื่อง:", cafeName, "|", review.name, "|", review.rating, "ดาว |", review.comment);
    } else {
      console.log("ดึงไม่สำเร็จ:", cafeName);
    }
  }

  console.log("------ สรุป ------");
  console.log("ดึงรีวิวจากออนไลน์เพิ่มในเครื่อง:", added, "รายการ");
  console.log("มีอยู่แล้ว/ข้าม:", skipped, "รายการ");
}

main().catch((error) => {
  console.log("เกิดข้อผิดพลาด:", error.message);
  console.log("อย่าลืมรัน npm run dev ไว้ก่อน แล้วค่อยรันสคริปต์นี้");
});
