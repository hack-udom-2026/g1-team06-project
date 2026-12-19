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
  const localCafes = await getJson(LOCAL + "/api/cafes");
  const localReviews = await getJson(LOCAL + "/api/reviews");
  const onlineCafes = await getJson(ONLINE + "/api/cafes");
  const onlineReviews = await getJson(ONLINE + "/api/reviews").catch(() => []);

  const onlineByName = new Map(onlineCafes.map((cafe) => [cafe.name, cafe]));
  const idMap = new Map();
  let added = 0;
  let updated = 0;
  let failed = 0;

  for (const cafe of localCafes) {
    const payload = {
      name: cafe.name,
      zone: cafe.zone,
      detail: cafe.detail,
      tags: cafe.tags,
      hours: cafe.hours,
      phone: cafe.phone,
      map: cafe.map,
      ig: cafe.ig,
      image: cafe.image
    };

    const target = onlineByName.get(cafe.name);
    if (!target) {
      const response = await fetch(ONLINE + "/api/cafes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!response.ok) {
        failed++;
        console.log("เพิ่มไม่สำเร็จ:", cafe.name);
        continue;
      }
      const created = await response.json();
      idMap.set(cafe.id, created.id);
      added++;
      console.log("เพิ่มร้านใหม่:", cafe.name);
      continue;
    }

    idMap.set(cafe.id, target.id);
    const same =
      target.zone === cafe.zone &&
      target.detail === cafe.detail &&
      JSON.stringify(target.tags) === JSON.stringify(cafe.tags) &&
      target.hours === cafe.hours &&
      target.phone === cafe.phone &&
      target.map === cafe.map &&
      target.ig === cafe.ig &&
      target.image === cafe.image;

    if (!same) {
      const response = await fetch(ONLINE + "/api/cafes/" + encodeURIComponent(target.id), {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!response.ok) {
        failed++;
        console.log("อัปเดตไม่สำเร็จ:", cafe.name);
        continue;
      }
      updated++;
      console.log("อัปเดตร้าน:", cafe.name);
    }
  }

  const onlineReviewKeys = new Set(
    onlineReviews.map((review) => review.cafe_id + "|" + review.name + "|" + review.rating + "|" + review.comment)
  );
  let reviewAdded = 0;

  for (const review of localReviews) {
    const onlineId = idMap.get(review.cafe_id);
    if (!onlineId) {
      continue;
    }
    const key = onlineId + "|" + review.name + "|" + review.rating + "|" + review.comment;
    if (onlineReviewKeys.has(key)) {
      continue;
    }
    const response = await fetch(ONLINE + "/api/cafes/" + encodeURIComponent(onlineId) + "/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: review.name, rating: review.rating, comment: review.comment })
    });
    if (response.ok) {
      reviewAdded++;
      console.log("เพิ่มรีวิวของร้าน:", localCafes.find((cafe) => cafe.id === review.cafe_id)?.name || review.cafe_id);
    }
  }

  console.log("------ สรุป ------");
  console.log("เพิ่มร้านใหม่:", added, "ร้าน");
  console.log("อัปเดตข้อมูลร้าน (รวมรูปปก):", updated, "ร้าน");
  console.log("เพิ่มรีวิว:", reviewAdded, "รายการ");
  if (failed > 0) {
    console.log("ไม่สำเร็จ:", failed, "รายการ");
  }
  console.log("เสร็จแล้ว! เปิด", ONLINE, "แล้วรีเฟรชดูได้เลย");
}

main().catch((error) => {
  console.log("เกิดข้อผิดพลาด:", error.message);
  console.log("อย่าลืมรัน npm run dev ไว้ก่อน แล้วค่อยรันสคริปต์นี้");
});
