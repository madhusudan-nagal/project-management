export const MOCK_CONFIG = {
  minDelay: 500,
  maxDelay: 1000,
  errorRate: 0, // 0 while developing; set to 0.1 later to test error messages
};

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const randomDelay = () =>
  MOCK_CONFIG.minDelay +
  Math.random() * (MOCK_CONFIG.maxDelay - MOCK_CONFIG.minDelay);

// fake server request: wait, then succeed or (sometimes) fail
export async function mockRequest(result, { canFail = false } = {}) {
  await wait(randomDelay());

  if (canFail && Math.random() < MOCK_CONFIG.errorRate) {
    throw new Error("Network error. Please try again.");
  }

  return result;
}

// new id like "P3F2B8C1E"
export const createId = (prefix) =>
  prefix + crypto.randomUUID().slice(0, 8).toUpperCase();

// today's date as "YYYY-MM-DD"
export const today = () => new Date().toLocaleDateString("en-CA");
