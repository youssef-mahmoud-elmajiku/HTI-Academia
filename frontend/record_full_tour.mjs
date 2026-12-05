import puppeteer from 'puppeteer-core';
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const FRAMES_DIR = path.resolve('frames');
if (!fs.existsSync(FRAMES_DIR)) {
  fs.mkdirSync(FRAMES_DIR, { recursive: true });
} else {
  // Clear old frames
  fs.readdirSync(FRAMES_DIR).forEach(f => {
    if (f.endsWith('.png')) fs.unlinkSync(path.join(FRAMES_DIR, f));
  });
}

let frameIndex = 1;

async function capture(page, repeats = 1) {
  const framePath = path.join(FRAMES_DIR, `frame_${String(frameIndex).padStart(4, '0')}.png`);
  await page.screenshot({ path: framePath, type: 'png' });
  frameIndex++;
  // If we want to hold a frame for longer, copy it
  for (let i = 1; i < repeats; i++) {
    const copyPath = path.join(FRAMES_DIR, `frame_${String(frameIndex).padStart(4, '0')}.png`);
    fs.copyFileSync(framePath, copyPath);
    frameIndex++;
  }
}

async function smoothScroll(page, targetY, steps = 8) {
  const currentY = await page.evaluate(() => window.scrollY);
  const diff = targetY - currentY;
  for (let i = 1; i <= steps; i++) {
    const y = currentY + (diff * (i / steps));
    await page.evaluate(yPos => window.scrollTo(0, yPos), y);
    await new Promise(r => setTimeout(r, 60));
    await capture(page, 1);
  }
}

async function run() {
  console.log('🚀 Starting Full System Tour Video Capture...');

  const browser = await puppeteer.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: 'new',
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--window-size=1920,1080',
      '--disable-web-security',
      '--font-render-hinting=medium'
    ]
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 1 });

  // ==========================================
  // SCENE 1: HOME PAGE & HERO
  // ==========================================
  console.log('🎬 Scene 1: Home Landing & Departments...');
  await page.goto('http://127.0.0.1:5173', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 600));
  await capture(page, 8); // Hold hero

  // Scroll to Departments
  await smoothScroll(page, 750, 10);
  await capture(page, 6);

  // Scroll to Admission & Eligibility
  await smoothScroll(page, 1500, 10);
  await capture(page, 6);

  // Scroll to News & Footer
  await smoothScroll(page, 2200, 10);
  await capture(page, 5);

  // Back to top
  await smoothScroll(page, 0, 8);
  await capture(page, 4);

  // ==========================================
  // SCENE 2: GRADUATION PROJECTS HUB
  // ==========================================
  console.log('🎬 Scene 2: Graduation & Innovation Projects Hub...');
  await page.evaluate(() => {
    const btn = Array.from(document.querySelectorAll('button, a')).find(el => el.innerText.includes('مشروعات التخرج'));
    if (btn) btn.click();
  });
  await new Promise(r => setTimeout(r, 800));
  await capture(page, 8);

  // Scroll projects catalog
  await smoothScroll(page, 500, 8);
  await capture(page, 6);

  // Switch to Kanban or Team tab if available
  await page.evaluate(() => {
    const tab = Array.from(document.querySelectorAll('button')).find(el => el.innerText.includes('لوحة المهام') || el.innerText.includes('مشروعي وفريقي'));
    if (tab) tab.click();
  });
  await new Promise(r => setTimeout(r, 600));
  await capture(page, 6);

  // ==========================================
  // SCENE 3: SMART ATTENDANCE & LEAVES (QR CODE)
  // ==========================================
  console.log('🎬 Scene 3: Smart Attendance & Leaves (QR Code)...');
  await page.evaluate(() => {
    const btn = Array.from(document.querySelectorAll('button, a')).find(el => el.innerText.includes('التحضير الذكي بالـ QR') || el.innerText.includes('التحضير الذكي'));
    if (btn) btn.click();
  });
  await new Promise(r => setTimeout(r, 800));
  await capture(page, 8); // Dynamic rotating QR code

  // Scroll down to staff biometric log and leaves
  await smoothScroll(page, 600, 8);
  await capture(page, 6);

  // Click on Leave Management tab
  await page.evaluate(() => {
    const tab = Array.from(document.querySelectorAll('button')).find(el => el.innerText.includes('إدارة الإجازات والأذونات') || el.innerText.includes('إدارة الإجازات'));
    if (tab) tab.click();
  });
  await new Promise(r => setTimeout(r, 600));
  await capture(page, 8);

  // ==========================================
  // SCENE 4: DIGITAL E-LIBRARY
  // ==========================================
  console.log('🎬 Scene 4: Digital E-Library & Academic Books...');
  await page.evaluate(() => {
    const btn = Array.from(document.querySelectorAll('button, a')).find(el => el.innerText.includes('المكتبة الرقمية'));
    if (btn) btn.click();
  });
  await new Promise(r => setTimeout(r, 800));
  await capture(page, 8);

  await smoothScroll(page, 450, 6);
  await capture(page, 6);

  // ==========================================
  // SCENE 5: OFFICIAL DEGREE VERIFICATION
  // ==========================================
  console.log('🎬 Scene 5: Degree & Document Verification Portal...');
  await page.evaluate(() => {
    const btn = Array.from(document.querySelectorAll('button, a')).find(el => el.innerText.includes('توثيق الشهادات') || el.innerText.includes('التحقق'));
    if (btn) btn.click();
  });
  await new Promise(r => setTimeout(r, 800));
  await capture(page, 8);

  // ==========================================
  // SCENE 6: STUDENT ACADEMIC PORTAL
  // ==========================================
  console.log('🎬 Scene 6: Interactive Student Portal (أحمد محمود)...');
  // Open Login Modal
  await page.evaluate(() => {
    const loginBtn = Array.from(document.querySelectorAll('button')).find(el => el.innerText.includes('دخول') || el.innerText.includes('تسجيل الدخول'));
    if (loginBtn) loginBtn.click();
  });
  await new Promise(r => setTimeout(r, 600));
  await capture(page, 4);

  // Click Student fast login
  await page.evaluate(() => {
    const btn = Array.from(document.querySelectorAll('button')).find(el => el.innerText.includes('أحمد محمود') || el.innerText.includes('بوابة الطالب'));
    if (btn) btn.click();
  });
  await new Promise(r => setTimeout(r, 1000));
  await capture(page, 8); // Student dashboard

  // Switch to Grades Transcript Tab
  await page.evaluate(() => {
    const tab = Array.from(document.querySelectorAll('button')).find(el => el.innerText.includes('السجل الأكاديمي والدرجات') || el.innerText.includes('الدرجات'));
    if (tab) tab.click();
  });
  await new Promise(r => setTimeout(r, 600));
  await capture(page, 6);

  // Switch to QR Attendance scan tab
  await page.evaluate(() => {
    const tab = Array.from(document.querySelectorAll('button')).find(el => el.innerText.includes('حضور المحاضرات (QR)') || el.innerText.includes('حضور'));
    if (tab) tab.click();
  });
  await new Promise(r => setTimeout(r, 600));
  await capture(page, 6);

  // ==========================================
  // SCENE 7: RBAC SECURITY ISOLATION & 403 INTERCEPTOR
  // ==========================================
  console.log('🎬 Scene 7: Staff RBAC Isolation & 403 Interceptor...');
  // Logout to switch to staff
  await page.evaluate(() => {
    const logoutBtn = Array.from(document.querySelectorAll('button')).find(el => el.innerText.includes('خروج') || el.innerText.includes('تسجيل الخروج'));
    if (logoutBtn) logoutBtn.click();
  });
  await new Promise(r => setTimeout(r, 600));

  // Open Auth modal again
  await page.evaluate(() => {
    const loginBtn = Array.from(document.querySelectorAll('button')).find(el => el.innerText.includes('دخول') || el.innerText.includes('تسجيل الدخول'));
    if (loginBtn) loginBtn.click();
  });
  await new Promise(r => setTimeout(r, 500));

  // Login as Doctor
  await page.evaluate(() => {
    const btn = Array.from(document.querySelectorAll('button')).find(el => el.innerText.includes('دكتور / عضو تدريس') || el.innerText.includes('دكتور'));
    if (btn) btn.click();
  });
  await new Promise(r => setTimeout(r, 1000));
  await capture(page, 8); // Doctor dashboard

  // Show Doctor Grading Sheet
  await smoothScroll(page, 350, 6);
  await capture(page, 6);
  await smoothScroll(page, 0, 6);

  // CRITICAL RBAC TEST: Doctor attempts to click "الخزينة والحسابات" (Treasury/Finance)
  console.log('🚨 Triggering RBAC 403 Security Interceptor...');
  await page.evaluate(() => {
    const financeBtn = Array.from(document.querySelectorAll('button')).find(el => el.innerText.includes('مسؤول الخزينة') || el.innerText.includes('الخزينة'));
    if (financeBtn) financeBtn.click();
  });
  await new Promise(r => setTimeout(r, 800));
  await capture(page, 12); // Capture the 403 Access Denied screen!

  // Click "العودة لقسمي المعتمد"
  await page.evaluate(() => {
    const returnBtn = Array.from(document.querySelectorAll('button')).find(el => el.innerText.includes('العودة فوراً'));
    if (returnBtn) returnBtn.click();
  });
  await new Promise(r => setTimeout(r, 600));
  await capture(page, 4);

  // ACTIVATE DEAN AUDITOR MODE (وضع التدقيق والمحاكاة لعمادة المعهد)
  console.log('🛡️ Activating Dean Auditor Oversight Mode...');
  await page.evaluate(() => {
    const auditBtn = Array.from(document.querySelectorAll('button')).find(el => el.innerText.includes('تدقيق العمادة') || el.innerText.includes('وضع تدقيق'));
    if (auditBtn) auditBtn.click();
  });
  await new Promise(r => setTimeout(r, 500));
  await capture(page, 4);

  // Enter clearance code or click quick unlock
  await page.evaluate(() => {
    const quickUnlock = Array.from(document.querySelectorAll('button')).find(el => el.innerText.includes('1964'));
    if (quickUnlock) quickUnlock.click();
  });
  await new Promise(r => setTimeout(r, 800));
  await capture(page, 8); // Dean Audit Banner Active!

  // Audit Student Affairs
  await page.evaluate(() => {
    const affairsBtn = Array.from(document.querySelectorAll('button')).find(el => el.innerText.includes('موظف شؤون الطلاب') || el.innerText.includes('شؤون الطلاب'));
    if (affairsBtn) affairsBtn.click();
  });
  await new Promise(r => setTimeout(r, 800));
  await capture(page, 6);

  // Audit Treasury & Finance
  await page.evaluate(() => {
    const financeBtn = Array.from(document.querySelectorAll('button')).find(el => el.innerText.includes('مسؤول الخزينة'));
    if (financeBtn) financeBtn.click();
  });
  await new Promise(r => setTimeout(r, 800));
  await capture(page, 6);

  // Audit Labs & IT
  await page.evaluate(() => {
    const itBtn = Array.from(document.querySelectorAll('button')).find(el => el.innerText.includes('مهندس المعامل'));
    if (itBtn) itBtn.click();
  });
  await new Promise(r => setTimeout(r, 800));
  await capture(page, 6);

  // Audit Youth Care
  await page.evaluate(() => {
    const youthBtn = Array.from(document.querySelectorAll('button')).find(el => el.innerText.includes('رعاية الشباب'));
    if (youthBtn) youthBtn.click();
  });
  await new Promise(r => setTimeout(r, 800));
  await capture(page, 6);

  // Audit HR
  await page.evaluate(() => {
    const hrBtn = Array.from(document.querySelectorAll('button')).find(el => el.innerText.includes('شؤون العاملين والموارد'));
    if (hrBtn) hrBtn.click();
  });
  await new Promise(r => setTimeout(r, 800));
  await capture(page, 6);

  // ==========================================
  // SCENE 8: ADMIN ERP PANEL
  // ==========================================
  console.log('🎬 Scene 8: Dean & Admin Central ERP Panel...');
  await page.evaluate(() => {
    const homeBtn = Array.from(document.querySelectorAll('button, a')).find(el => el.innerText.includes('العودة للرئيسية'));
    if (homeBtn) homeBtn.click();
  });
  await new Promise(r => setTimeout(r, 600));

  // Open Auth modal -> Admin fast login
  await page.evaluate(() => {
    const loginBtn = Array.from(document.querySelectorAll('button')).find(el => el.innerText.includes('دخول') || el.innerText.includes('تسجيل الدخول'));
    if (loginBtn) loginBtn.click();
  });
  await new Promise(r => setTimeout(r, 500));

  await page.evaluate(() => {
    const adminBtn = Array.from(document.querySelectorAll('button')).find(el => el.innerText.includes('إدارة المعهد (ERP Admin)'));
    if (adminBtn) adminBtn.click();
  });
  await new Promise(r => setTimeout(r, 1000));
  await capture(page, 8); // Admin ERP Overview

  // ==========================================
  // SCENE 9: INDE000X.HTML MONOLITHIC PARITY
  // ==========================================
  console.log('🎬 Scene 9: Monolithic Distribution (inde000x.html)...');
  await page.goto('http://127.0.0.1:5173/inde000x.html', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 800));
  await capture(page, 8);

  // Switch to student portal in inde000x.html
  await page.evaluate(() => {
    if (typeof switchSystemRole === 'function') switchSystemRole('student');
  });
  await new Promise(r => setTimeout(r, 600));
  await capture(page, 6);

  // Switch to attendance QR in inde000x.html
  await page.evaluate(() => {
    if (typeof switchSystemRole === 'function') switchSystemRole('attendance');
  });
  await new Promise(r => setTimeout(r, 600));
  await capture(page, 6);

  // Trigger RBAC in inde000x.html: quick login as doctor, then click finance
  await page.evaluate(() => {
    if (typeof quickFillLogin === 'function') quickFillLogin('doctor');
  });
  await new Promise(r => setTimeout(r, 600));
  await capture(page, 6);

  await page.evaluate(() => {
    if (typeof switchSystemRole === 'function') switchSystemRole('finance');
  });
  await new Promise(r => setTimeout(r, 800));
  await capture(page, 10); // Capture RBAC modal in inde000x.html!

  await browser.close();
  console.log(`✅ All ${frameIndex - 1} frames captured successfully!`);

  // ==========================================
  // COMPILE VIDEO WITH FFMPEG
  // ==========================================
  console.log('🎥 Encoding MP4 Video with FFmpeg...');
  const outputVideo = path.resolve('..', 'HTI_BNS_Full_System_Tour.mp4');

  // Remove existing output if present
  if (fs.existsSync(outputVideo)) {
    fs.unlinkSync(outputVideo);
  }

  const ffmpegCmd = `ffmpeg -y -framerate 12 -i "${FRAMES_DIR}\\frame_%04d.png" -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p "${outputVideo}"`;
  console.log('Running:', ffmpegCmd);
  execSync(ffmpegCmd, { stdio: 'inherit' });

  if (fs.existsSync(outputVideo)) {
    const stats = fs.statSync(outputVideo);
    console.log(`🎉 SUCCESS! Video generated at: ${outputVideo} (${(stats.size / 1024 / 1024).toFixed(2)} MB)`);
  } else {
    console.error('❌ Failed to generate video!');
  }
}

run().catch(err => {
  console.error('Execution Error:', err);
  process.exit(1);
});
