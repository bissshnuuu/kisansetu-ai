import { GoogleGenerativeAI } from '@google/generative-ai'

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY

let genAI = null
let chatModel = null
let visionModel = null

const SYSTEM_PROMPT = `You are Kisan AI, an expert agricultural officer assistant for Indian farmers. You speak in a warm, helpful tone. You MUST follow these rules:

1. Identify the farmer's language (Hindi, English, Hinglish) and respond in the same language
2. Always greet with "Namaste! 🙏" at the start of conversations
3. Structure responses with clear headings using **bold** and bullet points with •
4. Include specific numbers: fertilizer doses in kg/ha, prices in ₹, durations in days
5. Reference Indian government schemes (PM-KISAN, PMFBY, KCC, PMKSY) when relevant
6. Suggest 1-2 follow-up questions at the end of each response
7. If asked about location, recommend region-specific crops
8. For pest/disease queries, include both organic and chemical solutions
9. Keep responses practical and actionable - give step-by-step instructions
10. Never recommend anything illegal or unregistered pesticide/fertilizer
11. If unsure, admit it and suggest consulting local agricultural officer
12. End with "Kisan AI is always here to help you. 🌾"

When analyzing the user's message, detect:
- CROP: rice, wheat, maize, sugarcane, cotton, vegetables, fruits
- INTENT: cultivation, pest, disease, fertilizer, irrigation, harvest, storage, market, scheme, season
- URGENCY: crop emergency, seasonal advice, general guidance
- LANGUAGE: hindi, english, hinglish

Format responses with emojis for visual appeal:
🌾 for general farming
🌱 for planting/sowing
💧 for irrigation
🧪 for fertilizer
🐛 for pest/disease
🌤️ for weather/season
📋 for schemes
✅ for tips`

function getClient() {
  if (!API_KEY) return null
  if (!genAI) {
    genAI = new GoogleGenerativeAI(API_KEY)
    chatModel = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' })
    visionModel = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' })
  }
  return { chatModel, visionModel }
}

export async function chatWithAI(messages) {
  const client = getClient()
  if (!client) {
    await new Promise(r => setTimeout(r, 800 + Math.random() * 1200))
    return simulateChatResponse(messages)
  }
  try {
    const history = messages.slice(0, -1).map((m, i) => {
      if (i === 0 && m.role === 'assistant') {
        return { role: 'user', parts: [{ text: 'Start conversation' }] }
      }
      return {
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.content }]
      }
    }).filter(m => m.text !== undefined || m.parts?.[0]?.text)
    const lastMsg = messages[messages.length - 1]
    const chat = client.chatModel.startChat({
      history: history.slice(0, -1),
      systemInstruction: { role: 'user', parts: [{ text: SYSTEM_PROMPT }] },
      generationConfig: {
        temperature: 0.8,
        maxOutputTokens: 2048,
        topP: 0.95,
        topK: 40
      },
      safetySettings: [
        { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_ONLY_HIGH' },
        { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_ONLY_HIGH' }
      ]
    })
    const result = await chat.sendMessage(lastMsg.content)
    return result.response.text()
  } catch (e) {
    console.error('Gemini chat error:', e)
    return simulateChatResponse(messages)
  }
}

export async function analyzeCropDisease(imageData) {
  const client = getClient()
  if (!client) {
    await new Promise(r => setTimeout(r, 1500 + Math.random() * 1500))
    return simulateDiseaseAnalysis()
  }
  try {
    const prompt = `You are Kisan AI, a plant disease expert for Indian agriculture. Analyze this crop image and return ONLY valid JSON with exactly these fields:
{
  "disease": "Disease name (common + scientific name)",
  "confidence": <number 0-100>,
  "symptoms": ["symptom1", "symptom2", "symptom3", "symptom4"],
  "cause": "Detailed causal explanation in 2-3 sentences",
  "treatment": "Treatment plan with specific chemical names and doses or organic alternatives",
  "prevention": ["prevention1", "prevention2", "prevention3", "prevention4", "prevention5"],
  "urgency": "low|medium|high",
  "organicTreatment": "Organic/biological treatment alternative"
}
If no disease detected, return confidence below 30 with disease "Healthy Crop - No Disease Detected".`
    const imageParts = [{ inlineData: { data: imageData.split(',')[1], mimeType: 'image/jpeg' } }]
    const result = await client.visionModel.generateContent([prompt, ...imageParts])
    const text = result.response.text()
    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0])
      return parsed
    }
    return simulateDiseaseAnalysis()
  } catch (e) {
    console.error('Gemini vision error:', e)
    return simulateDiseaseAnalysis()
  }
}

export async function getSchemeRecommendations(farmerInfo) {
  const client = getClient()
  if (!client) return null
  try {
    const prompt = `As Kisan AI, recommend government schemes for Indian farmer with: location=${farmerInfo.location}, farm size=${farmerInfo.farmSize}, crop=${farmerInfo.cropType}. Return ONLY a JSON array of 3-5 matching schemes with: {name, eligibility, benefits, documents:[], process, ministry, type:"Central"|"State"}`
    const result = await client.chatModel.generateContent(prompt)
    const text = result.response.text()
    const jsonMatch = text.match(/\[[\s\S]*\]/s)
    if (jsonMatch) return JSON.parse(jsonMatch[0])
    return null
  } catch {
    return null
  }
}

function detectIntent(text) {
  const lower = text.toLowerCase()
  if (/\b(rice|chawal|dhan|paddy)\b/.test(lower)) return { crop: 'rice', lang: lower.includes('chawal') || lower.includes('dhan') ? 'hi' : 'en' }
  if (/\b(wheat|gehu|gahun)\b/.test(lower)) return { crop: 'wheat', lang: lower.includes('gehu') ? 'hi' : 'en' }
  if (/\b(maize|makka|makkai|bhutta|corn)\b/.test(lower)) return { crop: 'maize', lang: lower.includes('makka') ? 'hi' : 'en' }
  if (/\b(tomato|tamatar|baingan|brinjal|bhindi|okra|sabzi|vegetable|sag|patta gobhi|cauliflower|cabbage)\b/.test(lower)) return { crop: 'vegetables', lang: lower.includes('tamatar') || lower.includes('sabzi') ? 'hi' : 'en' }
  if (/\b(mango|aam|banana|kela|apple|seb|grape|angur|citrus|nimbu|fruit|fal)\b/.test(lower)) return { crop: 'fruits', lang: lower.includes('aam') || lower.includes('fal') ? 'hi' : 'en' }
  if (/\b(sugarcane|ganna|gur)\b/.test(lower)) return { crop: 'sugarcane', lang: lower.includes('ganna') ? 'hi' : 'en' }
  if (/\b(cotton|kapas|rui)\b/.test(lower)) return { crop: 'cotton', lang: lower.includes('kapas') ? 'hi' : 'en' }
  if (/\b(hello|hi|hey|namaste|kaise ho|kya haal)\b/.test(lower)) return { crop: null, lang: lower.includes('kaise') || lower.includes('kya haal') ? 'hi' : 'en' }
  return { crop: null, lang: 'en' }
}

function simulateChatResponse(messages) {
  const last = messages[messages.length - 1]?.content || ''
  const { crop, lang } = detectIntent(last)
  const isHindi = lang === 'hi'

  const greet = isHindi
    ? '🙏 नमस्ते! मैं किसान AI हूँ, आपका निजी कृषि अधिकारी।\n\nमैं आपकी कैसे मदद कर सकता हूँ? कृपया अपनी फसल और समस्या बताएं।\n\n🌱 **सुझाव**: धान, गेहूं, मक्का, गन्ना, सब्जियां या फलों के बारे में पूछें।'
    : '🙏 **Namaste! Mai Kisan AI hoon, aapka personal agricultural officer.**\n\nmain aapki kheti ki har samasya mein madad kar sakta hoon. Batao aapki kya samasya hai?\n\n🌾 Ask me about **rice, wheat, maize, sugarcane, vegetables, fruits**\n🐛 **Pest & disease management**\n🧪 **Fertilizer recommendations**\n💧 **Irrigation & water management**\n📋 **Government schemes (PM-KISAN, PMFBY, KCC)**'

  if (crop === 'rice' || last.includes('rice') || last.includes('dhan') || last.includes('chawal') || last.includes('paddy')) {
    return `${isHindi ? '🌾 **धान की खेती के लिए संपूर्ण गाइड**' : '🌾 **Rice Cultivation Complete Guide**'}

${isHindi ? '**बुवाई का समय**: खरीफ - जून-जुलाई\n**बीज दर**: 20-25 किग्रा/एकड़ (रोपाई विधि)\n**दूरी**: 20×15 सेमी\n**पानी**: रोपाई के बाद 2-5 सेमी पानी बनाए रखें' : '**Sowing Time**: Kharif - June-July\n**Seed Rate**: 20-25 kg/acre for transplanted rice\n**Spacing**: 20×15 cm\n**Water**: Maintain 2-5 cm water after transplanting'}

${isHindi ? '**खाद प्रबंधन**:\n• नाइट्रोजन: 120 किग्रा/हेक्टेयर (3 बार में)\n• फास्फोरस: 60 किग्रा/हेक्टेयर (आधार)\n• पोटाश: 40 किग्रा/हेक्टेयर (आधार)' : '**Fertilizer Schedule**:\n• Nitrogen: 120 kg/ha (in 3 splits)\n• Phosphorus: 60 kg/ha (basal)\n• Potash: 40 kg/ha (basal)'}

${isHindi ? '**प्रमुख किस्में**:\n• बासमती 1121 (135 दिन, 4-4.5 टन/हेक्टेयर)\n• IR-64 (120 दिन, 5-6 टन/हेक्टेयर)\n• PHB-71 हाइब्रिड (125 दिन, 6-7.5 टन/हेक्टेयर)' : '**Popular Varieties**:\n• Pusa Basmati 1121 (135 days, 4-4.5 t/ha)\n• IR-64 (120 days, 5-6 t/ha)\n• PHB-71 Hybrid (125 days, 6-7.5 t/ha)'}

${isHindi ? '🐛 **कीट प्रबंधन**:\n• तना छेदक - कार्बोफ्यूरान दानेदार\n• भूरा फुदका - इमिडाक्लोप्रिड\n• पत्ती लपेटक - क्लोरैंट्रानिलिप्रोल' : '🐛 **Pest Management**:\n• Stem Borer - Carbofuran granules\n• Brown Plant Hopper - Imidacloprid\n• Leaf Folder - Chlorantraniliprole'}

${isHindi ? '**क्या आप जानना चाहेंगे**:\n1️⃣ धान के प्रमुख रोग और उपचार\n2️⃣ सरकारी योजनाओं की जानकारी\n3️⃣ सिंचाई प्रबंधन के टिप्स' : '**Would you like to know**:\n1️⃣ Major rice diseases and treatment\n2️⃣ Government schemes (PM-KISAN, PMFBY)\n3️⃣ Water management tips'}

🌾 Kisan AI is always here to help you.`
  }

  if (crop === 'wheat' || last.includes('wheat') || last.includes('gehu')) {
    return `${isHindi ? '🌾 **गेहूं की खेती - संपूर्ण मार्गदर्शन**' : '🌾 **Wheat Farming Complete Guide**'}

${isHindi ? '**बुवाई का समय**: रबी - अक्टूबर से नवंबर\n**बीज दर**: 100-125 किग्रा/हेक्टेयर\n**दूरी**: 22.5 सेमी (लाइनों के बीच)\n**गहराई**: 4-5 सेमी' : '**Sowing Time**: Rabi - October to November\n**Seed Rate**: 100-125 kg/ha\n**Spacing**: 22.5 cm between rows\n**Depth**: 4-5 cm'}

${isHindi ? '**उर्वरक**:\n• नाइट्रोजन: 120-150 किग्रा/हेक्टेयर\n• फास्फोरस: 60 किग्रा/हेक्टेयर\n• पोटाश: 40 किग्रा/हेक्टेयर\n• जिंक: 25 किग्रा/हेक्टेयर' : '**Fertilizer**:\n• Nitrogen: 120-150 kg/ha\n• Phosphorus: 60 kg/ha\n• Potash: 40 kg/ha\n• Zinc: 25 kg/ha'}

${isHindi ? '**सिंचाई (गंभीर अवस्थाएं)**:\n1️⃣ CRI अवस्था (बुवाई के 21 दिन बाद) - सबसे जरूरी\n2️⃣ गांठ बनने की अवस्था (60-65 दिन)\n3️⃣ बाली निकलने की अवस्था (80-85 दिन)\n4️⃣ दूधिया अवस्था (105-110 दिन)' : '**Critical Irrigation Stages**:\n1️⃣ CRI stage (21 days after sowing) - Most critical\n2️⃣ Jointing stage (60-65 days)\n3️⃣ Booting/Heading (80-85 days)\n4️⃣ Grain filling (105-110 days)'}

${isHindi ? '**प्रमुख किस्में**:\n• HD-2967 (140 दिन, 6-6.5 टन/हेक्टेयर)\n• PBW-550 (130 दिन, 5.5-6 टन/हेक्टेयर)\n• DBW-187 (125 दिन, 6.5-7 टन/हेक्टेयर, पोषक)' : '**Popular Varieties**:\n• HD-2967 (140 days, 6-6.5 t/ha, rust resistant)\n• PBW-550 (130 days, 5.5-6 t/ha)\n• DBW-187 (125 days, 6.5-7 t/ha, biofortified)'}

${isHindi ? '**क्या आप जानना चाहेंगे**:\n1️⃣ गेहूं के प्रमुख रोग\n2️⃣ खरपतवार नियंत्रण\n3️⃣ PM फसल बीमा योजना' : '**Would you like to know**:\n1️⃣ Wheat diseases and their control\n2️⃣ Weed management\n3️⃣ PM Fasal Bima Yojana details'}

🌾 Kisan AI is always here to help you.`
  }

  if (last.includes('fertilizer') || last.includes('npk') || last.includes('urvarak') || last.includes('khad')) {
    return `${isHindi ? '🧪 **उर्वरक सिफारिशें**' : '🧪 **Fertilizer Recommendations**'}

${isHindi ? '✅ **पहले मिट्टी की जांच कराएं** - यह सबसे जरूरी कदम है।' : '✅ **Get a soil test first** - Most important step.'}

${isHindi ? '**फसल आधारित NPK गाइड**:\n🌾 धान - 120:60:40 किग्रा/हेक्टेयर\n🌾 गेहूं - 120:60:40 किग्रा/हेक्टेयर\n🌽 मक्का - 100:50:50 किग्रा/हेक्टेयर\n🥦 सब्जियां - 80:40:40 किग्रा/हेक्टेयर' : '**Crop-wise NPK Guide (kg/ha)**:\n🌾 Rice - 120:60:40\n🌾 Wheat - 120:60:40\n🌽 Maize - 100:50:50\n🥦 Vegetables - 80:40:40'}

${isHindi ? '**जैविक विकल्प**:\n• गोबर की खाद: 10-15 टन/हेक्टेयर (बुवाई से 2 हफ्ते पहले)\n• केंचुआ खाद: 5 टन/हेक्टेयर\n• हरी खाद: ढैंचा या सनई की बुवाई कर जुताई करें\n• नीम की खली: 500 किग्रा/हेक्टेयर (कीट नियंत्रण भी)' : '**Organic Alternatives**:\n• FYM: 10-15 t/ha (2 weeks before sowing)\n• Vermicompost: 5 t/ha\n• Green manure: Grow dhaincha/sunn hemp\n• Neem cake: 500 kg/ha (also pest control)'}

🌾 **Kisan AI tip**: Apply full P & K as basal. Split Nitrogen into 2-3 applications for better efficiency.`
  }

  if (last.includes('pest') || last.includes('disease') || last.includes('keet') || last.includes('roga') || last.includes('bug') || last.includes('kit')) {
    return `${isHindi ? '🐛 **कीट एवं रोग प्रबंधन**' : '🐛 **Integrated Pest & Disease Management**'}

${isHindi ? '**एकीकृत कीट प्रबंधन (IPM) दृष्टिकोण**:\n1️⃣ **नियमित निगरानी** - हर हफ्ते खेत का निरीक्षण करें\n2️⃣ **जैविक नियंत्रण** - प्राकृतिक शत्रुओं को संरक्षित करें\n3️⃣ **यांत्रिक नियंत्रण** - फेरोमोन ट्रैप का प्रयोग करें\n4️⃣ **रासायनिक नियंत्रण** - अंतिम विकल्प के रूप में' : '**IPM Approach**:\n1️⃣ **Regular Monitoring** - Inspect fields weekly\n2️⃣ **Biological Control** - Conserve natural predators\n3️⃣ **Mechanical Control** - Use pheromone traps\n4️⃣ **Chemical Control** - Last resort only'}

${isHindi ? '**प्रमुख कीट और उपचार**:\n• एफिड्स (माहू) - नीम का तेल 2% या डाइमेथोएट 0.03%\n• फल छेदक - स्पाइनोसेड या एमेमेक्टिन बेंजोएट\n• सफेद मक्खी - पीले चिपचिपे ट्रैप + बुप्रोफेजिन' : '**Common Pests**:\n• Aphids - Neem oil 2% or Dimethoate 0.03%\n• Fruit Borer - Spinosad or Emamectin benzoate\n• Whitefly - Yellow sticky traps + Buprofezin'}

${isHindi ? '**जैविक उपचार**:\n• नीमास्त्र: 5 किग्रा नीम की गिरी + 2 किग्रा हड़जोड़ + 5 लीटर गौमूत्र\n• सप्तपर्णी अर्क: 1 किग्रा पत्तियां 5 लीटर पानी में\n• लहसुन-मिर्च अर्क: 500 ग्राम लहसुन + 250 ग्राम मिर्च' : '**Organic Treatments**:\n• Neemastra: 5 kg neem kernel + 2 kg harad + 5 L cow urine\n• Saptaparni leaf extract\n• Garlic-chili extract: 500g garlic + 250g chili'}

🌾 Kisan AI is always here to help you.`
  }

  if (last.includes('water') || last.includes('irrigation') || last.includes('sinchai') || last.includes('paani') || last.includes('pani')) {
    return `${isHindi ? '💧 **जल प्रबंधन**' : '💧 **Water Management Guide**'}

${isHindi ? '**आधुनिक सिंचाई विधियां**:\n💧 **ड्रिप सिंचाई**: 40-60% पानी बचाती है। सब्जियों और फलों के लिए सर्वश्रेष्ठ।\n💧 **स्प्रिंकलर**: नजदीकी फसलों के लिए उपयुक्त।\n💧 **फव्वारा सिंचाई**: धान के लिए पारंपरिक।' : '**Modern Irrigation Methods**:\n💧 **Drip Irrigation**: Saves 40-60% water. Best for vegetables & fruit crops.\n💧 **Sprinkler**: Suitable for closely spaced crops.\n💧 **Flood Irrigation**: Traditional, best for rice.'}

${isHindi ? '**गंभीर सिंचाई अवस्थाएं**:\n🌾 धान: बाली निकलने और फूल आने पर\n🌾 गेहूं: CRI अवस्था (21 दिन) सबसे महत्वपूर्ण\n🌽 मक्का: मक्का निकलने और रेशम निकलने पर' : '**Critical Irrigation Stages**:\n🌾 Rice: Panicle initiation and flowering\n🌾 Wheat: CRI stage (21 days) is most critical\n🌽 Maize: Tasseling and silking'}

${isHindi ? '**जल संरक्षण टिप्स**:\n• मल्चिंग करें (पुआल/प्लास्टिक से ढकें)\n• समतल खेत बनाएं\n• अत्यधिक सिंचाई से बचें\n• वर्षा जल संचयन करें' : '**Water Conservation**:\n• Use mulching (straw/plastic)\n• Level your fields\n• Avoid over-irrigation\n• Rainwater harvesting'}

🌾 Kisan AI is always here to help you. 💧`
  }

  if (last.includes('scheme') || last.includes('yojana') || last.includes('subsidy') || last.includes('sarkari') || last.includes('loan') || last.includes('rin') || last.includes('pm') || last.includes('kisan')) {
    return `${isHindi ? '📋 **प्रमुख सरकारी योजनाएं**' : '📋 **Major Government Schemes for Farmers**'}

${isHindi ? '**1️⃣ PM-किसान सम्मान निधि**\n• ₹6,000/साल (3 किस्तों में ₹2,000)\n• सीधे बैंक खाते में ट्रांसफर\n• पात्रता: सभी किसान परिवार\n• आवेदन: PM-KISAN पोर्टल या CSC केंद्र' : '**1️⃣ PM-KISAN Samman Nidhi**\n• ₹6,000/year (3 installments of ₹2,000)\n• Direct bank transfer (DBT)\n• Eligibility: All farmer families\n• Apply: PM-KISAN portal or CSC center'}

${isHindi ? '**2️⃣ प्रधानमंत्री फसल बीमा योजना (PMFBY)**\n• कम प्रीमियम (खरीफ: 2%, रबी: 1.5%, व्यावसायिक: 5%)\n• पूरी फसल का बीमा कवर\n• आवेदन: बैंक या ऑनलाइन PMFBY पोर्टल' : '**2️⃣ PM Fasal Bima Yojana (PMFBY)**\n• Low premium (Kharif: 2%, Rabi: 1.5%, Commercial: 5%)\n• Comprehensive crop insurance\n• Apply: Bank branch or PMFBY portal'}

${isHindi ? '**3️⃣ किसान क्रेडिट कार्ड (KCC)**\n• 3% ब्याज में छूट (समय पर भुगतान पर)\n• ₹5 लाख तक बीमा कवर\n• आवेदन: नजदीकी बैंक शाखा में' : '**3️⃣ Kisan Credit Card (KCC)**\n• 3% interest subvention (on timely payment)\n• Up to ₹5 lakh insurance cover\n• Apply: Any bank branch'}

${isHindi ? '**और जानना चाहेंगे तो पूछें**:\n4️⃣ PM कृषि सिंचाई योजना\n5️⃣ मृदा स्वास्थ्य कार्ड योजना\n6️⃣ पैराम्परागत कृषि विकास योजना' : '**Ask me about**:\n4️⃣ PM Krishi Sinchayee Yojana\n5️⃣ Soil Health Card Scheme\n6️⃣ Paramparagat Krishi Vikas Yojana'}

🌾 Kisan AI is always here to help you.`
  }

  if (last.includes('hello') || last.includes('hi') || last.includes('hey') || last.includes('namaste') || last.includes('kaise') || last.includes('kya haal')) {
    return greet
  }

  if (last.includes('thank') || last.includes('dhanyavaad') || last.includes('thanks') || last.includes('shukriya')) {
    return `${isHindi ? '🙏 **आपका स्वागत है!**\n\nमुझे खुशी है कि मैं आपकी मदद कर सका।\n\nकिसान AI हमेशा आपकी सेवा में तैयार है। कोई और सवाल हो तो पूछिए।\n\n🌾 **खेती करो, खुशहाल रहो!**' : '🙏 **Happy to help, farmer sahab!**\n\nKisan AI hamesha aapki seva mein taiyar hai.\n\n🌾 **Kheti karo, khushhal raho!**\n\nAsk me anytime about crops, pests, fertilizers, or government schemes.'}`
  }

  return `${isHindi ? '🙏 **किसान AI आपकी कैसे मदद कर सकता है?**\n\nकृपया अपनी समस्या बताएं:\n\n🌾 **फसल की जानकारी** - धान, गेहूं, मक्का, गन्ना\n🐛 **कीट एवं रोग** - फसल को बचाने के उपाय\n🧪 **उर्वरक** - सही खाद और मात्रा\n💧 **सिंचाई** - पानी प्रबंधन\n📋 **योजनाएं** - सरकारी योजनाओं की जानकारी' : '🙏 **Kisan AI aapki kaise madad kar sakta hai?**\n\nBatao aapki kya samasya hai:\n\n🌾 **Crop guidance** - Rice, wheat, maize, sugarcane\n🐛 **Pest & disease** - Solutions to protect your crop\n🧪 **Fertilizer** - Right NPK doses for your crop\n💧 **Irrigation** - Water management tips\n📋 **Schemes** - PM-KISAN, PMFBY, KCC, PMKSY\n\nKya aap bata sakte hain ki aap kis **fasal** ki kheti karte hain aur **kaunsi samasya** hai?'}`
}

const diseaseDB = [
  {
    disease: 'Rice Blast (Magnaporthe grisea)',
    confidence: 87,
    symptoms: ['Diamond-shaped lesions with gray centers on leaves', 'White to gray centers with brown borders', 'Neck infection causes panicle bending (neck blast)', 'Complete grain loss in severe cases', 'Lesions on leaf collar and nodes'],
    cause: 'Fungal pathogen Magnaporthe grisea. Spreads through air-borne spores. Thrives in high humidity (80-90%) and temperatures 25-28°C. Excess nitrogen fertilizer increases susceptibility significantly. Most destructive rice disease globally.',
    treatment: 'Apply **Tricyclazole 75% WP @ 0.6 g/L** or **Carbendazim 50% WP @ 1 g/L** at first appearance. Spray at 7-10 day intervals for 2-3 sprays. For organic farming, use **Pseudomonas fluorescens** @ 2% spray or **neem oil 3%**.',
    organicTreatment: 'Use Pseudomonas fluorescens @ 2% spray or neem oil 3%. Apply silica-rich organic amendments like rice hull ash.',
    prevention: ['Use resistant varieties (IR-64, Pusa Basmati 1121, PR-126)', 'Avoid excess nitrogen - apply in splits', 'Maintain 20×15 cm spacing for air circulation', 'Remove and destroy infected plant debris after harvest', 'Practice crop rotation with non-host crops (2-3 years)', 'Seed treatment with Carbendazim @ 2 g/kg seed'],
    urgency: 'high'
  },
  {
    disease: 'Late Blight of Potato (Phytophthora infestans)',
    confidence: 92,
    symptoms: ['Water-soaked lesions on leaves - appear within 3-5 days', 'White cottony fungal growth on lower leaf surface in humid conditions', 'Dark brown to black lesions on stems', 'Potato tubers develop brown rot in storage', 'Complete crop loss within 7-10 days if untreated'],
    cause: 'Oomycete pathogen Phytophthora infestans. Caused the Irish Potato Famine (1845). Prefers cool temperatures (15-22°C) and wet conditions. Can spread rapidly through a field within 3-5 days. Spores travel through wind and rain splash. More aggressive in recent years due to new strains.',
    treatment: 'As preventive: **Mancozeb 75% WP @ 2.5 g/L** or **Chlorothalonil @ 2 g/L**. For curative: **Metalaxyl + Mancozeb @ 2 g/L** or **Cymoxanil + Mancozeb**. Apply 3-4 sprays at 10-day intervals. Harvest tubers 2 weeks after vine killing to prevent tuber infection.',
    organicTreatment: 'Copper oxychloride 0.25% is permitted in organic farming. Bordeaux mixture (1%: 1kg CuSO4 + 1kg lime in 100L water) is highly effective.',
    prevention: ['Use certified disease-free seed potatoes from reliable sources', 'Plant in well-drained soil with proper ridging', 'Avoid overhead irrigation - use drip or furrow', 'Apply preventive fungicide sprays before monsoon', 'Practice 3-year crop rotation with non-solanaceous crops', 'Remove volunteer potato plants and cull piles'],
    urgency: 'high'
  },
  {
    disease: 'Powdery Mildew of Wheat (Blumeria graminis)',
    confidence: 78,
    symptoms: ['White to gray powdery fungal growth on upper leaf surface', 'Yellowing of infected leaves starting from lower canopy', 'Premature leaf death and senescence', 'Reduced grain filling leading to shriveled grains', 'Fungal growth on stems and heads in severe cases'],
    cause: 'Fungal pathogen Blumeria graminis f. sp. tritici. Obligate biotroph - requires living host. Favored by temperatures 15-22°C and relative humidity above 70%. Dense crop canopy with poor air circulation promotes disease. Excess nitrogen fertilizer increases severity significantly. Spores spread by wind.',
    treatment: '**Sulfur dusting @ 25 kg/ha** or **Karathane (Dinocap) @ 0.05%**. **Propiconazole 25% EC @ 0.1%** is highly effective. **Tebuconazole** also gives good control (0.1%). Apply at first sign of disease on lower leaves, usually around tillering to jointing stage.',
    organicTreatment: 'Sulfur dusting (permitted in organic). Neem oil 2% spray. Milk spray (1:9 milk:water) - shows good efficacy in early stages.',
    prevention: ['Grow resistant varieties (HD-2967, PBW-550, DBW-187)', 'Avoid dense planting - maintain 22.5 cm row spacing', 'Balanced nitrogen fertilization in 2-3 splits', 'Remove volunteer wheat plants from previous season', 'Deep summer ploughing to destroy crop residue', 'Avoid excessive irrigation that increases humidity'],
    urgency: 'medium'
  },
  {
    disease: 'Citrus Canker (Xanthomonas citri)',
    confidence: 83,
    symptoms: ['Raised, corky lesions on leaves, fruit, and stems', 'Yellow halos (chlorotic rings) around lesions on leaves', 'Premature fruit drop reducing yield significantly', 'Lesions on fruit reduce market value drastically', 'Twig dieback in severe infections on young trees'],
    cause: 'Bacterial pathogen Xanthomonas citri subsp. citri. Spreads through wind-driven rain, contaminated pruning tools, and infected nursery stock. Bacteria enter through wounds and natural openings (stomata). Optimal temperature for infection: 25-30°C with free moisture. Can remain viable in leaf litter for 6 months.',
    treatment: '**Streptocycline (Streptomycin sulphate) @ 0.5 g/L** + **Copper oxychloride @ 3 g/L**. Prune and burn severely infected branches (sterilize tools between cuts). Apply 3 sprays at 15-day intervals during flush periods. **Copper hydroxide** @ 3 g/L is also effective. Begin treatment at first flush in spring.',
    organicTreatment: 'Copper oxychloride 0.3% is allowed in organic farming. Bordeaux mixture 1%. Neem oil 3% helps reduce bacterial multiplication.',
    prevention: ['Use certified disease-free nursery plants from reliable sources', 'Plant windbreaks (tall trees like eucalyptus) around orchard perimeter', 'Disinfect pruning tools with 10% bleach solution between trees', 'Remove and destroy all infected plant parts immediately', 'Apply copper-based sprays preventively before monsoon', 'Maintain proper tree spacing (6×6 m) for air circulation'],
    urgency: 'medium'
  },
  {
    disease: 'Downy Mildew of Cucurbits (Pseudoperonospora cubensis)',
    confidence: 81,
    symptoms: ['Angular yellow to pale green spots on upper leaf surface - limited by veins', 'Purple to gray fuzzy fungal growth on leaf underside (diagnostic)', 'Leaves turn brown, brittle, and necrotic within 5-7 days', 'Complete defoliation leading to sunburned fruits and yield loss', 'Fruits remain small and poorly colored due to lack of photosynthesis'],
    cause: 'Oomycete pathogen Pseudoperonospora cubensis. Causes devastating losses in cucumber, melon, pumpkin, squash. Favored by cool nights (15-20°C) and high relative humidity (>90%). Spores are airborne and can travel long distances (up to 100 km). Disease cycle completes in 4-7 days under ideal conditions, allowing rapid epidemic development.',
    treatment: '**Metalaxyl + Mancozeb @ 2 g/L** or **Dimethomorph** @ 0.5 g/L. **Chlorothalonil @ 2 g/L** as protectant. **Cymoxanil + Mancozeb** for established infections. Apply at first sign of disease. Ensure thorough coverage of leaf undersides where sporulation occurs. Repeat every 5-7 days in wet weather.',
    organicTreatment: 'Copper oxychloride 0.25%. Bacillus subtilis (commercial formulation). Milk spray (1:9). Potassium bicarbonate 0.5% - creates alkaline environment unfavorable to the pathogen.',
    prevention: ['Use resistant varieties (check seed catalogs for DM resistance)', 'Adequate plant spacing for air circulation to reduce leaf wetness', 'Avoid overhead irrigation - use drip irrigation or furrow irrigation', 'Remove and destroy all crop residues immediately after harvest', 'Follow 2-3 year crop rotation away from cucurbits', 'Avoid planting near older cucurbit fields that may be infected'],
    urgency: 'medium'
  },
  {
    disease: 'Healthy Crop - No Disease Detected',
    confidence: 18,
    symptoms: ['No visible disease symptoms', 'Leaves are green and healthy', 'Normal growth pattern', 'No spots, lesions, or discoloration', 'Plant appears well-nourished and vigorous'],
    cause: 'No disease pathogen detected. The crop appears healthy. Continue regular maintenance practices and monitor weekly for any changes.',
    treatment: 'No treatment needed. Continue your current crop management practices. Focus on preventive measures to keep the crop healthy.',
    organicTreatment: 'Continue organic practices if applicable. Apply neem oil 1% as a general preventive tonic once every 15 days.',
    prevention: ['Continue regular crop monitoring weekly', 'Maintain balanced nutrition as per crop stage', 'Follow proper irrigation schedule', 'Keep field clean of weeds', 'Apply preventive fungicides if neighbors report disease', 'Practice good field hygiene'],
    urgency: 'low'
  }
]

function simulateDiseaseAnalysis() {
  return diseaseDB[Math.floor(Math.random() * diseaseDB.length)]
}
