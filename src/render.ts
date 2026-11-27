import { games, profiles, sites, software, type Project, type Site } from './data.ts';

const logo = `<span class="logo-gate" aria-hidden="true"><svg viewBox="0 0 40 28" width="40" height="28"><path d="M2 8h8M2 20h8M10 2h10a12 12 0 0 1 0 24H10z"/><path d="M32 14h6"/></svg></span>`;

const themeToggle = `<button type="button" class="theme-toggle" aria-label="Temayı değiştir">
  <svg class="icon-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
  <svg class="icon-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
</button>`;

function chip(site: Site): string {
    const tags = site.tags.map((tag) => `<span class="tag">#${tag}</span>`).join('');
    const lock = site.private ? '<span class="lock">giriş gerekli</span>' : '';
    return `<a class="chip" href="${site.href ?? `https://${site.host}/`}">
  <span class="chip-pins top" aria-hidden="true"></span>
  <span class="chip-body">
    <span class="chip-head">
      <img class="icon" src="${site.icon}" alt="" width="48" height="48" />
      <span class="chip-name">
        <span class="chip-id mono">${site.host}</span>
        <span class="chip-title">${site.title}</span>
      </span>
    </span>
    <span class="chip-summary">${site.summary}</span>
    <span class="chip-meta mono">${tags}${lock}</span>
  </span>
  <span class="chip-pins bottom" aria-hidden="true"></span>
</a>`;
}

function row(project: Project): string {
    return `<li><a href="${project.url}">
  <img class="icon" src="${project.icon}" alt="" width="32" height="32" loading="lazy" />
  <span class="row-name">${project.name}</span>
  <span class="row-summary">${project.summary}</span>
  <span class="row-source mono">${project.source} ↗</span>
</a></li>`;
}

function listing(command: string, projects: Project[]): string {
    return `<section class="listing">
  <h2 class="section-label mono"><span>${command}</span><span class="count">${projects.length} proje</span></h2>
  <ul class="rows">${projects.map(row).join('')}</ul>
</section>`;
}

function header(links: { label: string; url: string }[], navLabel: string): string {
    const nav = links.map((link) => `<a href="${link.url}">${link.label}</a>`).join('');
    return `<header class="site-header">
  <a class="logo" href="/" aria-label="zerohidz ana sayfa">${logo}<span class="logo-text">zerohidz</span></a>
  <div class="header-right"><nav class="site-nav" aria-label="${navLabel}">${nav}</nav>${themeToggle}</div>
</header>`;
}

function footer(): string {
    return `<footer class="site-footer"><span class="mono">$ exit 0</span><span>© ${new Date().getFullYear()} zerohidz</span></footer>`;
}

export function renderHome(): string {
    return `<div class="shell">
${header(profiles, 'Profiller')}
<main>
  <section class="hero">
    <p class="prompt mono"><span class="ps1">zerohidz@home</span>:<span class="cwd">~</span>$ whoami</p>
    <h1>Selamunaleyküm! Ben <span class="hl">zerohidz</span>.</h1>
    <p class="lede">Bilgisayar mühendisiyim. Yaptığım uygulama ve oyunlar aşağıda, yazılarım <a href="https://blog.zerohidz.com/">blogda</a>.</p>
    <p class="bits mono" aria-hidden="true">0x7A 0x65 0x72 0x6F 0x68 0x69 0x64 0x7A</p>
  </section>
  <section>
    <h2 class="section-label mono"><span>$ ls *.zerohidz.com</span><span class="count">${sites.length} adres</span></h2>
    <div class="chips">${sites.map(chip).join('')}</div>
  </section>
  ${listing('$ ls oyunlar/', games)}
  ${listing('$ ls projeler/', software)}
</main>
${footer()}
</div>`;
}

const repoUrl = 'https://github.com/Zerohidz/local-youtube-history';
const zipUrl = `${repoUrl}/archive/refs/heads/main.zip`;

const features = [
    ['Kaydetme', 'Video oynarken her 5 saniyede bir nerede olduğunu kaydeder. Reklamlar sayılmaz.'],
    ['Devam etme', 'Videoyu tekrar açtığında kaydedilen yere sarar.'],
    ['Biten videolar', 'Videoyu bitirdiğinde kaydı silinir.'],
    ['Eski kayıtlar', '90 günden eski kayıtlar silinir.'],
];

const steps = [
    `<a href="${zipUrl}">ZIP dosyasını indir</a> ve bir klasöre aç.`,
    '<code>chrome://extensions</code> sayfasını aç, <strong>Geliştirici modu</strong>nu etkinleştir.',
    '<strong>Paketlenmemiş öğe yükle</strong> düğmesine bas ve indirdiğin klasörün içindeki <code>extension</code> klasörünü seç.',
];

export function renderYoutubeResume(): string {
    const cards = features
        .map(([title, text]) => `<li class="feature"><h3>${title}</h3><p>${text}</p></li>`)
        .join('');
    const stepItems = steps.map((step) => `<li>${step}</li>`).join('');

    return `<div class="shell">
${header([{ label: 'github', url: repoUrl }], 'Bağlantılar')}
<main>
  <section class="hero">
    <p class="prompt mono"><span class="ps1">zerohidz@home</span>:<span class="cwd">~</span>$ ./youtube-resume</p>
    <h1><span class="hl">YouTube</span> Resume</h1>
    <p class="lede">YouTube videolarını kaldığın yerden açan bir tarayıcı eklentisi. Hesap istemez, kayıtlar sadece kendi tarayıcında durur.</p>
    <p class="cta"><a class="button" href="#kurulum">Kur</a><a class="button ghost" href="${repoUrl}">Kaynak kod ↗</a></p>
  </section>
  <section class="player" aria-hidden="true">
    <div class="player-screen"><img src="/local-youtube-history.svg" alt="" width="96" height="96" /></div>
    <div class="player-bar">
      <span class="mono">14:32 / 21:07</span>
      <span class="track"><span class="fill"></span><span class="knob"></span></span>
      <span class="mono resume-note">kaldığın yer</span>
    </div>
  </section>
  <section class="listing">
    <h2 class="section-label mono"><span>$ cat ozellikler.md</span></h2>
    <ul class="features">${cards}</ul>
  </section>
  <section class="listing">
    <h2 class="section-label mono"><span>$ cat gizlilik.md</span></h2>
    <div class="prose-block">
      <p>Kayıtlar tarayıcının yerel depolamasında durur, hiçbir sunucuya gitmez. Bu yüzden başka bir tarayıcıda ya da cihazda görünmez.</p>
      <p>İstediği izinler: <code>storage</code>, <code>alarms</code> ve <code>youtube.com</code>. Kodu <a href="${repoUrl}">GitHub'da</a>.</p>
    </div>
  </section>
  <section class="listing" id="kurulum">
    <h2 class="section-label mono"><span>$ cat kurulum.md</span></h2>
    <ol class="steps">${stepItems}</ol>
    <p class="note">Chromium tabanlı tarayıcılarda çalışır. Mağazada olmadığı için yeni sürümü elle indirmen gerekir.</p>
  </section>
  <p class="disclaimer mono">Bu proje YouTube ya da Google ile bağlantılı değildir.</p>
</main>
${footer()}
</div>`;
}

const kalenderApp = 'https://kalender.zerohidz.com/';
const kalenderApk = 'https://kalender.zerohidz.com/indir/kalender.apk';
const kalenderPrivacy = '/kalender/gizlilik/';
const kalenderContact = 'https://github.com/Zerohidz/Zerohidz.github.io/issues';

const kalenderFeatures = [
    ['Takvim ve görevler bir arada', 'Etkinlikler, görevler, tekrarlar, hatırlatıcılar ve ana ekran widget’ları tek uygulamada.'],
    ['Her şeye renk', 'Her etkinliğe ve her göreve ayrı renk verebilirsin; telefonda da web’de de aynı görünür.'],
    ['Ertelemeye sınır', 'Bir görevin son tarihi en fazla 2 kez ileri alınabilir. Görevde “Ertelendi 1/2” yazar, hak bitince uygulama nedenini söyler.'],
    ['Telefon ve web eş', 'Uygulama açıkken değişiklikler birkaç saniyede gelir; kapalıyken arka planda eşitlenir.'],
    ['Google Takvim’den taşı', 'Tek düğmeyle Google Takvim’deki takvimlerini, renklerini, tekrarlarını ve Google Görevler’ini kopyalar. Google’daki verine dokunmaz, yalnız okur.'],
    ['Reklam yok', 'Verilerin benim sunucumda durur; satılmaz, reklam ya da başka bir amaçla kullanılmaz.'],
];

const kalenderSteps = [
    `Telefonda <a href="${kalenderApk}">Kalender’i indir</a> ve kur. Android “bilinmeyen kaynak” izni isterse ver.`,
    'Uygulamayı aç; hesabın varsa giriş yap, yoksa <strong>Hesap oluştur</strong> ile kullanıcı adı ve parola seç.',
    'İstersen <strong>Google Takvim’den taşı</strong> ile eski takvimini getir.',
    'Bildirim ve “Alarmlar ve hatırlatıcılar” izinlerini ver ki hatırlatıcılar çalsın.',
];

export function renderKalender(): string {
    const cards = kalenderFeatures
        .map(([title, text]) => `<li class="feature"><h3>${title}</h3><p>${text}</p></li>`)
        .join('');
    const stepItems = kalenderSteps.map((step) => `<li>${step}</li>`).join('');

    return `<div class="shell">
${header([{ label: 'uygulama', url: kalenderApp }, { label: 'gizlilik', url: kalenderPrivacy }], 'Bağlantılar')}
<main>
  <section class="hero">
    <p class="prompt mono"><span class="ps1">zerohidz@home</span>:<span class="cwd">~</span>$ ./kalender</p>
    <h1><span class="hl">Kalender</span></h1>
    <p class="lede">Google Takvim’in yerine kendi sunucumda çalışan takvim ve görev uygulaması. Telefonda tek uygulama, web’de aynısı.</p>
    <p class="cta"><a class="button" href="${kalenderApk}">Android uygulamasını indir</a><a class="button ghost" href="${kalenderApp}">Web’de aç ↗</a></p>
  </section>
  <section class="listing">
    <h2 class="section-label mono"><span>$ cat ozellikler.md</span></h2>
    <ul class="features">${cards}</ul>
  </section>
  <section class="listing" id="baslangic">
    <h2 class="section-label mono"><span>$ cat baslangic.md</span></h2>
    <ol class="steps">${stepItems}</ol>
    <p class="note">Uygulama mağazada değil, buradan indiriliyor. Yeni sürüm çıkınca uygulamanın içinde “Yeni sürüm hazır” yazar.</p>
  </section>
  <section class="listing">
    <h2 class="section-label mono"><span>$ cat gizlilik.md</span></h2>
    <div class="prose-block">
      <p>Takvimlerin ve görevlerin Kalender’in sunucusunda, yalnız senin hesabında durur. Google Takvim’den taşıma yaparsan Google verilerin yalnız okunur, senin hesabına kopyalanır ve iş bitince Google erişimi bırakılır.</p>
      <p>Ayrıntılar <a href="${kalenderPrivacy}">gizlilik politikasında</a>. Soru için <a href="${kalenderContact}">GitHub’da</a> yazabilirsin.</p>
    </div>
  </section>
  <p class="disclaimer mono">Kalender, açık kaynak Calendar CE (AGPL-3.0) üzerine kurulu. Google ile bağlantılı değildir.</p>
</main>
${footer()}
</div>`;
}

export function renderKalenderGizlilik(): string {
    return `<div class="shell">
${header([{ label: 'kalender', url: '/kalender/' }, { label: 'uygulama', url: kalenderApp }], 'Bağlantılar')}
<main>
  <section class="hero">
    <p class="prompt mono"><span class="ps1">zerohidz@home</span>:<span class="cwd">~/kalender</span>$ cat gizlilik.md</p>
    <h1><span class="hl">Kalender</span> gizlilik politikası</h1>
    <p class="lede">Son güncelleme: 27 Kasım 2026. Bu sayfa Kalender uygulamasının (kalender.zerohidz.com ve Android uygulaması) hangi verileri nasıl kullandığını anlatır.</p>
  </section>
  <section class="listing">
    <h2 class="section-label mono"><span>$ cat hesap.md</span></h2>
    <div class="prose-block">
      <p><strong>Ne saklanır:</strong> kullanıcı adın, parolan (sunucuda geri çevrilemez biçimde, özetlenmiş olarak) ve Kalender’e eklediğin takvimler, etkinlikler ve görevler.</p>
      <p><strong>Nerede:</strong> zerohidz’in kendi işlettiği sunucuda (dav.zerohidz.com). Veriler başka bir şirkete ya da kişiye verilmez, satılmaz, reklam için kullanılmaz.</p>
      <p><strong>Ne kadar süre:</strong> sen silene kadar. Bir takvimi ya da görevi uygulamadan silebilirsin. Hesabının tamamen silinmesini istersen <a href="${kalenderContact}">GitHub’da</a> yaz; hesap ve içindeki her şey silinir.</p>
      <p><strong>Cihazında:</strong> uygulama, çevrimdışı da çalışabilmek için takvimlerinin bir kopyasını ve parolanı (Android’de şifreli olarak) cihazında tutar.</p>
    </div>
  </section>
  <section class="listing">
    <h2 class="section-label mono"><span>$ cat google.md</span></h2>
    <div class="prose-block">
      <p>Bu bölüm yalnız <strong>Google Takvim’den taşı</strong> özelliğini kullanırsan geçerlidir.</p>
      <p><strong>Hangi Google verilerine erişilir:</strong> senin izninle, salt okunur olarak Google Takvim’deki takvim listen, etkinliklerin (başlık, zaman, yer, açıklama, renk, tekrar kuralı, hatırlatıcılar) ve Google Görevler’deki görev listelerin ile görevlerin (başlık, notlar, son tarih, tamamlanma durumu). İstenen izinler: <code>calendar.readonly</code> ve <code>tasks.readonly</code>.</p>
      <p><strong>Ne için kullanılır:</strong> yalnız bu verileri senin Kalender hesabına kopyalamak için. Katılımcı listeleri ve davet bilgileri kopyalanmaz.</p>
      <p><strong>Nasıl saklanır:</strong> kopyalanan takvimler ve görevler, yukarıda anlatıldığı gibi Kalender hesabında durur. Google’ın verdiği erişim anahtarı yalnız taşıma süresince sunucunun belleğinde tutulur, diske yazılmaz ve taşıma bitince Google’a geri verilerek iptal edilir. Google’daki verilerin değiştirilmez ya da silinmez.</p>
      <p><strong>Paylaşım:</strong> Google’dan alınan veriler kimseyle paylaşılmaz, satılmaz, reklam için ya da yapay zekâ modeli eğitmek için kullanılmaz ve hiçbir insan tarafından okunmaz (sen istersen ve hata ayıklamak için gerekirse dışında).</p>
      <p>Kalender’in Google API’lerinden aldığı bilgileri kullanması ve başka bir uygulamaya aktarması, Sınırlı Kullanım (Limited Use) şartları dahil <a href="https://developers.google.com/terms/api-services-user-data-policy">Google API Hizmetleri Kullanıcı Verileri Politikası</a>’na uyar.</p>
      <p>Erişimi istediğin zaman <a href="https://myaccount.google.com/permissions">Google hesabının izinler sayfasından</a> da kaldırabilirsin.</p>
    </div>
  </section>
  <section class="listing" lang="en">
    <h2 class="section-label mono"><span>$ cat privacy.en.md</span></h2>
    <div class="prose-block">
      <p><strong>Summary in English.</strong> Kalender is a calendar and task app run by zerohidz on a self-operated server (dav.zerohidz.com). Your account data (username, hashed password, calendars, events, tasks) is stored only there, is never sold or shared, and is kept until you delete it; open an issue on <a href="${kalenderContact}">GitHub</a> to have your account deleted.</p>
      <p><strong>Google user data.</strong> Only if you use “Import from Google Calendar”, Kalender requests read-only access (<code>calendar.readonly</code>, <code>tasks.readonly</code>) to your calendar list, events and Google Tasks, solely to copy them into your own Kalender account. The access token is held in server memory only for the duration of the import, never written to disk, and revoked when the import finishes. Google data is not shared with third parties, not sold, not used for advertising or to train AI models, and not read by humans except with your consent or for debugging at your request.</p>
      <p>Kalender’s use and transfer to any other app of information received from Google APIs will adhere to the <a href="https://developers.google.com/terms/api-services-user-data-policy">Google API Services User Data Policy</a>, including the Limited Use requirements.</p>
    </div>
  </section>
  <section class="listing">
    <h2 class="section-label mono"><span>$ cat iletisim.md</span></h2>
    <div class="prose-block">
      <p>Kalender’i zerohidz (bireysel geliştirici) işletiyor. Soru, düzeltme ya da silme isteği için <a href="${kalenderContact}">GitHub’da</a> yazabilirsin. Bu politika değişirse bu sayfa güncellenir ve üstteki tarih değişir.</p>
    </div>
  </section>
</main>
${footer()}
</div>`;
}
