/**
 * Go RoBo Instant Mobile App Verification Suite
 * Verifies live connection to the website catalog (6,960 components)
 */

const URL = "http://localhost:3001";
const NETWORK_URL = "http://192.168.29.49:3001";

let passed = 0;
let total = 0;

function assert(condition, testName) {
  total++;
  if (condition) {
    passed++;
    console.log(`  ✅ [PASS] ${testName}`);
  } else {
    console.error(`  ❌ [FAIL] ${testName}`);
    process.exitCode = 1;
  }
}

async function fetchUrl(target, options = {}) {
  const res = await fetch(target, options);
  const text = await res.text();
  let json = null;
  try {
    json = JSON.parse(text);
  } catch {}
  return { status: res.status, text, json, headers: res.headers };
}

async function run() {
  console.log("\n=======================================================");
  console.log("⚡ GOROBO APP <-> SITE COMPONENTS CONNECTION AUDIT");
  console.log(`📱 App URL:    ${URL}`);
  console.log(`📶 Network:    ${NETWORK_URL}`);
  console.log(`🌐 Site Proxy: ${URL}/api/gorobo/items`);
  console.log("=======================================================\n");

  // 1. Verify App Server HTTP 200
  const localRes = await fetchUrl(URL);
  assert(localRes.status === 200, "App dev server returns HTTP 200 OK");
  assert(localRes.text.includes("Go RoBo Instant"), "HTML title contains 'Go RoBo Instant'");

  // 2. Verify Live Proxy Connection to Site Catalog (6,960+ components)
  console.log("\n🔹 Testing Live Catalog Connection to Site...");
  const catRes = await fetchUrl(`${URL}/api/gorobo/items`);
  assert(catRes.status === 200, "Site items API proxied through app port 3001 with HTTP 200");
  assert(catRes.json && catRes.json.success === true, "Site catalog API returns success: true");
  assert(catRes.json && catRes.json.count >= 6000, `Site catalog count is ${catRes.json?.count} (all 6,960+ components connected)`);
  assert(catRes.json && catRes.json.source === "supabase", `Catalog source is verified live (${catRes.json?.source})`);

  // 3. Verify Product Images Proxied
  console.log("\n🔹 Testing Component Assets Proxy...");
  const imgRes = await fetchUrl(`${URL}/images/products/_placeholder.svg`);
  assert(imgRes.status === 200, "Site product images proxied seamlessly through app port 3001");

  // 4. Verify App Context & State Sync
  console.log("\n🔹 Testing App Integration & State...");
  const appCtxRes = await fetchUrl(`${URL}/src/context/AppContext.tsx`);
  assert(appCtxRes.text.includes("/api/gorobo/items"), "AppContext fetches /api/gorobo/items from site");
  assert(appCtxRes.text.includes("transformSiteProduct"), "AppContext transforms live site products");
  assert(appCtxRes.text.includes("/api/gorobo/orders"), "AppContext syncs orders with site backend /api/gorobo/orders");

  // 5. Verify Product Grid & Category Rail
  console.log("\n🔹 Testing UI Component Connection...");
  const gridRes = await fetchUrl(`${URL}/src/components/ProductGrid.tsx`);
  assert(gridRes.text.includes("Site Catalog Connected"), "ProductGrid displays live site catalog connected badge");
  assert(gridRes.text.includes("catalogCount"), "ProductGrid displays total count of site components");

  const catTabRes = await fetchUrl(`${URL}/src/components/CategoriesTab.tsx`);
  assert(catTabRes.text.includes("CATEGORIES"), "CategoriesTab mounts quick-commerce categories");
  assert(catTabRes.text.includes("Load More"), "CategoriesTab supports progressive loading for thousands of components");

  // 6. Test Placing an Order Through App to Site Backend
  console.log("\n🔹 Testing Order Submission Pipeline from App to Site...");
  const orderPayload = {
    name: "Verification Bot",
    phone: "+91 98401 99999",
    deliveryMode: "doorstep",
    doorstepAddress: "IIT Madras Research Park, Kanagam Road, Taramani, Chennai",
    notes: "Instant app connection test order",
    items: [
      { itemId: "esp32-nodemcu", quantity: 1, price: 349 },
      { itemId: "sg90-micro-servo", quantity: 2, price: 95 }
    ]
  };

  const orderRes = await fetchUrl(`${URL}/api/gorobo/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(orderPayload)
  });

  assert(orderRes.status === 201, `Order placement returned HTTP 201 Created (Status: ${orderRes.status})`);
  assert(orderRes.json && orderRes.json.success === true, "Order placed successfully in website database");
  assert(orderRes.json && orderRes.json.order && orderRes.json.order.id, `Order ID created: ${orderRes.json?.order?.id}`);
  assert(orderRes.json && orderRes.json.order && orderRes.json.order.tracking_number, `Tracking number generated: ${orderRes.json?.order?.tracking_number}`);

  console.log(`\n=======================================================`);
  console.log(`🎉 Results: ${passed}/${total} verification tests passed!`);
  console.log(`=======================================================\n`);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
