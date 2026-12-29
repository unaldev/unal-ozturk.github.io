// ─────────────────────────────────────────────────────────────
//  Everything you read on the site lives in this file.
//  Change the text here, save, and the page updates.
//  Wrap words in **double stars** to make them bold.
// ─────────────────────────────────────────────────────────────
import heroPhoto from './assets/unal-hero.webp'
import photo from './assets/unal.webp'
import myvid from './assets/myvid-ai.webp'
import flowhub from './assets/flowhub-crm.webp'
import hospital from './assets/hospital-management.webp'
import nexus from './assets/nexus-nft.webp'

export const site = {
  name: 'Ünal Öztürk',
  heroPhoto, // small round photo next to the greeting
  photo, //     large photo in the about section
  // Fill these in and the matching buttons and icons appear by themselves.
  email: '', //    e.g. 'you@example.com'
  linkedin: '', // e.g. 'https://www.linkedin.com/in/your-name'
  github: 'https://github.com/unal-ozturk',
  instagram: 'https://www.instagram.com/unalozturk.dev/',
}

export const nav = [
  { label: 'Ana Sayfa', href: '#ana-sayfa' },
  { label: 'Projeler', href: '#projeler' },
  { label: 'Süreç', href: '#surec' },
  { label: 'Hakkımda', href: '#hakkimda' },
  { label: 'İletişim', href: '#iletisim' },
]

export const hero = {
  hello: 'Merhaba',
  name: 'Ben Ünal,',
  role: 'frontend developer’ım.',
  intro:
    'Yıllarca çevirmen olarak diller arasında köprü kurdum. Şimdi ise tasarımla kullanıcı arasında kuruyorum: **modern**, **hızlı** ve **her ekrana uyumlu** web uygulamaları geliştiriyorum.',
  leftTag: 'Web Geliştirme',
  rightTag: 'Modern Arayüzler',
}

export const shortcuts = [
  { title: 'Projelerim', text: 'Projelerimi inceleyin, canlı demoları deneyin.', href: '#projeler', icon: 'work', color: 'sky' },
  { title: 'Hakkımda', text: 'Dil çevirmekten kod yazmaya uzanan hikâyem.', href: '#hakkimda', icon: 'about', color: 'butter' },
  { title: 'İletişim', text: 'Bir fikriniz ya da sorunuz mu var? Öyleyse konuşalım.', href: '#iletisim', icon: 'contact', color: 'mint' },
]

export const work = {
  title: 'Bazı projelerim',
  intro: 'Her birinin **canlı demosunu** deneyebilirsiniz. “Çalışıyorsa dokunma” derler, ben dayanamadım: **hepsini yeniliyorum.**',
  demoButton: 'Projeyi Gör',
  codeButton: 'Kodu Gör', // shows for every project that has a code address
  // badge is the small label on a project's picture. Delete the line to remove the label.
  projects: [
    {
      title: 'FlowHub CRM',
      tags: 'React, Redux Toolkit, ApexCharts',
      text: 'Beş kişilik bir ekiple geliştirdiğimiz, rol bazlı bir CRM. Ben Admin panelinde çalıştım; şirket hesapları, abonelikler ve müşteriler buradan yönetiliyor.',
      image: flowhub,
      imagePosition: 'left top',
      color: 'butter',
      demo: 'https://flowhub-crm.vercel.app/',
      code: 'https://github.com/unal-ozturk/flowhub-crm',
      badge: 'Yeni sürümü yolda',
    },
    {
      title: 'Nexus NFT',
      tags: 'React, Redux Toolkit, Tailwind CSS',
      text: 'Dijital eserleri keşfetmek, toplamak ve satışa sunmak için bir pazaryeri. Sayfa yönlendirmesini hazır kütüphane kullanmadan yazdım, stilleri tek merkezde topladım.',
      image: nexus,
      color: 'lilac',
      demo: 'https://nft-marketplace-indol-theta.vercel.app',
      code: 'https://github.com/unal-ozturk/nft-marketplace',
      badge: 'Yeni sürümü yolda',
    },
    {
      title: 'MyVid AI',
      tags: 'React, MediaPipe, FFmpeg',
      text: 'Tarayıcıda çalışan bir video analiz uygulaması. Nesneleri kare kare etiketleyin, yapay zekâ ile bulup takip edin, videoyu kesin ve Gemini’den sahne özeti alın.',
      image: myvid,
      color: 'mint',
      demo: 'https://myvid-ai.vercel.app',
      code: 'https://github.com/unal-ozturk/myvid-ai',
      badge: 'Yeni sürümü yolda',
    },
    {
      title: 'Hastane Yönetim Sistemi',
      tags: 'React, Tailwind CSS, Redux Toolkit',
      text: 'Sekreter, poliklinik doktoru ve acil doktoru için ayrı çalışma alanları sunan bir hastane sistemi. Hasta kayıtları, randevular, sıra takibi ve reçeteler tek yerde.',
      image: hospital,
      imagePosition: 'left top',
      color: 'sky',
      demo: 'https://hospital-management-tau-mauve.vercel.app',
      code: 'https://github.com/unal-ozturk/hospital-management',
      badge: 'Yeni sürümü yolda',
    },
  ],
  more: 'Daha fazlasını görmek ister misiniz?',
  moreButton: 'Hepsi GitHub’da',
}

export const quote = {
  text: 'Başka bir dile sahip olmak, ikinci bir ruha sahip olmaktır.',
  note: 'Bu, Şarlman’a atfedilen bir söz. Benim yeni dilim ise **TypeScript**.',
}

export const process = {
  title: 'Temiz kod, açık bir cümledir.',
  text: 'Çevirmenlik bana bir şeyi başka bir biçime aktarmadan önce tam olarak anlamayı öğretti. Arayüzleri de böyle geliştiriyorum: dikkatle okuyor, yapıyı buluyor, sade yazıyor ve benden sonra gelenin de kolayca anlamasını sağlıyorum.',
  button: 'Birlikte Çalışalım',
  steps: [
    { title: 'Kaynağı Okumak', color: 'peach', icon: 'read', text: 'Her proje anlamakla başlar: Kim kullanacak, ne yapmak istiyor, nerede zorlanabilir? Bir proje tanımı da en az bir metin kadar dikkatli okunmayı hak eder.' },
    { title: 'Yapıyı Kurmak', color: 'mint', icon: 'structure', text: 'Ayrıntıya girmeden önce sayfaları, kullanıcı rollerini ve verileri planlıyorum. Örneğin hastane ve CRM projelerimde her rolün kendi ekranları ve akışı var.' },
    { title: 'Bileşenlerle Geliştirmek', color: 'pink', icon: 'build', text: 'Küçük ve yeniden kullanılabilir React bileşenleri yazıyorum. Ortak verileri Redux Toolkit ile tek bir yerde tutuyorum, böylece uygulama büyüdükçe değişiklik yapmak da kolay oluyor.' },
    { title: 'Açıkça Anlatmak', color: 'sky', icon: 'explain', text: 'Projelerim, kurulum adımlarından mimariye kadar yazılı belgeleriyle birlikte gelir. Başka biri açıp anlayabiliyorsa iş tamamdır.' },
  ],
}

export const numbers = {
  title: 'Rakamlarla ben',
  text: 'Yeni bir kariyer, **dürüst** rakamlar. Hepsini **GitHub** profilimde görebilirsiniz.',
  items: [
    { value: 8, label: 'Herkese açık repo', color: 'peach' },
    { value: 4, label: 'Canlı React demosu', color: 'lilac' },
    { value: 15, suffix: '+', label: 'Kullandığım teknoloji', color: 'sky' },
    { value: 3, label: 'Ekran: telefon, tablet, bilgisayar', color: 'mint' },
    { value: 1, label: 'Piksel bile fark eder', color: 'pink' },
  ],
}

export const about = {
  title: 'Selam! İşte ben :)',
  badge: 'KONUŞALIM – MERHABA DEYİN – ',
  paragraphs: [
    'Ben Ünal. Profesyonel çevirmenlikten frontend geliştirmeye geçtim. Yıllarca kültürler arasında köprü kurduktan sonra, aynı yapısal düşünceyi şimdi ilk bakışta anlaşılan arayüzler geliştirmek için kullanıyorum.',
    'Modern CSS ve JavaScript ile başladığım bu yol, TypeScript ve React ile devam ediyor. Benim için temiz kod, bir fikri açıkça ifade etmenin başka bir yolu.',
  ],
  stackTitle: 'Yeteneklerim',
  // Available icons: react, javascript, typescript, html, css, tailwind, redux, node
  stack: [
    { name: 'React', icon: 'react', color: 'sky' },
    { name: 'JavaScript', icon: 'javascript', color: 'butter' },
    { name: 'TypeScript', icon: 'typescript', color: 'lilac' },
    { name: 'Node.js', icon: 'node', color: 'lime' },
    { name: 'HTML', icon: 'html', color: 'peach' },
    { name: 'CSS', icon: 'css', color: 'pink' },
    { name: 'Tailwind CSS', icon: 'tailwind', color: 'mint' },
    { name: 'Redux Toolkit', icon: 'redux', color: 'lilac' },
  ],
}

export const skills = {
  title: 'Neler yapabilirim?',
  text: '**Anlaşılır**, **kullanışlı** ve her ekranda düzgün çalışan web uygulamaları geliştiriyorum.',
  items: [
    { name: 'Mobil Uyumlu Siteler', color: 'butter' },
    { name: 'React Arayüzleri', color: 'sky' },
    { name: 'Redux ile State Yönetimi', color: 'pink' },
    { name: 'Kullanıcı Deneyimi', color: 'mint' },
    { name: 'Temiz ve Sürdürülebilir Kod', color: 'lilac' },
    { name: 'API Entegrasyonu', color: 'peach' },
    { name: 'Yapay Zekâ Entegrasyonu', color: 'lime' },
  ],
}

export const contact = {
  title: 'Projeniz hakkında konuşalım.',
  text: 'Aklınızda bir proje mi var ya da ekibinize bir frontend developer mı arıyorsunuz? Bir mesaj uzağınızdayım.',
  button: 'İletişime Geçin',
  handwritten: 'ya da sadece merhaba deyin!',
}
