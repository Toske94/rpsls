export async function getRandomNumber(ms = 3000): Promise<number> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  try {
    const res = await fetch("https://codechallenge.boohma.com/random", {
      signal: controller.signal,
    });

    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const data = await res.json();
    const n = Number(data?.random_number);

    if (Number.isInteger(n) && n >= 1 && n <= 100) return n;
    throw new Error("bad payload");
  } catch (_err) {
    return Math.floor(Math.random() * 100) + 1;
  } finally {
    clearTimeout(timer);
  }
}
