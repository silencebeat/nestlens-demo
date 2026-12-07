const baseUrl = process.env.DEMO_API_URL || 'http://127.0.0.1:8080';

const requests = [
  ['/users', 8],
  ['/users/usr_1001', 5],
  ['/products', 8],
  ['/products/prd_2002', 5],
  ['/orders', 7],
  ['/orders/ord_3001', 5],
  ['/payments', 5],
  ['/demo/overview', 4],
  ['/demo/slow', 2],
  ['/demo/error', 1],
];

async function run() {
  console.log(`Generating demo traffic against ${baseUrl}`);
  let total = 0;
  for (const [path, count] of requests) {
    for (let i = 0; i < count; i++) {
      try {
        const response = await fetch(`${baseUrl}${path}`);
        total++;
        console.log(`${response.status} ${path}`);
      } catch (error) {
        console.error(`Request failed: ${path}`, error.message);
      }
      await new Promise((resolve) => setTimeout(resolve, 120));
    }
  }
  console.log(`Finished. Sent ${total} requests.`);
}

run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
