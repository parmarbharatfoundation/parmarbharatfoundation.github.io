// 1. Load Dynamic Social Stats (Instagram, Facebook, YouTube, Posts, Helpline)
async function loadDynamicStats() {
  let stats = {
    instagram: "37.1K+",
    facebook: "15K+",
    youtube: "1.2K+",
    posts: "874+",
    helpline: "95124 57008"
  };

  // First try stats.json from GitHub server
  try {
    const res = await fetch('stats.json?v=' + Date.now());
    if (res.ok) {
      const jsonStats = await res.json();
      stats = { ...stats, ...jsonStats };
    }
  } catch (e) {
    console.log("Using default or local stats");
  }

  // Override with local preview if updated from Admin Panel on same device
  const localSaved = localStorage.getItem('pbf_dynamic_stats');
  if (localSaved) {
    try {
      const parsed = JSON.parse(localSaved);
      stats = { ...stats, ...parsed };
    } catch (e) {}
  }

  // Update DOM Elements dynamically
  const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  setTxt('statIgVal', stats.instagram);
  setTxt('statFbVal', stats.facebook);
  setTxt('statYtVal', stats.youtube);
  setTxt('statPostsVal', stats.posts);
  setTxt('statHelpVal', stats.helpline);
  setTxt('socIgVal', `@parmarbharat02 • ${stats.instagram}`);
  setTxt('socFbVal', `Parmar Bharat • ${stats.facebook}`);
  setTxt('socYtVal', `Subscribe • ${stats.youtube}`);
}
loadDynamicStats();

// 2. Policy Modal
const policies = {
  transparency: {
    title: "Donation Transparency & Utilization Policy",
    body: "All voluntary contributions received by Parmar Bharat Foundation (Reg No: E/177472, Gandhinagar, Gujarat) go directly to the trust's official bank account (115012618425) and are utilized for slum children food drives, winter jackets, footwear, and educational materials. Ground photos and videos are shared with donors via WhatsApp and Instagram (@parmarbharat02)."
  },
  nri: {
    title: "NRI & International Donors Guideline",
    body: "Indian citizens living abroad (NRIs) wishing to support our grassroots initiatives in Gandhinagar may coordinate directly with Founder Parmar Bharatbhai on +91 95124 57008 (Call/WhatsApp) prior to initiating transfers so statutory compliance is properly followed."
  },
  privacy: {
    title: "Privacy Policy & Terms",
    body: "This website does not collect or store any credit card numbers, CVV, or UPI PINs. Seva appreciation certificates can only be issued by authorized trust administrators. Information entered in inquiry forms is used solely to communicate on WhatsApp or Email."
  }
};
function openPolicy(key) {
  document.getElementById('polTitle').textContent = policies[key].title;
  document.getElementById('polBody').textContent = policies[key].body;
  document.getElementById('policyModal').classList.add('open');
}
function closePolicy() {
  document.getElementById('policyModal').classList.remove('open');
}

// 3. Hamburger Menu Toggle
function toggleMenu() {
  const drawer = document.getElementById('navDrawer');
  const icon = document.getElementById('menuIcon');
  drawer.classList.toggle('open');
  icon.className = drawer.classList.contains('open') ? 'fas fa-times' : 'fas fa-bars';
}
function closeMenu() {
  document.getElementById('navDrawer').classList.remove('open');
  document.getElementById('menuIcon').className = 'fas fa-bars';
}

// 4. 10 Real Seva Photos Gallery & Lightbox
const galleryData = [
  { img: '3.jpeg', tag: 'અન્નદાન મહાદાન', title: 'બાળકોને ગરમ થાળી ભોજન વિતરણ', desc: 'ભૂખ્યા બાળકોના હાથમાં પ્રેમથી ભોજનની થાળી' },
  { img: '4.jpeg', tag: 'સેવા રથ અભિયાન', title: 'ઝૂંપડપટ્ટી વિસ્તારમાં ભોજન સેવા', desc: 'જે કર્મ સારું કરજો, તેનાથી મોટો કોઈ ધર્મ નથી' },
  { img: '5.jpeg', tag: 'જન્મદિવસ ઉજવણી', title: 'દાતાઓના શુભ પ્રસંગે બાળ ભોજન', desc: 'બાળકોના ચહેરા પર સ્મિત સાથે યાદગાર ઉજવણી' },
  { img: '1.jpeg', tag: 'ફૂટવેર અને વસ્ત્ર સેવા', title: 'બહેનો અને બાળકોને ચપ્પલ વિતરણ', desc: 'ઉઘાડા પગે ચાલતા જરૂરિયાતમંદો માટે માનવતાની પહેલ' },
  { img: '7.jpeg', tag: 'બાળ પોષણ સેવા', title: 'બાળકોને ગરમ નાસ્તો અને ફળ વિતરણ', desc: 'નાના ભૂલકાંઓ માટે પ્રેમભર્યો પૌષ્ટિક આહાર' },
  { img: '10.jpeg', tag: 'વડીલ અને પરિવાર સેવા', title: 'વૃદ્ધ માતાઓ અને બાળકોની સંભાળ', desc: 'સમાજના છેવાડાના પરિવારો સુધી પહોંચતી મદદ' },
  { img: '8.jpeg', tag: 'બાળ કલ્યાણ અભિયાન', title: 'બાળકોના ચહેરા પર ખુશી અને સુરક્ષા', desc: 'શિયાળામાં ગરમ વસ્ત્રો અને શિક્ષણ માટે સહયોગ' },
  { img: '2.jpeg', tag: 'યુવા સેવા ટીમ', title: 'વિદ્યાર્થીઓ અને સ્વયંસેવકોની સહભાગિતા', desc: 'તમે પણ અમારી સેવા ટીમ સાથે જોડાઈ શકો છો' },
  { img: '6.jpeg', tag: 'બાળ સંભાળ સેવા', title: 'ઝૂંપડપટ્ટીના બાળકોનો પ્રેમ', desc: 'દરેક બાળકને યોગ્ય પોષણ અને સંસ્કાર મળે તેવો પ્રયાસ' },
  { img: '9.jpeg', tag: 'નિઃસ્વાર્થ સેવા', title: 'દરેક ભૂખ્યા સુધી પહોંચતું ભોજન', desc: 'માનવ સેવા એ જ પ્રભુ સેવા' }
];
let currentIdx = 0;

function renderGallery() {
  const grid = document.getElementById('galleryGrid');
  if (!grid) return;
  grid.innerHTML = galleryData.map((item, idx) => `
    <div class="gal-item" onclick="openLightbox(${idx})">
      <img src="${item.img}" alt="Parmar Bharat Foundation Gandhinagar - ${item.title}">
      <div class="gal-zoom"><i class="fas fa-expand"></i></div>
      <div class="gal-overlay">
        <span class="gal-tag">${item.tag}</span>
        <h4>${item.title}</h4>
        <p>${item.desc}</p>
      </div>
    </div>
  `).join('');
}
renderGallery();

function openLightbox(idx) { currentIdx = idx; updateLightbox(); document.getElementById('lightbox').classList.add('open'); }
function closeLightbox() { document.getElementById('lightbox').classList.remove('open'); }
function changePhoto(step) { currentIdx = (currentIdx + step + galleryData.length) % galleryData.length; updateLightbox(); }
function updateLightbox() {
  const item = galleryData[currentIdx];
  document.getElementById('lbImg').src = item.img;
  document.getElementById('lbTitle').textContent = `${item.title} (${currentIdx + 1}/${galleryData.length})`;
  document.getElementById('lbDesc').textContent = item.desc;
}
function joinFromLightbox() { sendSevaWA(galleryData[currentIdx].title, ''); }

// 5. 3-Language Switcher
const translations = {
  gu: {
    top_strip: "✅ Registered Public Charitable Trust (Reg No: E/177472) • Gandhinagar, Gujarat • Transparent Grassroots Seva",
    org_name: "પરમાર ભરત ફાઉન્ડેશન",
    m_home: "મુખ્ય પૃષ્ઠ (Home)",
    m_prof: "સંસ્થાપક પરિચય & ટ્રસ્ટ પ્રોફાઇલ",
    m_goal: "અમારા ૬ મુખ્ય સેવા ક્ષેત્રો",
    m_sankalp: "જન્મદિવસ, શુભ પ્રસંગ & શ્રદ્ધાંજલિ સંકલ્પ",
    m_card: "સેવા પોસ્ટર & Insta Story બનાવો",
    m_gal: "સેવા કાર્યોની ફોટો ગેલેરી (૧૦ ફોટા)",
    m_don: "દાન / બેંક, GPay & CSR સપોર્ટ",
    m_vol: "વોલેન્ટિયર ID કાર્ડ બનાવો",
    m_admin: "🔒 એડમિન પેનલ (Admin Login)",
    m_cta: "સેવા / દાન માટે WhatsApp પર જોડાઓ",
    hero_badge: "ગાંધીનગર, ગુજરાત • રજી. નં. E/177472 • વિશ્વાસપાત્ર સેવા સંસ્થા",
    hero_title: "ચાલો આપણા બાળકોને આપણે મદદ કરીએ, આપણે નહીં કરીએ તો કોણ કરશે?",
    hero_sub: "ઝૂંપડપટ્ટીના ભૂખ્યા બાળકોને નિયમિત ભોજન, ગરીબ બહેનો-બાળકોને ચપ્પલ અને વસ્ત્ર વિતરણ, શિયાળામાં ગરમ જેકેટ-ધાબળા અને વડીલોની નિઃસ્વાર્થ સેવા.",
    btn_donate: "દાન / યોગદાન આપો",
    btn_vol: "વોલેન્ટિયર ID કાર્ડ",
    btn_ch: "Instagram ચેનલ",
    stat_ig: "Instagram ફોલોઅર્સ",
    stat_fb: "Facebook ફોલોઅર્સ",
    stat_yt: "YouTube સબ્સ્ક્રાઇબર્સ",
    stat_posts: "સેવા કાર્યોની ઝલક",
    stat_help: "24×7 સેવા હેલ્પલાઇન"
  },
  hi: {
    top_strip: "✅ Registered Public Charitable Trust (Reg No: E/177472) • Gandhinagar, Gujarat • Transparent Grassroots Seva",
    org_name: "परमार भरत फाउंडेशन",
    m_home: "मुख्य पृष्ठ (Home)",
    m_prof: "संस्थापक परिचय & ट्रस्ट प्रोफाइल",
    m_goal: "हमारे 6 मुख्य सेवा क्षेत्र",
    m_sankalp: "जन्मदिन, शुभ अवसर & श्रद्धांजलि संकल्प",
    m_card: "सेवा पोस्टर & Insta Story बनाएं",
    m_gal: "सेवा कार्यों की फोटो गैलरी (10 फोटो)",
    m_don: "दान / बैंक, GPay & CSR सपोर्ट",
    m_vol: "वॉलेन्टियर ID कार्ड बनाएं",
    m_admin: "🔒 एडमिन पैनल (Admin Login)",
    m_cta: "सेवा / दान के लिए WhatsApp पर जुड़ें",
    hero_badge: "गांधीनगर, गुजरात • रजि. नं. E/177472 • विश्वसनीय सेवा संस्था",
    hero_title: "चलो अपने बच्चों की हम मदद करें, हम नहीं करेंगे तो कौन करेगा?",
    hero_sub: "झुग्गी-बस्ती के भूखे बच्चों को नियमित भोजन, गरीब बहनों-बच्चों को चप्पल और वस्त्र वितरण, सर्दियों में गर्म जैकेट-कंबल और बुजुर्गों की निःस्वार्थ सेवा।",
    btn_donate: "दान / योगदान दें",
    btn_vol: "वॉलेन्टियर ID कार्ड",
    btn_ch: "Instagram चैनल",
    stat_ig: "Instagram फॉलोअर्स",
    stat_fb: "Facebook फॉलोअर्स",
    stat_yt: "YouTube सब्सक्राइबर्स",
    stat_posts: "सेवा कार्यों की झलक",
    stat_help: "24×7 सेवा हेल्पलाइन"
  },
  en: {
    top_strip: "✅ Registered Public Charitable Trust (Reg No: E/177472) • Gandhinagar, Gujarat • Transparent Grassroots Seva",
    org_name: "Parmar Bharat Foundation",
    m_home: "Home",
    m_prof: "Founder & Official Trust Profile",
    m_goal: "Our 6 Core Focus Areas",
    m_sankalp: "Birthday, Occasion & Memorial Seva",
    m_card: "Create Seva Poster & Insta Story",
    m_gal: "Photo Gallery (10 Real Photos)",
    m_don: "Donate / Bank, GPay & CSR Support",
    m_vol: "Create Volunteer ID Card",
    m_admin: "🔒 Admin Panel (Login)",
    m_cta: "Connect on WhatsApp for Seva",
    hero_badge: "Gandhinagar, Gujarat • Reg No: E/177472 • Registered Service Organization",
    hero_title: "Let's Help Our Children Together — If Not Us, Who Will?",
    hero_sub: "Regular nutritious meals for slum children, footwear & clothes distribution, winter jackets & blankets, and selfless care for elders.",
    btn_donate: "Donate Now",
    btn_vol: "Volunteer ID Card",
    btn_ch: "Instagram Channel",
    stat_ig: "Instagram Followers",
    stat_fb: "Facebook Followers",
    stat_yt: "YouTube Subscribers",
    stat_posts: "Seva Activities",
    stat_help: "24×7 Seva Helpline"
  }
};

function setLang(lang, btn) {
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) el.textContent = translations[lang][key];
  });
}

function copyText(text, btn) {
  navigator.clipboard.writeText(text);
  const orig = btn.textContent;
  btn.textContent = "Copied!";
  setTimeout(() => btn.textContent = orig, 1500);
}

// 6. WhatsApp Helpers
function openDirectSevaWA() {
  const msg = `🙏 *જય હિન્દ — Parmar Bharat Foundation*\n\nHi, અમે તમારા સેવા કાર્યમાં જોડાવા માંગીએ છીએ. કૃપા કરીને આગળની વિગત જણાવશો જી. 🙏`;
  window.location.href = `https://api.whatsapp.com/send?phone=919512457008&text=${encodeURIComponent(msg)}`;
}
function sendSevaWA(sevaName, amount) {
  const amtLine = amount ? `💰 *સહયોગ રકમ:* ${amount}\n` : "";
  const msg = `🙏 *જય હિન્દ — Parmar Bharat Foundation*\n_(Reg No: E/177472 • Gandhinagar, Gujarat)_\n\n🤝 *સેવા સંકલ્પ:* ${sevaName}\n${amtLine}🏦 *Account:* 115012618425 | *GPay:* 9512457008\n\nકૃપા કરીને આગળની વિગત જણાવશો જી. 🙏`;
  window.location.href = `https://api.whatsapp.com/send?phone=919512457008&text=${encodeURIComponent(msg)}`;
}
function quickInq(text) {
  const msg = `🙏 *જય હિન્દ — Parmar Bharat Foundation*\n\nHi, ${text}\nકૃપા કરીને માર્ગદર્શન આપશો જી. 🙏`;
  window.location.href = `https://api.whatsapp.com/send?phone=919512457008&text=${encodeURIComponent(msg)}`;
}
function sendCustomInquiry(e) {
  e.preventDefault();
  const name = document.getElementById('inqName').value.trim();
  const phone = document.getElementById('inqPhone').value.trim();
  const topic = document.getElementById('inqTopic').value;
  const details = document.getElementById('inqMsg').value.trim() || "ગાંધીનગર";
  const msg = `🙏 *જય હિન્દ — Parmar Bharat Foundation*\n\n👤 *નામ:* ${name}\n📞 *મોબાઇલ:* ${phone}\n🤝 *સેવા:* ${topic}\n📍 *સંદેશ:* ${details}`;
  window.location.href = `https://api.whatsapp.com/send?phone=919512457008&text=${encodeURIComponent(msg)}`;
}
