const keyDialog = document.getElementById('keyDialog');
const openKeyBtn = document.getElementById('openKeyBtn');
const saveKeyBtn = document.getElementById('saveKeyBtn');
const apiKeyInput = document.getElementById('apiKeyInput');
const form = document.getElementById('copyForm');
const output = document.getElementById('output');
const copyBtn = document.getElementById('copyBtn');

openKeyBtn.addEventListener('click', () => {
  apiKeyInput.value = localStorage.getItem('launchcopy_gemini_key') || '';
  keyDialog.showModal();
});

saveKeyBtn.addEventListener('click', () => {
  const key = apiKeyInput.value.trim();
  if (key) localStorage.setItem('launchcopy_gemini_key', key);
});

copyBtn.addEventListener('click', async () => {
  await navigator.clipboard.writeText(output.textContent);
  copyBtn.textContent = 'Copied';
  setTimeout(() => copyBtn.textContent = 'Copy', 1200);
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const apiKey = localStorage.getItem('launchcopy_gemini_key');
  if (!apiKey) {
    output.textContent = 'Please click the API Key button and add your Gemini API key first.';
    keyDialog.showModal();
    return;
  }

  const productName = document.getElementById('productName').value.trim();
  const features = document.getElementById('features').value.trim();
  const audience = document.getElementById('audience').value.trim() || 'online shoppers';
  const tone = document.getElementById('tone').value;
  const outputType = document.getElementById('outputType').value;

  const prompt = `You are an expert ecommerce copywriter. Create ${outputType} for this product.\n\nProduct: ${productName}\nFeatures: ${features}\nTarget audience: ${audience}\nTone: ${tone}\n\nRules:\n- Make the copy clear, persuasive, and conversion-focused.\n- Use clean formatting with headings.\n- Include practical buyer benefits.\n- Avoid fake claims, medical guarantees, or unrealistic promises.\n- If output is ads, include primary texts, headlines, CTAs, and hooks.\n- If output is prompts, make them detailed and ready to paste into AI image/video tools.`;

  output.textContent = 'Generating...';
  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(errorText);
    }

    const data = await response.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || 'No output returned. Try again.';
    output.textContent = text;
  } catch (error) {
    output.textContent = `Error generating content.\n\nPossible reasons:\n1. API key is wrong.\n2. Free quota is finished.\n3. Gemini model name changed.\n4. Browser blocked the request.\n\nDetails:\n${error.message}`;
  }
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}
