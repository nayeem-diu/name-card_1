// =========================================
// DEFAULT SITE DATA & ADMIN STORAGE
// =========================================
const STORAGE_KEY = 'ishtiaque_portfolio_admin_v2';

const DEFAULT_DATA = {
    password: 'admin123',
    name: 'Ishtiaque Ahmed',
    studyLine: 'Studying at: Daffodil International University.',
    taglines: ['AI Engineer.', 'Web Application Developer.', 'Python & JS Enthusiast.'],
    bio1: "Hello! I'm Nayeem, a Web Application Developer and AI Engineer.",
    bio2: 'I specialize in developing modern web-based applications and AI-powered solutions. I have successfully developed and published four major projects on GitHub, showcasing my technical skills and passion for innovation.',
    bio3: "I'm always open to new opportunities, collaborations, and professional discussions. If you have any questions or would like to discuss a project, feel free to reach out. I'd be happy to connect!",
    bioSubtitle: 'All my projects & links in one cozy spot.',
    telegram: 'https://t.me/ahmed_nayeem',
    email: 'info.ishtiaque@gmail.com',
    whatsapp: 'https://wa.me/ishtiaquesfullresume',
    phone: '01318721375',
    github: 'https://github.com/nayeem-diu',
    profileImg: 'my_Photo.jpg',
    instaImg: 'instagram.jpg',
    cvDataUrl: '',
    cvFileName: 'Ishtiaque_Ahmed_CV.pdf',
    customLinks: []
};

function loadSiteData() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (!saved) return { ...DEFAULT_DATA };
        const parsed = JSON.parse(saved);
        return {
            ...DEFAULT_DATA,
            ...parsed,
            taglines: Array.isArray(parsed.taglines) && parsed.taglines.length
                ? parsed.taglines
                : [...DEFAULT_DATA.taglines]
        };
    } catch (e) {
        return { ...DEFAULT_DATA };
    }
}

function saveSiteData(data) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        return true;
    } catch (e) {
        alert('File is too large for browser storage (localStorage limit is ~5 MB). Try a smaller PDF/image.');
        return false;
    }
}

let siteData = loadSiteData();
let activePhrases = [...siteData.taglines];

// =========================================
// 4. TYPEWRITER EFFECT (DEFINED FIRST SO APPLY CAN RESET IT)
// =========================================
const typewriterEl = document.getElementById('typewriterText');
let phraseIdx = 0;
let charIdx = 0;
let isDeleting = false;
let typewriterTimer = null;

function resetAndStartTypewriter(phrases) {
    clearTimeout(typewriterTimer);
    activePhrases = phrases && phrases.length ? phrases : ['AI Engineer.'];
    phraseIdx = 0;
    charIdx = activePhrases[0].length;
    isDeleting = true;
    typewriterEl.textContent = activePhrases[0];
    typewriterTimer = setTimeout(runTypewriter, 1800);
}

function runTypewriter() {
    const current = activePhrases[phraseIdx % activePhrases.length] || 'AI Engineer.';

    if (isDeleting) {
        charIdx = Math.max(0, charIdx - 1);
        typewriterEl.textContent = current.substring(0, charIdx);
        if (charIdx === 0) {
            isDeleting = false;
            phraseIdx = (phraseIdx + 1) % activePhrases.length;
            typewriterTimer = setTimeout(runTypewriter, 350);
            return;
        }
        typewriterTimer = setTimeout(runTypewriter, 45);
    } else {
        charIdx = Math.min(current.length, charIdx + 1);
        typewriterEl.textContent = current.substring(0, charIdx);
        if (charIdx >= current.length) {
            isDeleting = true;
            typewriterTimer = setTimeout(runTypewriter, 2000);
            return;
        }
        typewriterTimer = setTimeout(runTypewriter, 85);
    }
}

function renderCustomLinks(links = []) {
    const list = document.getElementById('customLinksDisplay');
    if (!list) return;
    list.querySelectorAll('.custom-contact-link').forEach(node => node.remove());
    links.forEach((link, index) => {
        if (!link || !link.label || !link.url) return;
        const a = document.createElement('a');
        a.className = 'bio-pill-btn custom-contact-link';
        a.textContent = link.label;
        a.href = link.url;
        a.target = /^https?:/i.test(link.url) ? '_blank' : '_self';
        if (a.target === '_blank') a.rel = 'noopener';
        a.dataset.customIndex = String(index);
        list.appendChild(a);
    });
}

function applySiteData(data) {
    const profileSrc = data.profileImg || 'my_Photo.jpg';
    const instaSrc = data.instaImg || 'instagram.jpg';

    document.getElementById('profileImg').src = profileSrc;
    document.getElementById('bioAvatarImg').src = profileSrc;
    document.getElementById('instaImg').src = instaSrc;

    document.getElementById('displayNameTitle').textContent = data.name;
    document.getElementById('displayBioName').textContent = data.name;
    document.getElementById('displayStudyLine').textContent = data.studyLine;
    document.getElementById('displayBio1').textContent = data.bio1;
    document.getElementById('displayBio2').textContent = data.bio2;
    document.getElementById('displayBio3').textContent = data.bio3;
    document.getElementById('displayBioSubtitle').textContent = data.bioSubtitle;

    document.getElementById('iconLinkTelegram').href = data.telegram;
    document.getElementById('pillTelegram').href = data.telegram;

    document.getElementById('iconLinkEmail').href = `mailto:${data.email}`;
    document.getElementById('pillEmail').href = `mailto:${data.email}`;

    document.getElementById('iconLinkWhatsapp').href = data.whatsapp;
    document.getElementById('pillWhatsapp').href = data.whatsapp;

    const pillPhone = document.getElementById('pillPhone');
    pillPhone.href = `tel:${data.phone}`;
    pillPhone.textContent = `Call me (${data.phone})`;

    document.getElementById('iconLinkGithub').href = data.github;
    document.getElementById('pillGithub').href = data.github;

    const pillCv = document.getElementById('pillDownloadCv');
    if (data.cvDataUrl) {
        pillCv.href = data.cvDataUrl;
        pillCv.setAttribute('download', data.cvFileName || 'Ishtiaque_Ahmed_CV.pdf');
    } else {
        pillCv.href = 'Ishtiaque_Ahmed_CV.pdf';
        pillCv.setAttribute('download', 'Ishtiaque_Ahmed_CV.pdf');
    }

    renderCustomLinks(data.customLinks || []);
    resetAndStartTypewriter(data.taglines);
}

applySiteData(siteData);

// =========================================
// 1. PAGE NAVIGATION
// =========================================
let currentPage = 0;
const card = document.getElementById('mainCard');
const track = document.getElementById('pagesTrack');
const nextBtn = document.getElementById('nextPageBtn');
const dots = document.querySelectorAll('.dot');

function goToPage(index) {
    currentPage = index;
    track.style.transform = `translateX(-${currentPage * 50}%)`;
    nextBtn.classList.toggle('flipped', currentPage === 1);
    card.classList.toggle('on-bio-page', currentPage === 1);
    dots.forEach((d, i) => d.classList.toggle('active', i === currentPage));
}

nextBtn.addEventListener('click', () => goToPage(currentPage === 0 ? 1 : 0));
dots.forEach(dot => dot.addEventListener('click', () => goToPage(Number(dot.dataset.page))));

document.addEventListener('keydown', (e) => {
    if (document.getElementById('adminModal').classList.contains('open')) return;
    if (e.key === 'ArrowRight') goToPage(1);
    if (e.key === 'ArrowLeft') goToPage(0);
});

let touchStartX = 0;
card.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

card.addEventListener('touchend', (e) => {
    const diff = touchStartX - e.changedTouches[0].screenX;
    if (diff > 50) goToPage(1);
    if (diff < -50) goToPage(0);
}, { passive: true });

// =========================================
// 2. HOVER / TAP PHOTO -> INSTAGRAM SCREENSHOT
// =========================================
const avatarTrigger = document.getElementById('avatarTrigger');
const instaOverlay = document.getElementById('instaOverlay');
const closeInstaBtn = document.getElementById('closeInstaBtn');

avatarTrigger.addEventListener('mouseenter', () => {
    instaOverlay.classList.add('active');
});

instaOverlay.addEventListener('mouseleave', () => {
    instaOverlay.classList.remove('active');
});

avatarTrigger.addEventListener('click', (e) => {
    e.stopPropagation();
    instaOverlay.classList.toggle('active');
});

closeInstaBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    instaOverlay.classList.remove('active');
});

// =========================================
// 3. 3D ORBITING TECH BADGES
// =========================================
const badges = document.querySelectorAll('.tech-badge');
let orbitAngle = 0;

function animateOrbit() {
    orbitAngle += 0.016;
    const rx = 112;
    const ry = 34;

    badges.forEach((badge) => {
        const offset = parseFloat(badge.dataset.angle);
        const theta = orbitAngle + offset;
        const x = Math.cos(theta) * rx;
        const y = Math.sin(theta) * ry;
        const depth = Math.sin(theta);
        const scale = 0.78 + ((depth + 1) / 2) * 0.34;
        const opacity = 0.55 + ((depth + 1) / 2) * 0.45;

        badge.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(2)})`;
        badge.style.zIndex = depth > 0 ? 15 : 5;
        badge.style.opacity = opacity.toFixed(2);
    });

    requestAnimationFrame(animateOrbit);
}
animateOrbit();

// =========================================
// 5. ADMIN PORTAL LOGIC
// =========================================
const adminModal = document.getElementById('adminModal');
const openAdminBtn = document.getElementById('openAdminBtn');
const closeAdminBtn = document.getElementById('closeAdminBtn');
const adminLoginForm = document.getElementById('adminLoginForm');
const adminDashboardForm = document.getElementById('adminDashboardForm');
const adminLoginError = document.getElementById('adminLoginError');

let pendingProfileImg = null;
let pendingInstaImg = null;
let pendingCvDataUrl = null;
let pendingCvFileName = null;

function readFileAsDataURL(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

function populateAdminFields() {
    document.getElementById('editName').value = siteData.name;
    document.getElementById('editStudy').value = siteData.studyLine;
    document.getElementById('editTaglines').value = siteData.taglines.join(', ');
    document.getElementById('editBio1').value = siteData.bio1;
    document.getElementById('editBio2').value = siteData.bio2;
    document.getElementById('editBio3').value = siteData.bio3;
    document.getElementById('editBioSubtitle').value = siteData.bioSubtitle;
    document.getElementById('editTelegram').value = siteData.telegram;
    document.getElementById('editEmail').value = siteData.email;
    document.getElementById('editWhatsapp').value = siteData.whatsapp;
    document.getElementById('editPhone').value = siteData.phone;
    document.getElementById('editGithub').value = siteData.github;
    document.getElementById('editAdminPass').value = '';
    populateCustomLinksEditor();

    document.getElementById('uploadProfileInput').value = '';
    document.getElementById('uploadInstaInput').value = '';
    document.getElementById('uploadCvInput').value = '';

    document.getElementById('profileFileStatus').textContent = siteData.profileImg.startsWith('data:')
        ? 'Custom profile photo uploaded'
        : 'Using default my_Photo.jpg';
    document.getElementById('instaFileStatus').textContent = siteData.instaImg.startsWith('data:')
        ? 'Custom Instagram screenshot uploaded'
        : 'Using default instagram.jpg';
    document.getElementById('cvFileStatus').textContent = siteData.cvDataUrl
        ? `Uploaded: ${siteData.cvFileName}`
        : 'No custom PDF uploaded yet';

    pendingProfileImg = null;
    pendingInstaImg = null;
    pendingCvDataUrl = null;
    pendingCvFileName = null;
}

function openAdminModal() {
    adminLoginForm.style.display = 'block';
    adminDashboardForm.style.display = 'none';
    adminLoginError.textContent = '';
    document.getElementById('adminPasswordInput').value = '';
    adminModal.classList.add('open');
}

openAdminBtn.addEventListener('click', openAdminModal);
closeAdminBtn.addEventListener('click', () => adminModal.classList.remove('open'));
adminModal.addEventListener('click', (e) => {
    if (e.target === adminModal) adminModal.classList.remove('open');
});

document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        openAdminModal();
    }
});

adminLoginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const entered = document.getElementById('adminPasswordInput').value;
    if (entered === siteData.password) {
        adminLoginForm.style.display = 'none';
        adminDashboardForm.style.display = 'block';
        populateAdminFields();
    } else {
        adminLoginError.textContent = 'Incorrect password.';
    }
});

document.getElementById('uploadProfileInput').addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    pendingProfileImg = await readFileAsDataURL(file);
    document.getElementById('profileFileStatus').textContent = `Ready: ${file.name}`;
});

document.getElementById('uploadInstaInput').addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    pendingInstaImg = await readFileAsDataURL(file);
    document.getElementById('instaFileStatus').textContent = `Ready: ${file.name}`;
});

document.getElementById('uploadCvInput').addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    pendingCvDataUrl = await readFileAsDataURL(file);
    pendingCvFileName = file.name;
    document.getElementById('cvFileStatus').textContent = `Ready: ${file.name}`;
});

// QR share dialog
const shareQrModal = document.getElementById('shareQrModal');
const openShareQrBtn = document.getElementById('openShareQrBtn');
const closeShareQrBtn = document.getElementById('closeShareQrBtn');
openShareQrBtn.addEventListener('click', () => {
    const qrBox = document.getElementById('shareQrCode');
    qrBox.innerHTML = '';
    if (typeof QRCode === 'undefined') { alert('QR generator could not load. Please check your internet connection.'); return; }
    new QRCode(qrBox, { text: 'https://ahmednayeem.vercel.app/', width: 220, height: 220, colorDark: '#101820', colorLight: '#ffffff', correctLevel: QRCode.CorrectLevel.H });
    shareQrModal.classList.add('open');
    shareQrModal.setAttribute('aria-hidden', 'false');
});
function closeShareQr() { shareQrModal.classList.remove('open'); shareQrModal.setAttribute('aria-hidden', 'true'); }
closeShareQrBtn.addEventListener('click', closeShareQr);
shareQrModal.addEventListener('click', e => { if (e.target === shareQrModal) closeShareQr(); });

// Admin: add and edit additional contact links
const customLinksEditor = document.getElementById('customLinksEditor');
const addCustomLinkBtn = document.getElementById('addCustomLinkBtn');
function addCustomLinkRow(link = {}) {
    const row = document.createElement('div');
    row.className = 'custom-link-row';
    const label = document.createElement('input'); label.type = 'text'; label.className = 'admin-input custom-link-label'; label.placeholder = 'Link name (e.g. LinkedIn)'; label.value = link.label || ''; label.required = true;
    const url = document.createElement('input'); url.type = 'url'; url.className = 'admin-input custom-link-url'; url.placeholder = 'https://example.com'; url.value = link.url || ''; url.required = true;
    const remove = document.createElement('button'); remove.type = 'button'; remove.className = 'admin-remove-link-btn'; remove.textContent = '×'; remove.setAttribute('aria-label', 'Remove link'); remove.addEventListener('click', () => row.remove());
    row.append(label, url, remove); customLinksEditor.appendChild(row);
}
function populateCustomLinksEditor() {
    customLinksEditor.innerHTML = '';
    (siteData.customLinks || []).forEach(link => addCustomLinkRow(link));
}
addCustomLinkBtn.addEventListener('click', () => addCustomLinkRow());

adminDashboardForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const parsedTaglines = document.getElementById('editTaglines').value
        .split(',')
        .map(s => s.trim())
        .filter(Boolean);

    const updated = {
        ...siteData,
        name: document.getElementById('editName').value.trim() || DEFAULT_DATA.name,
        studyLine: document.getElementById('editStudy').value.trim() || DEFAULT_DATA.studyLine,
        taglines: parsedTaglines.length ? parsedTaglines : [...DEFAULT_DATA.taglines],
        bio1: document.getElementById('editBio1').value.trim(),
        bio2: document.getElementById('editBio2').value.trim(),
        bio3: document.getElementById('editBio3').value.trim(),
        bioSubtitle: document.getElementById('editBioSubtitle').value.trim(),
        telegram: document.getElementById('editTelegram').value.trim(),
        email: document.getElementById('editEmail').value.trim(),
        whatsapp: document.getElementById('editWhatsapp').value.trim(),
        phone: document.getElementById('editPhone').value.trim(),
        github: document.getElementById('editGithub').value.trim(),
        customLinks: Array.from(customLinksEditor.querySelectorAll('.custom-link-row')).map(row => ({
            label: row.querySelector('.custom-link-label').value.trim(),
            url: row.querySelector('.custom-link-url').value.trim()
        })).filter(link => link.label && link.url)
    };

    const newPass = document.getElementById('editAdminPass').value.trim();
    if (newPass) updated.password = newPass;
    if (pendingProfileImg) updated.profileImg = pendingProfileImg;
    if (pendingInstaImg) updated.instaImg = pendingInstaImg;
    if (pendingCvDataUrl) {
        updated.cvDataUrl = pendingCvDataUrl;
        updated.cvFileName = pendingCvFileName;
    }

    if (saveSiteData(updated)) {
        siteData = updated;
        applySiteData(siteData);
        adminModal.classList.remove('open');
    }
});

document.getElementById('resetDefaultBtn').addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEY);
    siteData = { ...DEFAULT_DATA };
    applySiteData(siteData);
    populateAdminFields();
});
