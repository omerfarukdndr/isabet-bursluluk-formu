(function () {
  'use strict';

  const OFFLINE_MODE = Boolean(window.__ISABET_OFFLINE__);
  const CONFIG = window.__ISABET_CONFIG__ || {};

  const CAMPUSES = [
    { key: 'ozsever', label: 'Özsever Kampüsü', prefix: 'OZSV27', domain: 'https://', defaultPlace: 'Özsever Kampüsü' },
    { key: 'mahmudiye', label: 'Mahmudiye Kampüsü', prefix: 'MAHM27', domain: 'https://', defaultPlace: 'Mahmudiye Kampüsü' }
  ];

  const SCHOLARSHIP_FIELDS = [
    { key: 'student_first_name', step: 'Öğrenci', label: 'Öğrencinin adı', locked: true, defaultEnabled: true, defaultRequired: true },
    { key: 'student_last_name', step: 'Öğrenci', label: 'Öğrencinin soyadı', locked: true, defaultEnabled: true, defaultRequired: true },
    { key: 'tc', step: 'Öğrenci', label: 'T.C. kimlik no', locked: true, defaultEnabled: true, defaultRequired: true },
    { key: 'birth_date', step: 'Öğrenci', label: 'Doğum tarihi', locked: true, defaultEnabled: true, defaultRequired: true },
    { key: 'gender', step: 'Öğrenci', label: 'Cinsiyet', locked: false, defaultEnabled: true, defaultRequired: true },
    { key: 'current_grade', step: 'Öğrenci', label: 'Şu an okuduğu sınıf', locked: false, defaultEnabled: true, defaultRequired: true },
    { key: 'applied_grade', step: 'Öğrenci', label: 'Başvurduğu sınıf', locked: true, defaultEnabled: true, defaultRequired: true },
    { key: 'school_name', step: 'Öğrenci', label: 'Okuduğu okul', locked: false, defaultEnabled: true, defaultRequired: true },
    { key: 'school_type', step: 'Öğrenci', label: 'Okul türü', locked: false, defaultEnabled: true, defaultRequired: false },
    { key: 'city', step: 'Öğrenci', label: 'İl', locked: false, defaultEnabled: true, defaultRequired: false },
    { key: 'district', step: 'Öğrenci', label: 'İlçe', locked: false, defaultEnabled: true, defaultRequired: false },
    { key: 'neighborhood', step: 'Öğrenci', label: 'Semt / mahalle', locked: false, defaultEnabled: false, defaultRequired: false },
    { key: 'parent_name', step: 'Veli', label: 'Velinin adı soyadı', locked: true, defaultEnabled: true, defaultRequired: true },
    { key: 'parent_relation', step: 'Veli', label: 'Yakınlık', locked: false, defaultEnabled: true, defaultRequired: true },
    { key: 'parent_phone', step: 'Veli', label: 'Cep telefonu', locked: true, defaultEnabled: true, defaultRequired: true },
    { key: 'parent_email', step: 'Veli', label: 'E-posta', locked: false, defaultEnabled: true, defaultRequired: false },
    { key: 'parent_phone2', step: 'Veli', label: 'İkinci telefon', locked: false, defaultEnabled: false, defaultRequired: false },
    { key: 'heard_from', step: 'Onaylar', label: 'Bizi nereden duydunuz?', locked: false, defaultEnabled: true, defaultRequired: false }
  ];

  const SMS_VARIABLES = [
    { key: '{veli_adi}', label: 'Veli Adı' },
    { key: '{ogrenci_adi}', label: 'Öğrenci Adı' },
    { key: '{aday_no}', label: 'Aday No' },
    { key: '{sinav_tarihi}', label: 'Sınav Tarihi' },
    { key: '{oturum}', label: 'Oturum' },
    { key: '{salon}', label: 'Salon' },
    { key: '{sira_no}', label: 'Sıra No' },
    { key: '{belge_linki}', label: 'Belge Linki' },
    { key: '{okul_adi}', label: 'Okul Adı' }
  ];

  const GRADE_PRESETS = {
    ilkokul: [
      { key: '1', label: '1. Sınıf' },
      { key: '2', label: '2. Sınıf' },
      { key: '3', label: '3. Sınıf' },
      { key: '4', label: '4. Sınıf' }
    ],
    ortaokul_gecis: [
      { key: '4', label: '4. Sınıf' },
      { key: '5', label: '5. Sınıf' },
      { key: '6', label: '6. Sınıf' },
      { key: '7', label: '7. Sınıf' }
    ],
    ilk_orta: [
      { key: '1', label: '1. Sınıf' },
      { key: '2', label: '2. Sınıf' },
      { key: '3', label: '3. Sınıf' },
      { key: '4', label: '4. Sınıf' },
      { key: '5', label: '5. Sınıf' },
      { key: '6', label: '6. Sınıf' },
      { key: '7', label: '7. Sınıf' },
      { key: '8', label: '8. Sınıf' }
    ],
    lise_dahil: [
      { key: '4', label: '4. Sınıf' },
      { key: '5', label: '5. Sınıf' },
      { key: '6', label: '6. Sınıf' },
      { key: '7', label: '7. Sınıf' },
      { key: '8', label: '8. Sınıf' },
      { key: '9', label: '9. Sınıf' },
      { key: '10', label: '10. Sınıf' },
      { key: '11', label: '11. Sınıf' }
    ]
  };

  const STEPS = [
    { id: 'general', title: 'Kampüs ve Sınav Takvimi', short: 'Kampüs & Takvim' },
    { id: 'sessions', title: 'Sınıflar, Oturumlar ve Salonlar', short: 'Sınıf & Oturum' },
    { id: 'form', title: 'Başvuru Formu ve Onaylar', short: 'Form & Onaylar' },
    { id: 'ticket', title: 'Giriş Belgesi, SMS ve E-posta', short: 'Belge & Bildirim' },
    { id: 'tiers', title: 'Burs Dilimleri, Puanlama ve Randevu', short: 'Burs & Puanlama' },
    { id: 'optic', title: 'Optik Form, Dersler ve Okuyucu', short: 'Optik & Dersler' },
    { id: 'webpage', title: 'Web Sayfası Metinleri ve Gönderim', short: 'Web & Gönderim' }
  ];

  function createDefaultState(campusKey) {
    const campus = CAMPUSES.find(c => c.key === campusKey) || CAMPUSES[0];
    const fieldConfig = {};
    SCHOLARSHIP_FIELDS.forEach(f => {
      fieldConfig[f.key] = { enabled: f.defaultEnabled, required: f.defaultRequired, label: f.label };
    });

    return {
      meta: {
        campus_key: campus.key,
        campus_label: campus.label,
        domain: campus.domain,
        contact_person: '',
        contact_phone: '',
        contact_email: ''
      },
      general: {
        name: '2027 Bursluluk ve Okula Kabul Sınavı',
        slogan: 'Başarıyı ödüllendiren, geleceğe yön veren eğitim',
        candidate_prefix: campus.prefix,
        applications_open_at: '',
        applications_close_at: '',
        results_at: ''
      },
      grades: GRADE_PRESETS.ortaokul_gecis.map(g => ({ ...g })),
      sessions: [
        {
          campus: campus.defaultPlace,
          starts_at: '',
          entry_at: '',
          capacity: 250,
          grade_keys: [],
          is_active: true
        }
      ],
      rooms: {
        auto_assign_seats: true,
        items: [
          { name: 'Salon 1', capacity: 24, gender: '', grade_keys: [] }
        ]
      },
      form_config: {
        intro_text: 'Bursluluk sınavı başvurusu için öğrenci ve veli bilgilerini eksiksiz doldurunuz.',
        email_required: false,
        allow_update: false,
        fields: fieldConfig,
        school_types: ['Devlet okulu', 'Özel okul', 'Okulumuz öğrencisi'],
        heard_from: ['Sosyal medya', 'Arama motoru', 'Arkadaş / akraba', 'Okul ziyareti', 'Afiş / broşür', 'Diğer'],
        consents: [
          { key: 'kvkk', label: 'KVKK aydınlatma metnini okudum.', url: '', required: true, marketing: false },
          { key: 'terms', label: 'Sınav ve burs koşullarını okudum, kabul ediyorum.', url: '', required: true, marketing: false },
          { key: 'guardian', label: 'Öğrencinin velisi/vasisi olduğumu ve başvuruya muvafakat verdiğimi beyan ederim.', url: '', required: true, marketing: false },
          { key: 'marketing', label: 'Okulun kampanya ve duyurularını SMS ve e-posta ile almak istiyorum.', url: '', required: false, marketing: true },
          { key: 'media', label: 'Sınav günü çekilen fotoğraf ve videolarda öğrencinin yer almasına izin veriyorum.', url: '', required: false, marketing: false }
        ]
      },
      ticket_config: {
        title: 'Sınava Giriş Belgesi',
        contact_phone: '',
        address: '',
        map_url: '',
        bring_items: ['Bu belge (çıktı ya da telefonda)', 'Kurşun kalem ve silgi', 'Fotoğraflı kimlik belgesi'],
        notes: 'Öğrencilerin sınav saatinden en az 20 dakika önce okul bahçesinde hazır bulunmaları rica olunur.'
      },
      notifications: {
        send_email: true,
        send_sms: true,
        sms_body: 'Sayın {veli_adi}, {ogrenci_adi} için bursluluk başvurunuz alındı. Aday no: {aday_no}. Sınav: {sinav_tarihi} {oturum}. Belgeniz: {belge_linki}',
        notify_emails: [],
        documents_note: ''
      },
      tiers: [
        { name: 'Tam burs', rate: 100, default_quota: 3, min_score: '', quota: {} },
        { name: '%75 burs', rate: 75, default_quota: 7, min_score: '', quota: {} },
        { name: '%50 burs', rate: 50, default_quota: 15, min_score: '', quota: {} },
        { name: '%25 burs', rate: 25, default_quota: 25, min_score: '', quota: {} },
        { name: '%10 burs', rate: 10, default_quota: 40, min_score: '', quota: {} }
      ],
      result_config: {
        wrong_per_right: 0,
        scale: 'percent',
        cancelled: 'correct',
        tie_break_younger: true,
        show_score: true,
        show_rank: true,
        applies_to: 'Eğitim ücreti',
        academic_year: '2027-2028',
        enrollment_deadline: '',
        conditions: 'Kazanılan burs oranı yalnızca ilgili eğitim-öğretim yılı eğitim ücreti için geçerlidir; yemek, servis ve kırtasiye ücretlerini kapsamaz.',
        award_text: 'Tebrikler! Bursluluk sınavında burs kazandınız.',
        no_award_text: 'Bu sınavda burs dilimine giremediniz. Katılımınız için teşekkür ederiz; okulumuzu tanımanız için sizi görüşmeye bekliyoruz.',
        absent_text: 'Aday sınava katılmadığı için sonuç oluşmadı.',
        notify_sms: true,
        notify_email: true
      },
      appointment_config: {
        enabled: true,
        audience: 'awarded',
        title: 'Kayıt görüşmesi',
        description: 'Görüşme yaklaşık 30 dakika sürer; öğrencinin son karnesini getirmeniz rica olunur.',
        close_hours: 2,
        allow_cancel: true
      },
      optic_config: {
        choices: 4,
        booklet_types: ['A', 'B'],
        instructions: 'Cevaplarınızı kurşun kalemle, yuvarlağı tamamen doldurarak işaretleyiniz.',
        default_subjects: [
          { name: 'Türkçe', questions: 20, weight: 1 },
          { name: 'Matematik', questions: 20, weight: 1 },
          { name: 'Fen Bilimleri', questions: 20, weight: 1 },
          { name: 'Sosyal Bilgiler', questions: 20, weight: 1 }
        ],
        per_grade_enabled: false,
        grades: {},
        reader: {
          mode: 'center_setup',
          kind: 'fixed',
          no_start: 1,
          no_length: 4,
          booklet_start: 5,
          answers_start: 6,
          no_col: 1,
          booklet_col: 2,
          answers_col: 3,
          answers_spread: false,
          double_marks: '?',
          double_as_wrong: true,
          notes: ''
        }
      },
      web_page: {
        meta_title: campus.label.replace(' Kampüsü', '') + ' Bursluluk Sınavı Başvurusu | İsabet Okulları',
        meta_description: campus.label + ' bursluluk ve okula kabul sınavı başvuruları başladı. Başarı bursları ve sınav takvimi hakkında bilgi alıp hemen başvurun.',
        hero_title: 'Bursluluk ve Okula Kabul Sınavı',
        hero_subtitle: campus.label + ' — Başarıyı Ödüllendiriyoruz',
        hero_description: 'Öğrencilerimizin akademik düzeyini objektif biçimde değerlendiren bursluluk sınavımızla %100’e varan başarı bursu fırsatlarından yararlanın. Kontenjanlar dolmadan çevrimiçi başvurunuzu hemen tamamlayın.',
        eligibility_text: 'Bursluluk sınavımıza belirtilen sınıf düzeylerindeki tüm öğrenciler ücretsiz olarak katılabilir. Değerlendirme sonuçları sınıf düzeyine göre ayrı ayrı sıralanır ve her öğrenci kendi akademik düzeyinde değerlendirilir.',
        conditions_text: 'Başvuru sürecinin sağlıklı ilerleyebilmesi için formun eksiksiz doldurulması, veli cep telefonu bilgilerinin doğru girilmesi ve öğrencinin sınav günü fotoğraflı kimlik belgesiyle beraber giriş belgesinde yazılı saatte okulda hazır bulunması gerekmektedir.',
        faq: [
          { question: 'Bursluluk sınavına kimler başvurabilir?', answer: 'Belirlenen sınıf düzeylerinde eğitimine devam eden tüm öğrencilerimiz sınava ücretsiz başvurabilir.' },
          { question: 'Sınav başvurusu ücretli midir?', answer: 'Hayır, İsabet Okulları Bursluluk ve Kabul Sınavı başvuruları tamamen ücretsizdir.' },
          { question: 'Sınav günü yanımızda neler getirmeliyiz?', answer: 'Sınava giriş belgesi (çıktı veya telefon ekranı), kurşun kalem, silgi ve öğrencinin fotoğraflı kimlik belgesi getirilmelidir.' },
          { question: 'Burs oranları hangi kalemde geçerlidir?', answer: 'Kazanılan burs oranı ilgili eğitim-öğretim yılı eğitim ücreti üzerinden uygulanır.' },
          { question: 'Sınav sonuçları ne zaman ve nasıl açıklanır?', answer: 'Sonuçlar ilan edilen tarihte T.C. kimlik numarası ve aday numarası ile web sitemiz üzerinden sorgulanabilir; velilere SMS ile de bilgi verilir.' }
        ]
      }
    };
  }

  function getUrlParams() {
    return new URLSearchParams(window.location.search);
  }

  function storageKey(campusKey) {
    return 'isabet_bursluluk_v1_' + campusKey;
  }

  function deepMerge(target, source) {
    if (!source || typeof source !== 'object') return target;
    const out = Array.isArray(target) ? [...target] : { ...target };
    for (const k of Object.keys(source)) {
      if (source[k] && typeof source[k] === 'object' && !Array.isArray(source[k]) && target[k] && typeof target[k] === 'object' && !Array.isArray(target[k])) {
        out[k] = deepMerge(target[k], source[k]);
      } else {
        out[k] = source[k];
      }
    }
    return out;
  }

  let activeStep = 0;
  const params = getUrlParams();
  const rawCampusParam = params.get('kampus');
  const mappedCampusParam = rawCampusParam === 'mehmet_ozsever' ? 'ozsever' : rawCampusParam;
  const initialCampus = CAMPUSES.some(c => c.key === mappedCampusParam) ? mappedCampusParam : 'ozsever';
  const memoryStore = Object.create(null);

  function safeGetItem(k) {
    try {
      return window.localStorage.getItem(k);
    } catch (_) {
      return Object.prototype.hasOwnProperty.call(memoryStore, k) ? memoryStore[k] : null;
    }
  }

  function safeSetItem(k, v) {
    memoryStore[k] = v;
    try {
      window.localStorage.setItem(k, v);
    } catch (_) {}
  }

  function safeRemoveItem(k) {
    delete memoryStore[k];
    try {
      window.localStorage.removeItem(k);
    } catch (_) {}
  }

  let state = loadState(initialCampus);

  function loadState(campusKey) {
    const def = createDefaultState(campusKey);
    try {
      const raw = safeGetItem(storageKey(campusKey));
      if (!raw) return def;
      return deepMerge(def, JSON.parse(raw));
    } catch (_) {
      return def;
    }
  }

  function persistDraft() {
    try {
      safeSetItem(storageKey(state.meta.campus_key), JSON.stringify(state));
      const badge = document.getElementById('draftBadge');
      if (badge) {
        badge.textContent = 'Taslak kaydedildi (' + new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }) + ')';
      }
    } catch (_) {}
  }

  function switchCampus(newKey) {
    persistDraft();
    state = loadState(newKey);
    renderAll();
    showToast(state.meta.campus_label + ' taslağı yüklendi.', 'ok');
  }

  function showToast(msg, tone) {
    const stack = document.getElementById('toastStack');
    if (!stack) return;
    const el = document.createElement('div');
    el.className = 'toast' + (tone ? ' is-' + tone : '');
    el.textContent = msg;
    stack.appendChild(el);
    setTimeout(() => el.remove(), 3800);
  }

  function esc(val) {
    return String(val == null ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function validateState() {
    const errors = [];
    const stepIssues = new Set();

    if (!state.meta.contact_person.trim()) {
      errors.push('Adım 1: Formu dolduran yetkili adı girilmelidir.');
      stepIssues.add(0);
    }
    if (!state.meta.contact_phone.trim()) {
      errors.push('Adım 1: Yetkili iletişim telefonu girilmelidir.');
      stepIssues.add(0);
    }
    if (!state.general.name.trim()) {
      errors.push('Adım 1: Sınav adı boş bırakılamaz.');
      stepIssues.add(0);
    }
    if (!state.general.applications_open_at || !state.general.applications_close_at || !state.general.results_at) {
      errors.push('Adım 1: Başvuru açılış, son başvuru ve sonuç açıklama tarihleri girilmelidir.');
      stepIssues.add(0);
    } else {
      const tOpen = new Date(state.general.applications_open_at).getTime();
      const tClose = new Date(state.general.applications_close_at).getTime();
      const tRes = new Date(state.general.results_at).getTime();
      if (tClose <= tOpen) {
        errors.push('Adım 1: Son başvuru tarihi, başvuru açılış tarihinden sonra olmalıdır.');
        stepIssues.add(0);
      }
      if (tRes < tClose) {
        errors.push('Adım 1: Sonuç açıklama tarihi, son başvuru tarihinden önce olamaz.');
        stepIssues.add(0);
      }
    }

    if (!state.grades.length) {
      errors.push('Adım 2: En az bir sınıf düzeyi tanımlanmalıdır.');
      stepIssues.add(1);
    }
    if (!state.sessions.some(s => s.is_active)) {
      errors.push('Adım 2: En az bir aktif sınav oturumu bulunmalıdır.');
      stepIssues.add(1);
    }
    state.sessions.forEach((s, i) => {
      if (!s.campus.trim() || !s.starts_at || Number(s.capacity) < 1) {
        errors.push(`Adım 2: Oturum #${i + 1} için yer, tarih-saat ve kontenjan eksiksiz olmalıdır.`);
        stepIssues.add(1);
      } else if (state.general.applications_close_at && state.general.results_at) {
        const ts = new Date(s.starts_at).getTime();
        const tc = new Date(state.general.applications_close_at).getTime();
        const tr = new Date(state.general.results_at).getTime();
        if (s.is_active && (ts < tc || ts > tr)) {
          errors.push(`Adım 2: Oturum #${i + 1} sınav saati, son başvuru ile sonuç tarihi arasında olmalıdır.`);
          stepIssues.add(1);
        }
      }
    });

    if (!state.ticket_config.address.trim()) {
      errors.push('Adım 4: Giriş belgesinde görünecek açık sınav adresi girilmelidir.');
      stepIssues.add(3);
    }
    if (!state.notifications.notify_emails.length) {
      errors.push('Adım 4: Yeni başvuruların bildirileceği en az bir okul e-posta adresi eklenmelidir.');
      stepIssues.add(3);
    }

    if (!state.tiers.length) {
      errors.push('Adım 5: En az bir burs dilimi tanımlanmalıdır.');
      stepIssues.add(4);
    }

    const totalQ = state.optic_config.default_subjects.reduce((acc, s) => acc + (Number(s.questions) || 0), 0);
    if (!state.optic_config.default_subjects.length || totalQ < 1 || totalQ > 160) {
      errors.push(`Adım 6: Varsayılan derslerin toplam soru sayısı 1–160 arasında olmalıdır (şu an: ${totalQ}).`);
      stepIssues.add(5);
    }

    return { errors, stepIssues };
  }

  function toIstanbulIso(localVal) {
    if (!localVal) return null;
    return localVal.length === 16 ? localVal + ':00+03:00' : localVal;
  }

  function buildExportPackage() {
    const opticGradesPayload = {};
    if (state.optic_config.per_grade_enabled) {
      state.grades.forEach(g => {
        if (Array.isArray(state.optic_config.grades[g.key]) && state.optic_config.grades[g.key].length) {
          opticGradesPayload[g.key] = state.optic_config.grades[g.key].map(s => ({
            name: s.name,
            questions: Number(s.questions) || 0,
            weight: Number(s.weight) || 1
          }));
        }
      });
    }

    return {
      schema_version: '1.0',
      exported_at: new Date().toISOString(),
      source_mode: OFFLINE_MODE ? 'whatsapp_offline_html' : 'online_web_form',
      campus_meta: { ...state.meta },
      scholarship_exam_payload: {
        name: state.general.name.trim(),
        slogan: state.general.slogan.trim(),
        candidate_prefix: state.general.candidate_prefix.trim().toUpperCase(),
        applications_open_at: toIstanbulIso(state.general.applications_open_at),
        applications_close_at: toIstanbulIso(state.general.applications_close_at),
        results_at: toIstanbulIso(state.general.results_at),
        grades: state.grades.filter(g => g.key.trim() && g.label.trim()),
        form_config: {
          intro_text: state.form_config.intro_text,
          fields: state.form_config.fields,
          school_types: state.form_config.school_types,
          heard_from: state.form_config.heard_from,
          consents: state.form_config.consents
        },
        ticket_config: { ...state.ticket_config },
        options: {
          allow_update: Boolean(state.form_config.allow_update),
          email_required: Boolean(state.form_config.email_required),
          send_email: Boolean(state.notifications.send_email),
          send_sms: Boolean(state.notifications.send_sms),
          sms_body: state.notifications.sms_body,
          notify_emails: state.notifications.notify_emails,
          auto_assign_seats: Boolean(state.rooms.auto_assign_seats)
        },
        tiers: state.tiers.map(t => ({
          name: t.name,
          rate: Number(t.rate),
          default_quota: t.default_quota === '' || t.default_quota == null ? null : Number(t.default_quota),
          min_score: t.min_score === '' || t.min_score == null ? null : Number(t.min_score),
          quota: t.quota || {}
        })),
        result_config: {
          ...state.result_config,
          wrong_per_right: Number(state.result_config.wrong_per_right)
        },
        appointment_config: {
          ...state.appointment_config,
          close_hours: Number(state.appointment_config.close_hours)
        },
        optic_config: {
          choices: Number(state.optic_config.choices),
          booklet_types: state.optic_config.booklet_types,
          instructions: state.optic_config.instructions,
          default_subjects: state.optic_config.default_subjects.map(s => ({
            name: s.name,
            questions: Number(s.questions) || 0,
            weight: Number(s.weight) || 1
          })),
          grades: opticGradesPayload,
          reader: { ...state.optic_config.reader }
        }
      },
      sessions_payload: {
        sessions: state.sessions.map(s => ({
          campus: s.campus.trim(),
          starts_at: toIstanbulIso(s.starts_at),
          entry_at: toIstanbulIso(s.entry_at),
          capacity: Number(s.capacity) || 100,
          grade_keys: s.grade_keys || [],
          is_active: Boolean(s.is_active)
        }))
      },
      rooms_plan: {
        auto_assign_seats: Boolean(state.rooms.auto_assign_seats),
        rooms: state.rooms.items
      },
      documents_note: state.notifications.documents_note,
      web_page_payload: {
        slug: 'basvurular/bursluluk-sinavi',
        meta_title: state.web_page.meta_title,
        meta_description: state.web_page.meta_description,
        hero_split: {
          title: state.web_page.hero_title,
          subtitle: state.web_page.hero_subtitle,
          description: state.web_page.hero_description
        },
        countdown_target: toIstanbulIso(state.general.applications_close_at),
        eligibility_html: '<h2>Uygunluk Kriterlerimiz</h2><p>' + esc(state.web_page.eligibility_text) + '</p>',
        conditions_html: '<h2>Başvuru Şartları</h2><p>' + esc(state.web_page.conditions_text) + '</p>',
        faq: state.web_page.faq
      }
    };
  }

  function buildWhatsappSummaryText() {
    const totalCap = state.sessions.filter(s => s.is_active).reduce((a, b) => a + (Number(b.capacity) || 0), 0);
    const gradesText = state.grades.map(g => g.label).join(', ');
    const tiersText = state.tiers.map(t => `${t.name} (%${t.rate}, kontenjan: ${t.default_quota ?? '-'})`).join(' | ');
    const subjectsText = state.optic_config.default_subjects.map(s => `${s.name} (${s.questions} soru)`).join(', ');
    return [
      `*${state.meta.campus_label} — Bursluluk Kurulum Özeti*`,
      `Yetkili: ${state.meta.contact_person || '-'} (${state.meta.contact_phone || '-'})`,
      `Sınav: ${state.general.name} | Önek: ${state.general.candidate_prefix}`,
      `Başvuru: ${state.general.applications_open_at || '-'} → ${state.general.applications_close_at || '-'}`,
      `Sonuç Tarihi: ${state.general.results_at || '-'}`,
      `Sınıflar: ${gradesText}`,
      `Aktif Oturum Sayısı: ${state.sessions.filter(s => s.is_active).length} (Toplam Kontenjan: ${totalCap})`,
      `Burs Dilimleri: ${tiersText}`,
      `Optik (${state.optic_config.choices} şık): ${subjectsText}`,
      `Bildirim E-postaları: ${state.notifications.notify_emails.join(', ') || '-'}`
    ].join('\n');
  }

  function downloadJsonPackage() {
    const pkg = buildExportPackage();
    const blob = new Blob([JSON.stringify(pkg, null, 2)], { type: 'application/json;charset=utf-8' });
    const fileName = `${state.meta.campus_key}_Bursluluk_Kurulum_Paketi.json`;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(fileName + ' indirildi.', 'ok');
  }

  function isLocalServer() {
    const h = window.location.hostname;
    return h === 'localhost' || h === '127.0.0.1';
  }

  function hasDirectBackend() {
    const webhookUrl = typeof CONFIG.externalFormEndpoint === 'string' ? CONFIG.externalFormEndpoint.trim() : '';
    return !OFFLINE_MODE && (Boolean(webhookUrl) || isLocalServer());
  }

  async function shareMobilePackage() {
    const { errors } = validateState();
    if (errors.length) {
      showToast('Paylaşmadan önce ' + errors.length + ' zorunlu alanı tamamlamanız önerilir.', 'err');
    }
    const pkg = buildExportPackage();
    const jsonText = JSON.stringify(pkg, null, 2);
    const fileName = `${state.meta.campus_key}_Bursluluk_Kurulum_Paketi.json`;
    const summary = buildWhatsappSummaryText();

    try {
      if (typeof File !== 'undefined' && navigator.share) {
        const file = new File([jsonText], fileName, { type: 'application/json' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: `${state.meta.campus_label} — Bursluluk Kurulum Paketi`,
            text: summary,
            files: [file]
          });
          showToast('Kurulum paketi paylaşıldı.', 'ok');
          return;
        }
        await navigator.share({
          title: `${state.meta.campus_label} — Bursluluk Özeti`,
          text: summary
        });
        downloadJsonPackage();
        return;
      }
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }

    downloadJsonPackage();
    if (await safeCopyText(summary)) {
      showToast('Dosya indirildi ve özet panoya kopyalandı; WhatsApp’a ekleyebilirsiniz.', 'ok');
    }
  }

  async function safeCopyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) {}
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-9999px';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return Boolean(ok);
    } catch (_) {
      return false;
    }
  }

  async function submitOnlinePackage() {
    const { errors } = validateState();
    if (errors.length) {
      showToast('Lütfen önce ' + errors.length + ' zorunlu/hatalı alanı düzeltin.', 'err');
      renderStep();
      return;
    }

    if (!hasDirectBackend()) {
      await shareMobilePackage();
      return;
    }

    const pkg = buildExportPackage();
    const webhookUrl = typeof CONFIG.externalFormEndpoint === 'string' ? CONFIG.externalFormEndpoint.trim() : '';
    const statusEl = document.getElementById('submitStatusBox');
    const btn = document.getElementById('btnSubmitOnline');
    if (btn) { btn.disabled = true; btn.textContent = 'Gönderiliyor...'; }

    try {
      let targetUrl = '/api/submissions';
      let fetchOpts = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(pkg)
      };

      if (webhookUrl) {
        targetUrl = webhookUrl;
        fetchOpts = {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({
            _subject: `${pkg.campus_meta.campus_label} — Bursluluk Kurulum Verileri`,
            kampus: pkg.campus_meta.campus_label,
            yetkili: `${pkg.campus_meta.contact_person} (${pkg.campus_meta.contact_phone})`,
            ozet: buildWhatsappSummaryText(),
            json_paketi: JSON.stringify(pkg)
          })
        };
      }

      const res = await fetch(targetUrl, fetchOpts);
      if (!res.ok) throw new Error('Sunucu yanıtı: ' + res.status);
      const data = await res.json().catch(() => ({}));
      const refId = data.id || data.submission_id || ('ISB-' + Date.now().toString(36).toUpperCase());

      if (statusEl) {
        statusEl.className = 'notice is-ok';
        statusEl.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg><div><strong>Bilgiler merkeze başarıyla iletildi.</strong> Kayıt Referans No: <span class="mono">${esc(refId)}</span>. Yedek olarak aşağıdan JSON dosyasını da indirebilirsiniz.</div>`;
      }
      showToast('Kampüs kurulum bilgileri merkeze gönderildi.', 'ok');
    } catch (err) {
      if (statusEl) {
        statusEl.className = 'notice is-warn';
        statusEl.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg><div><strong>Otomatik sunucu gönderimi şu an erişilemedi</strong> (${esc(err.message)}). Hiç veri kaybınız yok: lütfen <strong>".json Kurulum Paketi İndir"</strong> butonuna basıp dosyayı WhatsApp üzerinden iletiniz.</div>`;
      }
      showToast('Sunucuya bağlanılamadı; JSON indirme seçeneğini kullanabilirsiniz.', 'err');
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Bilgileri Merkeze Gönder'; }
    }
  }

  function renderStepper() {
    const { stepIssues } = validateState();
    const list = document.getElementById('stepList');
    list.innerHTML = STEPS.map((s, idx) => {
      const cls = [
        'step-btn',
        idx === activeStep ? 'is-active' : '',
        idx < activeStep && !stepIssues.has(idx) ? 'is-done' : '',
        stepIssues.has(idx) && idx !== activeStep ? 'has-warn' : ''
      ].filter(Boolean).join(' ');
      return `<li><button type="button" class="${cls}" data-step="${idx}"><span class="step-num tabular">${idx + 1}</span><span class="step-label">${esc(s.short)}</span></button></li>`;
    }).join('');

    list.querySelectorAll('.step-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        activeStep = Number(btn.dataset.step);
        renderAll();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    const pct = Math.round(((activeStep + 1) / STEPS.length) * 100);
    document.getElementById('stepCounterLabel').textContent = `${activeStep + 1} / ${STEPS.length}`;
    document.getElementById('progressFill').style.width = `${pct}%`;
    document.getElementById('progressPct').textContent = `%${pct}`;
    document.getElementById('headerCampusSubtitle').textContent = `${state.meta.campus_label} — ${STEPS[activeStep].title}`;

    document.getElementById('btnPrev').disabled = activeStep === 0;
    const btnNext = document.getElementById('btnNext');
    if (activeStep === STEPS.length - 1) {
      btnNext.textContent = hasDirectBackend() ? 'Bilgileri Merkeze Gönder' : 'Paketi Paylaş / İndir';
    } else {
      btnNext.textContent = 'Sonraki Adım';
    }

    try {
      const activeBtn = list.querySelector('.step-btn.is-active');
      if (activeBtn && typeof activeBtn.scrollIntoView === 'function') {
        activeBtn.scrollIntoView({ block: 'nearest', inline: 'center' });
      }
    } catch (_) {}
  }

  function renderStep() {
    const container = document.getElementById('stepContainer');
    let html = '';

    if (activeStep === 0) html = renderStep1General();
    else if (activeStep === 1) html = renderStep2Sessions();
    else if (activeStep === 2) html = renderStep3Form();
    else if (activeStep === 3) html = renderStep4Ticket();
    else if (activeStep === 4) html = renderStep5Tiers();
    else if (activeStep === 5) html = renderStep6Optic();
    else if (activeStep === 6) html = renderStep7WebAndExport();

    container.innerHTML = html;
    bindStepEvents(container);
  }

  function renderStep1General() {
    const tOpen = state.general.applications_open_at ? new Date(state.general.applications_open_at).getTime() : null;
    const tClose = state.general.applications_close_at ? new Date(state.general.applications_close_at).getTime() : null;
    const tRes = state.general.results_at ? new Date(state.general.results_at).getTime() : null;
    const closeErr = tOpen && tClose && tClose <= tOpen ? 'Son başvuru tarihi, açılış tarihinden sonra olmalıdır.' : '';
    const resErr = tClose && tRes && tRes < tClose ? 'Sonuç tarihi, son başvurudan önce olamaz.' : '';

    return `
      <article class="section-card">
        <div class="section-head">
          <div>
            <h2 class="section-title">1. Kampüs Seçimi ve Yetkili İletişimi</h2>
            <p class="section-desc">Hangi kampüs için bursluluk sınavı hazırlanacağını seçin ve kurulum sırasında ulaşılabilecek yetkili bilgisini girin.</p>
          </div>
        </div>
        <div class="section-body">
          <div class="campus-grid">
            ${CAMPUSES.map(c => `
              <button type="button" class="campus-option ${state.meta.campus_key === c.key ? 'is-selected' : ''}" data-campus="${c.key}">
                <span class="campus-option-name">${esc(c.label)}</span>
                <span class="campus-option-meta">Aday Öneği: ${esc(c.prefix)}</span>
              </button>
            `).join('')}
          </div>
          <div class="grid-2">
            <div class="field">
              <label class="field-label" for="metaCampusLabel">Kampüs Resmi Adı <span class="req-dot">*</span></label>
              <input id="metaCampusLabel" class="input" data-bind="meta.campus_label" value="${esc(state.meta.campus_label)}" placeholder="Özel ... İsabet Okulları">
            </div>
            <div class="field">
              <label class="field-label" for="metaDomain">Web Sitesi Adresi</label>
              <input id="metaDomain" class="input" data-bind="meta.domain" value="${esc(state.meta.domain)}" placeholder="https://www....k12.tr">
            </div>
            <div class="field">
              <label class="field-label" for="metaPerson">Formu Dolduran Yetkili Adı Soyadı <span class="req-dot">*</span></label>
              <input id="metaPerson" class="input" data-bind="meta.contact_person" value="${esc(state.meta.contact_person)}" placeholder="Örn. Ahmet Yılmaz (Müdür Yrd.)">
            </div>
            <div class="field">
              <label class="field-label" for="metaPhone">Yetkili Telefonu <span class="req-dot">*</span></label>
              <input id="metaPhone" class="input" type="tel" data-bind="meta.contact_phone" value="${esc(state.meta.contact_phone)}" placeholder="05XX XXX XX XX">
            </div>
          </div>
        </div>
      </article>

      <article class="section-card">
        <div class="section-head">
          <div>
            <h2 class="section-title">Sınav Genel Bilgileri ve Takvim</h2>
            <p class="section-desc">Tüm saatler Türkiye saati (UTC+3) olarak geçerlidir. Tarihler sistem tarafından çakışmaya karşı kontrol edilir.</p>
          </div>
        </div>
        <div class="section-body">
          <div class="grid-2">
            <div class="field">
              <label class="field-label" for="genName">Sınav Adı <span class="req-dot">*</span></label>
              <input id="genName" class="input" data-bind="general.name" value="${esc(state.general.name)}">
            </div>
            <div class="field">
              <label class="field-label" for="genPrefix">Aday Numarası Öneki <span class="req-dot">*</span></label>
              <input id="genPrefix" class="input mono" maxlength="10" data-bind="general.candidate_prefix" value="${esc(state.general.candidate_prefix)}" placeholder="ANTEP27">
              <p class="field-hint">Aday numaraları <strong class="mono">${esc(state.general.candidate_prefix || 'ONEK')}-0001</strong> biçiminde verilir.</p>
            </div>
          </div>
          <div class="field">
            <label class="field-label" for="genSlogan">Kısa Tanıtım Cümlesi (Slogan)</label>
            <input id="genSlogan" class="input" maxlength="200" data-bind="general.slogan" value="${esc(state.general.slogan)}">
            <p class="field-hint">Başvuru ekranında ve giriş belgesinde sınav adının hemen altında görünür.</p>
          </div>
          <div class="grid-3">
            <div class="field">
              <label class="field-label" for="genOpen">Başvurular Açılış Tarih-Saati <span class="req-dot">*</span></label>
              <input id="genOpen" class="input" type="datetime-local" data-bind="general.applications_open_at" value="${esc(state.general.applications_open_at)}">
            </div>
            <div class="field">
              <label class="field-label" for="genClose">Son Başvuru Tarih-Saati <span class="req-dot">*</span></label>
              <input id="genClose" class="input ${closeErr ? 'is-invalid' : ''}" type="datetime-local" data-bind="general.applications_close_at" value="${esc(state.general.applications_close_at)}">
              ${closeErr ? `<p class="field-error">${esc(closeErr)}</p>` : ''}
            </div>
            <div class="field">
              <label class="field-label" for="genRes">Sonuç Açıklama Tarih-Saati <span class="req-dot">*</span></label>
              <input id="genRes" class="input ${resErr ? 'is-invalid' : ''}" type="datetime-local" data-bind="general.results_at" value="${esc(state.general.results_at)}">
              ${resErr ? `<p class="field-error">${esc(resErr)}</p>` : ''}
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function renderStep2Sessions() {
    return `
      <article class="section-card">
        <div class="section-head">
          <div>
            <h2 class="section-title">2. Sınava Girecek Sınıf Düzeyleri</h2>
            <p class="section-desc">Velilerin başvuru formunda seçebileceği sınıfları belirleyin. Hazır şablonlardan tek tıkla doldurabilirsiniz.</p>
          </div>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <button type="button" class="btn btn-xs" data-preset="ilkokul">İlkokul (1–4)</button>
            <button type="button" class="btn btn-xs" data-preset="ortaokul_gecis">Ortaokul (4–7)</button>
            <button type="button" class="btn btn-xs" data-preset="ilk_orta">1–8. Sınıf</button>
            <button type="button" class="btn btn-xs" data-preset="lise_dahil">Lise Dahil (4–11)</button>
          </div>
        </div>
        <div class="section-body">
          <div style="display:flex; flex-direction:column; gap:8px;">
            ${state.grades.map((g, i) => `
              <div style="display:flex; gap:8px; align-items:center;">
                <input class="input mono" style="width:110px" maxlength="20" placeholder="Kod (ör. 5)" data-grade-key="${i}" value="${esc(g.key)}">
                <input class="input" maxlength="60" placeholder="Görünen Ad (ör. 5. Sınıf)" data-grade-label="${i}" value="${esc(g.label)}">
                <button type="button" class="btn btn-danger btn-sm" data-del-grade="${i}" aria-label="Sınıfı sil">Sil</button>
              </div>
            `).join('')}
          </div>
          <div>
            <button type="button" class="btn btn-sm" id="btnAddGrade">+ Yeni Sınıf Düzeyi Ekle</button>
          </div>
        </div>
      </article>

      <article class="section-card">
        <div class="section-head">
          <div>
            <h2 class="section-title">Sınav Oturumları (Tarih, Saat ve Kontenjan)</h2>
            <p class="section-desc">Her oturum bir bina/kampüs adı, sınav saati ve toplam kontenjan içerir. Farklı sınıfları farklı oturumlara ayırabilirsiniz.</p>
          </div>
          <button type="button" class="btn btn-sm btn-primary" id="btnAddSession">+ Oturum Ekle</button>
        </div>
        <div class="section-body">
          ${state.sessions.map((s, idx) => `
            <div class="row-box">
              <div class="row-head">
                <span class="row-title">Oturum #${idx + 1}</span>
                <div style="display:flex; gap:8px; align-items:center;">
                  <label style="display:inline-flex; align-items:center; gap:6px; font-size:0.8rem; font-weight:600;">
                    <input type="checkbox" data-sess-active="${idx}" ${s.is_active ? 'checked' : ''}> Başvuruya açık
                  </label>
                  ${state.sessions.length > 1 ? `<button type="button" class="btn btn-danger btn-xs" data-del-sess="${idx}">Sil</button>` : ''}
                </div>
              </div>
              <div class="grid-4">
                <div class="field">
                  <label class="field-label">Kampüs / Bina Adı <span class="req-dot">*</span></label>
                  <input class="input" data-sess-campus="${idx}" value="${esc(s.campus)}" placeholder="Ana Bina / Kampüs">
                </div>
                <div class="field">
                  <label class="field-label">Sınav Başlangıcı <span class="req-dot">*</span></label>
                  <input class="input" type="datetime-local" data-sess-start="${idx}" value="${esc(s.starts_at)}">
                </div>
                <div class="field">
                  <label class="field-label">Okula Giriş Saati (Opsiyonel)</label>
                  <input class="input" type="datetime-local" data-sess-entry="${idx}" value="${esc(s.entry_at)}">
                </div>
                <div class="field">
                  <label class="field-label">Toplam Kontenjan <span class="req-dot">*</span></label>
                  <input class="input tabular" type="number" min="1" data-sess-cap="${idx}" value="${esc(s.capacity)}">
                </div>
              </div>
              <div class="field">
                <span class="field-label">Bu oturuma hangi sınıflar girecek?</span>
                <div class="chip-list">
                  ${state.grades.filter(g => g.key).map(g => {
                    const on = (s.grade_keys || []).includes(g.key);
                    return `<button type="button" class="chip chip-toggle ${on ? 'is-on' : ''}" data-sess-grade="${idx}:${esc(g.key)}">${esc(g.label)}</button>`;
                  }).join('')}
                </div>
                <p class="field-hint">${(s.grade_keys || []).length ? 'Yalnızca işaretli sınıflar bu oturumu görür.' : 'Hiçbiri seçili değil: tanımlı tüm sınıflar bu oturuma başvurabilir.'}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </article>

      <article class="section-card">
        <div class="section-head">
          <div>
            <h2 class="section-title">Sınav Salon Planı (Opsiyonel)</h2>
            <p class="section-desc">Öğrencilerin otomatik salon ve sıra numarasına yerleştirilmesini istiyorsanız salonlarınızı şimdiden yazabilirsiniz.</p>
          </div>
          <button type="button" class="btn btn-sm" id="btnAddRoom">+ Salon Ekle</button>
        </div>
        <div class="section-body">
          <div class="switch-row">
            <div class="switch-meta">
              <div class="switch-title">Başvuru anında otomatik salon ve sıra numarası ata</div>
              <div class="switch-hint">Açık olursa veli başvurduğu anda giriş belgesinde salon ve sıra numarası hazır görünür.</div>
            </div>
            <input class="switch-input" type="checkbox" data-bind-check="rooms.auto_assign_seats" ${state.rooms.auto_assign_seats ? 'checked' : ''}>
          </div>
          ${state.rooms.items.map((r, i) => `
            <div class="grid-4" style="align-items:end; padding:10px; border:1px solid var(--border-default); border-radius:var(--radius-md);">
              <div class="field">
                <label class="field-label">Salon Adı</label>
                <input class="input" data-room-name="${i}" value="${esc(r.name)}" placeholder="Örn. 5-A Dersliği">
              </div>
              <div class="field">
                <label class="field-label">Sıra Sayısı (Kapasite)</label>
                <input class="input tabular" type="number" min="1" data-room-cap="${i}" value="${esc(r.capacity)}">
              </div>
              <div class="field">
                <label class="field-label">Cinsiyet Kısıtı</label>
                <select class="select" data-room-gender="${i}">
                  <option value="" ${r.gender === '' ? 'selected' : ''}>Karma</option>
                  <option value="K" ${r.gender === 'K' ? 'selected' : ''}>Sadece Kız</option>
                  <option value="E" ${r.gender === 'E' ? 'selected' : ''}>Sadece Erkek</option>
                </select>
              </div>
              <div>
                <button type="button" class="btn btn-danger btn-sm" data-del-room="${i}">Kaldır</button>
              </div>
            </div>
          `).join('')}
        </div>
      </article>
    `;
  }

  function renderStep3Form() {
    return `
      <article class="section-card">
        <div class="section-head">
          <div>
            <h2 class="section-title">3. Başvuru Formu Genel Ayarları</h2>
            <p class="section-desc">Velinin dolduracağı 4 adımlı başvuru formunun üst metni ve alan kurallarını belirleyin.</p>
          </div>
        </div>
        <div class="section-body">
          <div class="field">
            <label class="field-label" for="formIntro">Form Üstü Karşılama Metni</label>
            <textarea id="formIntro" class="textarea" data-bind="form_config.intro_text">${esc(state.form_config.intro_text)}</textarea>
          </div>
          <div class="grid-2">
            <div class="switch-row">
              <div class="switch-meta">
                <div class="switch-title">E-posta adresi zorunlu olsun</div>
                <div class="switch-hint">Kapalıyken veli e-posta yazmazsa giriş belgesi SMS bağlantısıyla gider.</div>
              </div>
              <input class="switch-input" type="checkbox" data-bind-check="form_config.email_required" ${state.form_config.email_required ? 'checked' : ''}>
            </div>
            <div class="switch-row">
              <div class="switch-meta">
                <div class="switch-title">Veliler bilgilerini sonradan güncelleyebilsin</div>
                <div class="switch-hint">Başvuru sonrasında velinin oturum veya bilgi düzeltmesine izin verir.</div>
              </div>
              <input class="switch-input" type="checkbox" data-bind-check="form_config.allow_update" ${state.form_config.allow_update ? 'checked' : ''}>
            </div>
          </div>

          <div class="table-wrap">
            <table class="data-table mobile-cards">
              <thead>
                <tr>
                  <th>Adım</th>
                  <th>Alan Adı (Düzenlenebilir)</th>
                  <th>Göster</th>
                  <th>Zorunlu</th>
                  <th>Durum</th>
                </tr>
              </thead>
              <tbody>
                ${SCHOLARSHIP_FIELDS.map(f => {
                  const cfg = state.form_config.fields[f.key] || { enabled: f.defaultEnabled, required: f.defaultRequired, label: f.label };
                  return `
                    <tr>
                      <td data-label="Adım"><span class="pill">${esc(f.step)}</span></td>
                      <td data-label="Alan Adı"><input class="input" style="min-height:32px; padding:4px 8px;" data-field-label="${f.key}" value="${esc(cfg.label || f.label)}"></td>
                      <td data-label="Göster"><input type="checkbox" data-field-en="${f.key}" ${cfg.enabled ? 'checked' : ''} ${f.locked ? 'disabled' : ''}></td>
                      <td data-label="Zorunlu"><input type="checkbox" data-field-req="${f.key}" ${cfg.required ? 'checked' : ''} ${f.locked || !cfg.enabled ? 'disabled' : ''}></td>
                      <td data-label="Durum">${f.locked ? '<span class="pill is-ok">Zorunlu Sistem Alanı</span>' : '<span class="pill">İsteğe Bağlı</span>'}</td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </article>

      <article class="section-card">
        <div class="section-head">
          <div>
            <h2 class="section-title">Seçenek Listeleri ve Yasal Onay Kutuları</h2>
            <p class="section-desc">Okul türleri, nereden duydunuz seçenekleri ve veli onay metinlerini kampüsünüze göre düzenleyin.</p>
          </div>
        </div>
        <div class="section-body">
          <div class="grid-2">
            <div class="field">
              <span class="field-label">Okul Türü Seçenekleri</span>
              <div class="chip-list">
                ${state.form_config.school_types.map((t, i) => `<span class="chip">${esc(t)} <button type="button" class="chip-remove" data-del-st="${i}" aria-label="Sil">×</button></span>`).join('')}
              </div>
              <div style="display:flex; gap:6px; margin-top:4px;">
                <input class="input" id="newSchoolType" placeholder="Yeni okul türü ekle">
                <button type="button" class="btn btn-sm" id="btnAddSchoolType">Ekle</button>
              </div>
            </div>
            <div class="field">
              <span class="field-label">Bizi Nereden Duydunuz? Seçenekleri</span>
              <div class="chip-list">
                ${state.form_config.heard_from.map((t, i) => `<span class="chip">${esc(t)} <button type="button" class="chip-remove" data-del-hf="${i}" aria-label="Sil">×</button></span>`).join('')}
              </div>
              <div style="display:flex; gap:6px; margin-top:4px;">
                <input class="input" id="newHeardFrom" placeholder="Yeni kaynak ekle">
                <button type="button" class="btn btn-sm" id="btnAddHeardFrom">Ekle</button>
              </div>
            </div>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center;">
            <strong style="font-size:0.9rem;">Onay Metinleri (KVKK kaldırılamaz)</strong>
            <button type="button" class="btn btn-sm" id="btnAddConsent">+ Yeni Onay Ekle</button>
          </div>
          ${state.form_config.consents.map((c, i) => `
            <div class="row-box">
              <div class="grid-2">
                <div class="field">
                  <label class="field-label">Onay Metni</label>
                  <input class="input" data-consent-label="${i}" value="${esc(c.label)}">
                </div>
                <div class="field">
                  <label class="field-label">Metin Sayfa Linki (Varsa URL)</label>
                  <input class="input" data-consent-url="${i}" value="${esc(c.url)}" placeholder="https://.../kvkk">
                </div>
              </div>
              <div style="display:flex; gap:16px; align-items:center; flex-wrap:wrap;">
                <label style="display:inline-flex; align-items:center; gap:6px; font-size:0.82rem;">
                  <input type="checkbox" data-consent-req="${i}" ${c.required ? 'checked' : ''} ${c.key === 'kvkk' ? 'disabled' : ''}> İşaretlenmesi zorunlu
                </label>
                <label style="display:inline-flex; align-items:center; gap:6px; font-size:0.82rem;">
                  <input type="checkbox" data-consent-mkt="${i}" ${c.marketing ? 'checked' : ''}> Ticari ileti (SMS/E-posta) izni
                </label>
                ${c.key !== 'kvkk' ? `<button type="button" class="btn btn-danger btn-xs" style="margin-left:auto" data-del-consent="${i}">Sil</button>` : '<span class="pill is-ok" style="margin-left:auto">Sabit KVKK</span>'}
              </div>
            </div>
          `).join('')}
        </div>
      </article>
    `;
  }

  function renderStep4Ticket() {
    const smsLen = (state.notifications.sms_body || '').length;
    const smsParts = smsLen === 0 ? 0 : Math.ceil(smsLen / 155);
    return `
      <article class="section-card">
        <div class="section-head">
          <div>
            <h2 class="section-title">4. Sınava Giriş Belgesi (PDF) Ayarları</h2>
            <p class="section-desc">Başvuru tamamlandığında veliye otomatik üretilecek PDF giriş belgesinin içeriğini girin.</p>
          </div>
        </div>
        <div class="section-body">
          <div class="grid-2">
            <div class="field">
              <label class="field-label" for="tickTitle">Belge Başlığı</label>
              <input id="tickTitle" class="input" data-bind="ticket_config.title" value="${esc(state.ticket_config.title)}">
            </div>
            <div class="field">
              <label class="field-label" for="tickPhone">Belgede Görünecek Bilgi Telefonu</label>
              <input id="tickPhone" class="input" data-bind="ticket_config.contact_phone" value="${esc(state.ticket_config.contact_phone)}" placeholder="0 (342) ...">
            </div>
          </div>
          <div class="grid-2">
            <div class="field">
              <label class="field-label" for="tickAddr">Sınavın Yapılacağı Açık Adres <span class="req-dot">*</span></label>
              <textarea id="tickAddr" class="textarea" data-bind="ticket_config.address" placeholder="Mahalle, Cadde, Sokak, No, İlçe / İl">${esc(state.ticket_config.address)}</textarea>
            </div>
            <div class="field">
              <label class="field-label" for="tickMap">Google Haritalar Konum Linki</label>
              <input id="tickMap" class="input" data-bind="ticket_config.map_url" value="${esc(state.ticket_config.map_url)}" placeholder="https://maps.google.com/...">
              <p class="field-hint">Girilirse PDF giriş belgesine otomatik "Yol Tarifi" QR kodu basılır.</p>
              <label class="field-label" for="tickNotes" style="margin-top:8px;">Belge Alt Notları</label>
              <textarea id="tickNotes" class="textarea" style="min-height:60px;" data-bind="ticket_config.notes">${esc(state.ticket_config.notes)}</textarea>
            </div>
          </div>
          <div class="field">
            <span class="field-label">Sınava Getirilecekler Listesi</span>
            <div class="chip-list">
              ${state.ticket_config.bring_items.map((item, i) => `<span class="chip">${esc(item)} <button type="button" class="chip-remove" data-del-bring="${i}">×</button></span>`).join('')}
            </div>
            <div style="display:flex; gap:6px; margin-top:4px; max-width:460px;">
              <input class="input" id="newBringItem" placeholder="Örn. Su şişesi">
              <button type="button" class="btn btn-sm" id="btnAddBringItem">Ekle</button>
            </div>
          </div>
        </div>
      </article>

      <article class="section-card">
        <div class="section-head">
          <div>
            <h2 class="section-title">Onay SMS'i, E-posta ve Okul İçi Bildirimler</h2>
            <p class="section-desc">Başvuru anında veliye ve okul yetkililerine gidecek bildirimleri ayarlayın.</p>
          </div>
        </div>
        <div class="section-body">
          <div class="grid-2">
            <div class="switch-row">
              <div class="switch-meta">
                <div class="switch-title">Veliye Onay E-postası Gönder</div>
                <div class="switch-hint">Giriş belgesi PDF'i ve takvim (.ics) dosyası ekli gönderilir.</div>
              </div>
              <input class="switch-input" type="checkbox" data-bind-check="notifications.send_email" ${state.notifications.send_email ? 'checked' : ''}>
            </div>
            <div class="switch-row">
              <div class="switch-meta">
                <div class="switch-title">Veliye Onay SMS'i Gönder</div>
                <div class="switch-hint">T.C. kimlik numarası SMS'e hiçbir zaman yazılmaz.</div>
              </div>
              <input class="switch-input" type="checkbox" data-bind-check="notifications.send_sms" ${state.notifications.send_sms ? 'checked' : ''}>
            </div>
          </div>

          <div class="field">
            <div class="field-label">
              <span>Onay SMS Metni</span>
              <span class="pill tabular">${smsLen} kr · ~${smsParts} SMS</span>
            </div>
            <textarea id="smsBodyInput" class="textarea" maxlength="900" data-bind="notifications.sms_body">${esc(state.notifications.sms_body)}</textarea>
            <div class="chip-list">
              ${SMS_VARIABLES.map(v => `<button type="button" class="btn btn-xs" data-sms-var="${esc(v.key)}">+ ${esc(v.label)}</button>`).join('')}
            </div>
          </div>

          <div class="grid-2">
            <div class="field">
              <span class="field-label">Okula Bildirim E-postaları <span class="req-dot">*</span></span>
              <div class="chip-list">
                ${state.notifications.notify_emails.map((em, i) => `<span class="chip mono">${esc(em)} <button type="button" class="chip-remove" data-del-email="${i}">×</button></span>`).join('') || '<span class="field-hint">Henüz adres eklenmedi.</span>'}
              </div>
              <div style="display:flex; gap:6px; margin-top:4px;">
                <input class="input" id="newNotifyEmail" type="email" placeholder="kayit@okul.k12.tr">
                <button type="button" class="btn btn-sm" id="btnAddNotifyEmail">Ekle</button>
              </div>
            </div>
            <div class="field">
              <label class="field-label" for="docNote">Kılavuz / Konu Dağılımı PDF Notu (Varsa)</label>
              <textarea id="docNote" class="textarea" data-bind="notifications.documents_note" placeholder="Başvuru sayfasında yayınlanacak sınav kılavuzu veya konu dağılımı PDF linki varsa yazın / WhatsApp'tan gönderin.">${esc(state.notifications.documents_note)}</textarea>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function renderStep5Tiers() {
    return `
      <article class="section-card">
        <div class="section-head">
          <div>
            <h2 class="section-title">5. Burs Dilimleri ve Sınıf Kontenjanları</h2>
            <p class="section-desc">Dilimler her sınıf düzeyinde ayrı uygulanır. İsterseniz sınıflara özel kontenjan da girebilirsiniz.</p>
          </div>
          <button type="button" class="btn btn-sm btn-primary" id="btnAddTier">+ Burs Dilimi Ekle</button>
        </div>
        <div class="section-body">
          <div class="table-wrap">
            <table class="data-table mobile-cards">
              <thead>
                <tr>
                  <th>Dilim Adı</th>
                  <th>Oran (%)</th>
                  <th>Genel Kontenjan</th>
                  <th>Taban Puan (Opsiyonel)</th>
                  ${state.grades.map(g => `<th>${esc(g.label)} Kont.</th>`).join('')}
                  <th></th>
                </tr>
              </thead>
              <tbody>
                ${state.tiers.map((t, i) => `
                  <tr>
                    <td data-label="Dilim Adı"><input class="input" style="min-width:130px" data-tier-name="${i}" value="${esc(t.name)}"></td>
                    <td data-label="Oran (%)"><input class="input tabular" style="width:76px" type="number" min="1" max="100" data-tier-rate="${i}" value="${esc(t.rate)}"></td>
                    <td data-label="Genel Kontenjan"><input class="input tabular" style="width:86px" type="number" min="0" data-tier-quota="${i}" value="${esc(t.default_quota)}" placeholder="Sınırsız"></td>
                    <td data-label="Taban Puan"><input class="input tabular" style="width:92px" type="number" min="0" data-tier-min="${i}" value="${esc(t.min_score)}" placeholder="-"></td>
                    ${state.grades.map(g => {
                      const qv = (t.quota && t.quota[g.key] != null) ? t.quota[g.key] : '';
                      return `<td data-label="${esc(g.label)} Kont."><input class="input tabular" style="width:72px" type="number" min="0" data-tier-gq="${i}:${esc(g.key)}" value="${esc(qv)}" placeholder="-"></td>`;
                    }).join('')}
                    <td data-label="İşlem"><button type="button" class="btn btn-danger btn-xs" data-del-tier="${i}">Sil</button></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </article>

      <article class="section-card">
        <div class="section-head">
          <div>
            <h2 class="section-title">Puanlama Kuralları, Sonuç Ekranı ve Kayıt Randevusu</h2>
            <p class="section-desc">Optik değerlendirme hesaplama kuralları ve sonuç açıklanınca veliye görünecek metinler.</p>
          </div>
        </div>
        <div class="section-body">
          <div class="grid-3">
            <div class="field">
              <label class="field-label">Yanlış Doğruyu Götürsün mü?</label>
              <select class="select" data-bind-num="result_config.wrong_per_right">
                <option value="0" ${Number(state.result_config.wrong_per_right) === 0 ? 'selected' : ''}>Götürmez (0)</option>
                <option value="3" ${Number(state.result_config.wrong_per_right) === 3 ? 'selected' : ''}>3 Yanlış 1 Doğruyu Götürür</option>
                <option value="4" ${Number(state.result_config.wrong_per_right) === 4 ? 'selected' : ''}>4 Yanlış 1 Doğruyu Götürür</option>
              </select>
            </div>
            <div class="field">
              <label class="field-label">Puan Ölçeği</label>
              <select class="select" data-bind="result_config.scale">
                <option value="percent" ${state.result_config.scale === 'percent' ? 'selected' : ''}>100 Üzerinden Yüzdelik</option>
                <option value="net" ${state.result_config.scale === 'net' ? 'selected' : ''}>Ağırlıklı Net Puanı</option>
              </select>
            </div>
            <div class="field">
              <label class="field-label">İptal Edilen Soru (X)</label>
              <select class="select" data-bind="result_config.cancelled">
                <option value="correct" ${state.result_config.cancelled === 'correct' ? 'selected' : ''}>Herkes İçin Doğru Sayılsın</option>
                <option value="excluded" ${state.result_config.cancelled === 'excluded' ? 'selected' : ''}>Değerlendirme Dışı Bırakılsın</option>
              </select>
            </div>
          </div>

          <div class="grid-3">
            <div class="switch-row">
              <div class="switch-meta"><div class="switch-title">Eşitlikte küçük yaş öne geçsin</div></div>
              <input class="switch-input" type="checkbox" data-bind-check="result_config.tie_break_younger" ${state.result_config.tie_break_younger ? 'checked' : ''}>
            </div>
            <div class="switch-row">
              <div class="switch-meta"><div class="switch-title">Sonuçta puan gösterilsin</div></div>
              <input class="switch-input" type="checkbox" data-bind-check="result_config.show_score" ${state.result_config.show_score ? 'checked' : ''}>
            </div>
            <div class="switch-row">
              <div class="switch-meta"><div class="switch-title">Sınıf sıralaması gösterilsin</div></div>
              <input class="switch-input" type="checkbox" data-bind-check="result_config.show_rank" ${state.result_config.show_rank ? 'checked' : ''}>
            </div>
          </div>

          <div class="grid-3">
            <div class="field">
              <label class="field-label">Bursun Uygulandığı Ücret Kalemi</label>
              <input class="input" data-bind="result_config.applies_to" value="${esc(state.result_config.applies_to)}">
            </div>
            <div class="field">
              <label class="field-label">Geçerli Eğitim Yılı</label>
              <input class="input" data-bind="result_config.academic_year" value="${esc(state.result_config.academic_year)}" placeholder="2027-2028">
            </div>
            <div class="field">
              <label class="field-label">Kesin Kayıt Son Günü</label>
              <input class="input" type="date" data-bind="result_config.enrollment_deadline" value="${esc(state.result_config.enrollment_deadline)}">
            </div>
          </div>

          <div class="field">
            <label class="field-label">Burs Koşulları ve Devam Şartları</label>
            <textarea class="textarea" data-bind="result_config.conditions">${esc(state.result_config.conditions)}</textarea>
          </div>

          <div class="grid-3">
            <div class="field">
              <label class="field-label">Burs Kazananlara Mesaj</label>
              <textarea class="textarea" data-bind="result_config.award_text">${esc(state.result_config.award_text)}</textarea>
            </div>
            <div class="field">
              <label class="field-label">Dilime Giremeyenlere Mesaj</label>
              <textarea class="textarea" data-bind="result_config.no_award_text">${esc(state.result_config.no_award_text)}</textarea>
            </div>
            <div class="field">
              <label class="field-label">Sınava Girmeyenlere Mesaj</label>
              <textarea class="textarea" data-bind="result_config.absent_text">${esc(state.result_config.absent_text)}</textarea>
            </div>
          </div>

          <div class="row-box">
            <div class="switch-row" style="background:var(--bg-surface);">
              <div class="switch-meta">
                <div class="switch-title">Sonuç Ekranında Online Kayıt Görüşmesi Randevusu Açılsın</div>
                <div class="switch-hint">Veli sonucu gördükten sonra okuldan yüz yüze kayıt görüşmesi saati seçebilir.</div>
              </div>
              <input class="switch-input" type="checkbox" data-bind-check="appointment_config.enabled" ${state.appointment_config.enabled ? 'checked' : ''}>
            </div>
            ${state.appointment_config.enabled ? `
              <div class="grid-3">
                <div class="field">
                  <label class="field-label">Kimler Randevu Alabilir?</label>
                  <select class="select" data-bind="appointment_config.audience">
                    <option value="awarded" ${state.appointment_config.audience === 'awarded' ? 'selected' : ''}>Sadece Burs Kazananlar</option>
                    <option value="scored" ${state.appointment_config.audience === 'scored' ? 'selected' : ''}>Sınava Giren Tüm Adaylar</option>
                    <option value="all" ${state.appointment_config.audience === 'all' ? 'selected' : ''}>Tüm Başvurular</option>
                  </select>
                </div>
                <div class="field">
                  <label class="field-label">Randevu Başlığı</label>
                  <input class="input" data-bind="appointment_config.title" value="${esc(state.appointment_config.title)}">
                </div>
                <div class="field">
                  <label class="field-label">Kaç Saat Öncesine Kadar Değiştirilebilir?</label>
                  <input class="input tabular" type="number" min="0" max="168" data-bind-num="appointment_config.close_hours" value="${esc(state.appointment_config.close_hours)}">
                </div>
              </div>
              <div class="field">
                <label class="field-label">Veliye Randevu Açıklaması</label>
                <input class="input" data-bind="appointment_config.description" value="${esc(state.appointment_config.description)}">
              </div>
            ` : ''}
          </div>
        </div>
      </article>
    `;
  }

  function renderStep6Optic() {
    const totalQ = state.optic_config.default_subjects.reduce((acc, s) => acc + (Number(s.questions) || 0), 0);
    return `
      <article class="section-card">
        <div class="section-head">
          <div>
            <h2 class="section-title">6. Optik Cevap Kâğıdı ve Dersler</h2>
            <p class="section-desc">Kişiye özel QR kodlu optik kâğıt üretimi ve optik okuyucu sonuç değerlendirmesi için ders yapısını girin.</p>
          </div>
        </div>
        <div class="section-body">
          <div class="grid-3">
            <div class="field">
              <label class="field-label">Şık Sayısı</label>
              <select class="select" data-bind-num="optic_config.choices">
                <option value="4" ${Number(state.optic_config.choices) === 4 ? 'selected' : ''}>4 Şıklı (A, B, C, D)</option>
                <option value="5" ${Number(state.optic_config.choices) === 5 ? 'selected' : ''}>5 Şıklı (A, B, C, D, E)</option>
              </select>
            </div>
            <div class="field">
              <label class="field-label">Kitapçık Türleri</label>
              <input class="input mono" id="bookletTypesInput" value="${esc(state.optic_config.booklet_types.join(', '))}" placeholder="A, B">
              <p class="field-hint">Virgülle ayırın (ör. A, B veya A, B, C, D).</p>
            </div>
            <div class="field">
              <label class="field-label">Toplam Soru Sayısı</label>
              <div style="padding-top:6px;"><span class="pill tabular ${totalQ > 160 ? 'is-err' : 'is-ok'}">${totalQ} / 160 Max Soru</span></div>
            </div>
          </div>

          <div class="field">
            <label class="field-label">Optik Kâğıt Üst Açıklaması</label>
            <input class="input" data-bind="optic_config.instructions" value="${esc(state.optic_config.instructions)}">
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center;">
            <strong style="font-size:0.9rem;">Dersler, Soru Sayıları ve Ağırlık Katsayıları</strong>
            <button type="button" class="btn btn-sm" id="btnAddSubject">+ Ders Ekle</button>
          </div>
          <div class="table-wrap">
            <table class="data-table mobile-cards">
              <thead>
                <tr>
                  <th>Ders Adı</th>
                  <th>Soru Sayısı</th>
                  <th>Puan Katsayısı</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                ${state.optic_config.default_subjects.map((s, i) => `
                  <tr>
                    <td data-label="Ders Adı"><input class="input" data-subj-name="${i}" value="${esc(s.name)}"></td>
                    <td data-label="Soru Sayısı"><input class="input tabular" style="width:110px" type="number" min="1" max="100" data-subj-q="${i}" value="${esc(s.questions)}"></td>
                    <td data-label="Puan Katsayısı"><input class="input tabular" style="width:110px" type="number" step="0.1" min="0" max="10" data-subj-w="${i}" value="${esc(s.weight)}"></td>
                    <td data-label="İşlem"><button type="button" class="btn btn-danger btn-xs" data-del-subj="${i}">Sil</button></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>

          <div class="switch-row">
            <div class="switch-meta">
              <div class="switch-title">Bazı sınıflarda ders veya soru sayısı farklı olacak</div>
              <div class="switch-hint">Örneğin 4. sınıflarda 60 soru, 7. sınıflarda 80 soru uygulanacaksa açıp sınıf bazlı düzenleyebilirsiniz.</div>
            </div>
            <input class="switch-input" type="checkbox" data-bind-check="optic_config.per_grade_enabled" ${state.optic_config.per_grade_enabled ? 'checked' : ''}>
          </div>

          ${state.optic_config.per_grade_enabled ? `
            <div style="display:flex; flex-direction:column; gap:10px;">
              ${state.grades.map(g => {
                const list = state.optic_config.grades[g.key] || [];
                return `
                  <div class="row-box">
                    <div class="row-head">
                      <span class="row-title">${esc(g.label)} Dersleri</span>
                      <button type="button" class="btn btn-xs" data-copy-default-grade="${esc(g.key)}">Varsayılanı Kopyala / Ekle</button>
                    </div>
                    ${list.length ? list.map((sub, si) => `
                      <div style="display:flex; gap:8px; align-items:center;">
                        <input class="input" data-gsub-name="${esc(g.key)}:${si}" value="${esc(sub.name)}">
                        <input class="input tabular" style="width:90px" type="number" min="1" max="100" data-gsub-q="${esc(g.key)}:${si}" value="${esc(sub.questions)}">
                        <input class="input tabular" style="width:90px" type="number" step="0.1" min="0" data-gsub-w="${esc(g.key)}:${si}" value="${esc(sub.weight)}">
                        <button type="button" class="btn btn-danger btn-xs" data-del-gsub="${esc(g.key)}:${si}">Sil</button>
                      </div>
                    `).join('') : '<p class="field-hint">Özel ders tanımlanmadı; bu sınıf varsayılan listeyi kullanır.</p>'}
                  </div>
                `;
              }).join('')}
            </div>
          ` : ''}
        </div>
      </article>

      <article class="section-card">
        <div class="section-head">
          <div>
            <h2 class="section-title">Optik Okuyucu Dosya Biçimi</h2>
            <p class="section-desc">Okulunuzdaki optik okuyucu cihazın çıkardığı TXT, CSV veya Excel formatını belirtin.</p>
          </div>
        </div>
        <div class="section-body">
          <div class="grid-2">
            <div class="field">
              <label class="field-label">Kurulum Tercihi</label>
              <select class="select" data-bind="optic_config.reader.mode">
                <option value="center_setup" ${state.optic_config.reader.mode === 'center_setup' ? 'selected' : ''}>Örnek optik çıktıyı merkez ekibe göndereceğim (Otomatik ayarlansın)</option>
                <option value="custom_fixed" ${state.optic_config.reader.mode === 'custom_fixed' ? 'selected' : ''}>Sabit Genişlikli Metin (TXT) formatını şimdiden gireceğim</option>
                <option value="custom_delimited" ${state.optic_config.reader.mode === 'custom_delimited' ? 'selected' : ''}>CSV / Excel sütun numaralarını şimdiden gireceğim</option>
              </select>
            </div>
            <div class="field">
              <label class="field-label">Optik Okuyucu Notu / Marka-Model</label>
              <input class="input" data-bind="optic_config.reader.notes" value="${esc(state.optic_config.reader.notes)}" placeholder="Örn. Sekonic / TestOkur TXT çıktısı">
            </div>
          </div>

          ${state.optic_config.reader.mode === 'custom_fixed' ? `
            <div class="grid-4">
              <div class="field"><label class="field-label">Aday No Başlangıç</label><input class="input tabular" type="number" data-bind-num="optic_config.reader.no_start" value="${esc(state.optic_config.reader.no_start)}"></div>
              <div class="field"><label class="field-label">Aday No Uzunluk</label><input class="input tabular" type="number" data-bind-num="optic_config.reader.no_length" value="${esc(state.optic_config.reader.no_length)}"></div>
              <div class="field"><label class="field-label">Kitapçık Karakteri (0=yok)</label><input class="input tabular" type="number" data-bind-num="optic_config.reader.booklet_start" value="${esc(state.optic_config.reader.booklet_start)}"></div>
              <div class="field"><label class="field-label">Cevap Başlangıcı</label><input class="input tabular" type="number" data-bind-num="optic_config.reader.answers_start" value="${esc(state.optic_config.reader.answers_start)}"></div>
            </div>
          ` : ''}

          ${state.optic_config.reader.mode === 'custom_delimited' ? `
            <div class="grid-4">
              <div class="field"><label class="field-label">Aday No Sütunu</label><input class="input tabular" type="number" data-bind-num="optic_config.reader.no_col" value="${esc(state.optic_config.reader.no_col)}"></div>
              <div class="field"><label class="field-label">Kitapçık Sütunu (0=yok)</label><input class="input tabular" type="number" data-bind-num="optic_config.reader.booklet_col" value="${esc(state.optic_config.reader.booklet_col)}"></div>
              <div class="field"><label class="field-label">Cevap Sütunu</label><input class="input tabular" type="number" data-bind-num="optic_config.reader.answers_col" value="${esc(state.optic_config.reader.answers_col)}"></div>
              <div class="field"><label class="field-label">Çift İşaretleme Karakteri</label><input class="input mono" data-bind="optic_config.reader.double_marks" value="${esc(state.optic_config.reader.double_marks)}"></div>
            </div>
          ` : ''}
        </div>
      </article>
    `;
  }

  function renderStep7WebAndExport() {
    const { errors } = validateState();
    const titleLen = (state.web_page.meta_title || '').length;
    const descLen = (state.web_page.meta_description || '').length;

    return `
      <article class="section-card">
        <div class="section-head">
          <div>
            <h2 class="section-title">7. Web Sayfası Metinleri (/basvurular/bursluluk-sinavi)</h2>
            <p class="section-desc">Ziyaretçilerin web sitenizde göreceği başlık, başvuru şartları ve SSS maddelerini kampüsünüze göre güncelleyin.</p>
          </div>
        </div>
        <div class="section-body">
          <div class="grid-2">
            <div class="field">
              <div class="field-label">
                <span>Google SEO Başlığı</span>
                <span class="pill tabular ${titleLen >= 30 && titleLen <= 60 ? 'is-ok' : 'is-warn'}">${titleLen} / 60 kr</span>
              </div>
              <input class="input" data-bind="web_page.meta_title" value="${esc(state.web_page.meta_title)}">
            </div>
            <div class="field">
              <label class="field-label">Üst Kapak Alt Başlığı</label>
              <input class="input" data-bind="web_page.hero_subtitle" value="${esc(state.web_page.hero_subtitle)}">
            </div>
          </div>

          <div class="field">
            <div class="field-label">
              <span>Google Arama Açıklaması (Meta Description)</span>
              <span class="pill tabular ${descLen >= 70 && descLen <= 160 ? 'is-ok' : 'is-warn'}">${descLen} / 160 kr</span>
            </div>
            <textarea class="textarea" style="min-height:64px;" data-bind="web_page.meta_description">${esc(state.web_page.meta_description)}</textarea>
          </div>

          <div class="grid-2">
            <div class="field">
              <label class="field-label">Sayfa Ana Başlığı (Hero)</label>
              <input class="input" data-bind="web_page.hero_title" value="${esc(state.web_page.hero_title)}">
            </div>
            <div class="field">
              <label class="field-label">Kapak Tanıtım Metni</label>
              <textarea class="textarea" data-bind="web_page.hero_description">${esc(state.web_page.hero_description)}</textarea>
            </div>
          </div>

          <div class="grid-2">
            <div class="field">
              <label class="field-label">Uygunluk Kriterleri Metni</label>
              <textarea class="textarea" data-bind="web_page.eligibility_text">${esc(state.web_page.eligibility_text)}</textarea>
            </div>
            <div class="field">
              <label class="field-label">Başvuru Şartları Metni</label>
              <textarea class="textarea" data-bind="web_page.conditions_text">${esc(state.web_page.conditions_text)}</textarea>
            </div>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center;">
            <strong style="font-size:0.9rem;">Sıkça Sorulan Sorular (SSS)</strong>
            <button type="button" class="btn btn-sm" id="btnAddFaq">+ Soru Ekle</button>
          </div>
          ${state.web_page.faq.map((f, i) => `
            <div class="row-box">
              <div class="row-head">
                <span class="row-title">Soru #${i + 1}</span>
                <button type="button" class="btn btn-danger btn-xs" data-del-faq="${i}">Sil</button>
              </div>
              <input class="input" data-faq-q="${i}" value="${esc(f.question)}" placeholder="Soru">
              <textarea class="textarea" style="min-height:64px;" data-faq-a="${i}" placeholder="Yanıt">${esc(f.answer)}</textarea>
            </div>
          `).join('')}
        </div>
      </article>

      <article class="section-card">
        <div class="section-head">
          <div>
            <h2 class="section-title">Kontrol Listesi ve Gönderim / İndirme</h2>
            <p class="section-desc">Tüm bilgiler hazır olduğunda gönderim veya dosya indirme işlemini gerçekleştirin.</p>
          </div>
          <span class="pill ${errors.length ? 'is-warn' : 'is-ok'}">${errors.length ? `${errors.length} Eksik Kontrol` : 'Kuruluma Hazır'}</span>
        </div>
        <div class="section-body">
          ${errors.length ? `
            <div class="notice is-warn">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>
              <div>
                <strong>Göndermeden önce tamamlanması gereken noktalar:</strong>
                <ul style="margin:6px 0 0 18px; padding:0;">${errors.map(e => `<li>${esc(e)}</li>`).join('')}</ul>
              </div>
            </div>
          ` : `
            <div class="notice is-ok">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
              <div><strong>Tüm zorunlu alanlar doğrulandı.</strong> Paket hem Genefect Bursluluk Modülü hem de Web Sayfası kurulumu için eksiksiz.</div>
            </div>
          `}

          <div id="submitStatusBox" class="notice is-info">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
            <div>
              ${OFFLINE_MODE
                ? '<strong>Çevrimdışı WhatsApp Sürümü:</strong> Aşağıdan <strong>".json Kurulum Paketi İndir"</strong> tuşuna basıp inen dosyayı WhatsApp’tan merkez sorumluya gönderiniz.'
                : hasDirectBackend()
                  ? '<strong>Online Web Sürümü:</strong> <strong>"Bilgileri Merkeze Gönder"</strong> tuşuna basarak verileri doğrudan merkeze iletebilir, ayrıca yedek olarak .json dosyasını indirebilirsiniz.'
                  : '<strong>Mobil &amp; Web Paylaşım Sürümü:</strong> Telefonda <strong>"Telefondan WhatsApp ile Paketi Gönder"</strong> tuşuna basarak hem özeti hem kurulum dosyasını tek dokunuşla WhatsApp’tan iletebilirsiniz.'}
            </div>
          </div>

          <div style="display:flex; flex-wrap:wrap; gap:10px;" class="no-print">
            ${hasDirectBackend() ? `<button type="button" class="btn btn-primary" id="btnSubmitOnline">Bilgileri Merkeze Gönder</button>` : ''}
            <button type="button" class="btn ${!hasDirectBackend() ? 'btn-primary' : 'btn-ok'}" id="btnShareMobile">Telefondan WhatsApp ile Paketi Gönder</button>
            <a class="btn btn-ok" id="btnWaDirect" target="_blank" rel="noopener noreferrer" href="https://wa.me/?text=${encodeURIComponent(buildWhatsappSummaryText())}">WhatsApp Uygulamasına Özet Gönder</a>
            <button type="button" class="btn ${OFFLINE_MODE ? 'btn-ok' : ''}" id="btnDownloadJson">.json Kurulum Paketi İndir</button>
            <button type="button" class="btn" id="btnCopyWhatsapp">WhatsApp Özeti Kopyala</button>
            <button type="button" class="btn" id="btnToggleJsonBox">JSON Kodunu Ekranda Göster / Kopyala</button>
            <button type="button" class="btn" id="btnPrintSummary">Yazdır / PDF Al</button>
          </div>

          <div id="jsonCodePanel" class="no-print" hidden style="border-top:1px solid var(--border-default); padding-top:14px;">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px; flex-wrap:wrap;">
              <strong style="font-size:0.875rem;">Ham Kurulum JSON Paketi (Dosya indirilemezse buradan kopyalayın)</strong>
              <button type="button" class="btn btn-sm btn-primary" id="btnCopyRawJson">Tüm JSON'u Kopyala</button>
            </div>
            <textarea id="rawJsonTextarea" class="textarea mono" readonly style="min-height:180px; font-size:0.78rem;">${esc(JSON.stringify(buildExportPackage(), null, 2))}</textarea>
          </div>

          <div style="border-top:1px solid var(--border-default); padding-top:14px;">
            <strong style="font-size:0.875rem;">Hızlı Özet Tablosu</strong>
            <pre class="mono" style="margin:8px 0 0; padding:12px; background:var(--bg-subtle); border:1px solid var(--border-default); border-radius:var(--radius-md); font-size:0.8rem; white-space:pre-wrap;">${esc(buildWhatsappSummaryText())}</pre>
          </div>
        </div>
      </article>
    `;
  }

  function setNested(path, val) {
    const parts = path.split('.');
    let cur = state;
    for (let i = 0; i < parts.length - 1; i++) cur = cur[parts[i]];
    cur[parts[parts.length - 1]] = val;
    persistDraft();
  }

  function bindStepEvents(root) {
    // Generic bindings
    root.querySelectorAll('[data-bind]').forEach(el => {
      el.addEventListener('input', () => {
        setNested(el.dataset.bind, el.value);
        if (el.dataset.bind === 'general.candidate_prefix') {
          el.value = el.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
          setNested(el.dataset.bind, el.value);
        }
      });
      el.addEventListener('change', () => {
        setNested(el.dataset.bind, el.value);
        if (['general.applications_open_at', 'general.applications_close_at', 'general.results_at', 'optic_config.reader.mode', 'web_page.meta_title', 'web_page.meta_description', 'notifications.sms_body'].includes(el.dataset.bind)) {
          renderStep();
          renderStepper();
        }
      });
    });

    root.querySelectorAll('[data-bind-num]').forEach(el => {
      el.addEventListener('change', () => {
        setNested(el.dataset.bindNum, Number(el.value));
        if (el.dataset.bindNum === 'optic_config.choices') renderStep();
      });
    });

    root.querySelectorAll('[data-bind-check]').forEach(el => {
      el.addEventListener('change', () => {
        setNested(el.dataset.bindCheck, el.checked);
        renderStep();
      });
    });

    // Step 1 campus switch
    root.querySelectorAll('[data-campus]').forEach(btn => {
      btn.addEventListener('click', () => switchCampus(btn.dataset.campus));
    });

    // Step 2 grades & presets
    root.querySelectorAll('[data-preset]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.grades = GRADE_PRESETS[btn.dataset.preset].map(g => ({ ...g }));
        persistDraft();
        renderStep();
      });
    });
    root.querySelectorAll('[data-grade-key]').forEach(el => {
      el.addEventListener('input', () => { state.grades[Number(el.dataset.gradeKey)].key = el.value; persistDraft(); });
    });
    root.querySelectorAll('[data-grade-label]').forEach(el => {
      el.addEventListener('input', () => { state.grades[Number(el.dataset.gradeLabel)].label = el.value; persistDraft(); });
    });
    root.querySelectorAll('[data-del-grade]').forEach(btn => {
      btn.addEventListener('click', () => { state.grades.splice(Number(btn.dataset.delGrade), 1); persistDraft(); renderStep(); });
    });
    const addGrade = root.querySelector('#btnAddGrade');
    if (addGrade) addGrade.addEventListener('click', () => { state.grades.push({ key: '', label: '' }); persistDraft(); renderStep(); });

    // Step 2 sessions
    const addSess = root.querySelector('#btnAddSession');
    if (addSess) addSess.addEventListener('click', () => {
      const last = state.sessions[state.sessions.length - 1] || {};
      state.sessions.push({ campus: last.campus || '', starts_at: last.starts_at || '', entry_at: last.entry_at || '', capacity: last.capacity || 200, grade_keys: [], is_active: true });
      persistDraft(); renderStep();
    });
    root.querySelectorAll('[data-del-sess]').forEach(b => b.addEventListener('click', () => { state.sessions.splice(Number(b.dataset.delSess), 1); persistDraft(); renderStep(); }));
    root.querySelectorAll('[data-sess-active]').forEach(b => b.addEventListener('change', () => { state.sessions[Number(b.dataset.sessActive)].is_active = b.checked; persistDraft(); }));
    root.querySelectorAll('[data-sess-campus]').forEach(b => b.addEventListener('input', () => { state.sessions[Number(b.dataset.sessCampus)].campus = b.value; persistDraft(); }));
    root.querySelectorAll('[data-sess-start]').forEach(b => b.addEventListener('change', () => { state.sessions[Number(b.dataset.sessStart)].starts_at = b.value; persistDraft(); renderStepper(); }));
    root.querySelectorAll('[data-sess-entry]').forEach(b => b.addEventListener('change', () => { state.sessions[Number(b.dataset.sessEntry)].entry_at = b.value; persistDraft(); }));
    root.querySelectorAll('[data-sess-cap]').forEach(b => b.addEventListener('change', () => { state.sessions[Number(b.dataset.sessCap)].capacity = Number(b.value); persistDraft(); }));
    root.querySelectorAll('[data-sess-grade]').forEach(b => b.addEventListener('click', () => {
      const [si, gk] = b.dataset.sessGrade.split(':');
      const arr = state.sessions[Number(si)].grade_keys || [];
      state.sessions[Number(si)].grade_keys = arr.includes(gk) ? arr.filter(x => x !== gk) : [...arr, gk];
      persistDraft(); renderStep();
    }));

    // Step 2 rooms
    const addRoom = root.querySelector('#btnAddRoom');
    if (addRoom) addRoom.addEventListener('click', () => { state.rooms.items.push({ name: `Salon ${state.rooms.items.length + 1}`, capacity: 24, gender: '', grade_keys: [] }); persistDraft(); renderStep(); });
    root.querySelectorAll('[data-del-room]').forEach(b => b.addEventListener('click', () => { state.rooms.items.splice(Number(b.dataset.delRoom), 1); persistDraft(); renderStep(); }));
    root.querySelectorAll('[data-room-name]').forEach(b => b.addEventListener('input', () => { state.rooms.items[Number(b.dataset.roomName)].name = b.value; persistDraft(); }));
    root.querySelectorAll('[data-room-cap]').forEach(b => b.addEventListener('change', () => { state.rooms.items[Number(b.dataset.roomCap)].capacity = Number(b.value); persistDraft(); }));
    root.querySelectorAll('[data-room-gender]').forEach(b => b.addEventListener('change', () => { state.rooms.items[Number(b.dataset.roomGender)].gender = b.value; persistDraft(); }));

    // Step 3 fields & consents
    root.querySelectorAll('[data-field-label]').forEach(el => el.addEventListener('input', () => { state.form_config.fields[el.dataset.fieldLabel].label = el.value; persistDraft(); }));
    root.querySelectorAll('[data-field-en]').forEach(el => el.addEventListener('change', () => {
      const k = el.dataset.fieldEn;
      state.form_config.fields[k].enabled = el.checked;
      if (!el.checked) state.form_config.fields[k].required = false;
      persistDraft(); renderStep();
    }));
    root.querySelectorAll('[data-field-req]').forEach(el => el.addEventListener('change', () => { state.form_config.fields[el.dataset.fieldReq].required = el.checked; persistDraft(); }));

    const addST = root.querySelector('#btnAddSchoolType');
    if (addST) addST.addEventListener('click', () => {
      const v = root.querySelector('#newSchoolType').value.trim();
      if (v) { state.form_config.school_types.push(v); persistDraft(); renderStep(); }
    });
    root.querySelectorAll('[data-del-st]').forEach(b => b.addEventListener('click', () => { state.form_config.school_types.splice(Number(b.dataset.delSt), 1); persistDraft(); renderStep(); }));

    const addHF = root.querySelector('#btnAddHeardFrom');
    if (addHF) addHF.addEventListener('click', () => {
      const v = root.querySelector('#newHeardFrom').value.trim();
      if (v) { state.form_config.heard_from.push(v); persistDraft(); renderStep(); }
    });
    root.querySelectorAll('[data-del-hf]').forEach(b => b.addEventListener('click', () => { state.form_config.heard_from.splice(Number(b.dataset.delHf), 1); persistDraft(); renderStep(); }));

    const addCons = root.querySelector('#btnAddConsent');
    if (addCons) addCons.addEventListener('click', () => { state.form_config.consents.push({ key: 'custom_' + Date.now(), label: '', url: '', required: false, marketing: false }); persistDraft(); renderStep(); });
    root.querySelectorAll('[data-consent-label]').forEach(b => b.addEventListener('input', () => { state.form_config.consents[Number(b.dataset.consentLabel)].label = b.value; persistDraft(); }));
    root.querySelectorAll('[data-consent-url]').forEach(b => b.addEventListener('input', () => { state.form_config.consents[Number(b.dataset.consentUrl)].url = b.value; persistDraft(); }));
    root.querySelectorAll('[data-consent-req]').forEach(b => b.addEventListener('change', () => { state.form_config.consents[Number(b.dataset.consentReq)].required = b.checked; persistDraft(); }));
    root.querySelectorAll('[data-consent-mkt]').forEach(b => b.addEventListener('change', () => { state.form_config.consents[Number(b.dataset.consentMkt)].marketing = b.checked; persistDraft(); }));
    root.querySelectorAll('[data-del-consent]').forEach(b => b.addEventListener('click', () => { state.form_config.consents.splice(Number(b.dataset.delConsent), 1); persistDraft(); renderStep(); }));

    // Step 4 bring items, SMS vars, notify emails
    const addBring = root.querySelector('#btnAddBringItem');
    if (addBring) addBring.addEventListener('click', () => {
      const v = root.querySelector('#newBringItem').value.trim();
      if (v && state.ticket_config.bring_items.length < 12) { state.ticket_config.bring_items.push(v); persistDraft(); renderStep(); }
    });
    root.querySelectorAll('[data-del-bring]').forEach(b => b.addEventListener('click', () => { state.ticket_config.bring_items.splice(Number(b.dataset.delBring), 1); persistDraft(); renderStep(); }));

    root.querySelectorAll('[data-sms-var]').forEach(b => b.addEventListener('click', () => {
      const ta = root.querySelector('#smsBodyInput');
      if (!ta) return;
      state.notifications.sms_body = (state.notifications.sms_body || '') + ' ' + b.dataset.smsVar;
      persistDraft(); renderStep();
    }));

    const addEmail = root.querySelector('#btnAddNotifyEmail');
    if (addEmail) addEmail.addEventListener('click', () => {
      const v = root.querySelector('#newNotifyEmail').value.trim();
      if (v && v.includes('@')) { state.notifications.notify_emails.push(v); persistDraft(); renderStep(); renderStepper(); }
    });
    root.querySelectorAll('[data-del-email]').forEach(b => b.addEventListener('click', () => { state.notifications.notify_emails.splice(Number(b.dataset.delEmail), 1); persistDraft(); renderStep(); renderStepper(); }));

    // Step 5 tiers
    const addTier = root.querySelector('#btnAddTier');
    if (addTier) addTier.addEventListener('click', () => { state.tiers.push({ name: '%15 burs', rate: 15, default_quota: 10, min_score: '', quota: {} }); persistDraft(); renderStep(); });
    root.querySelectorAll('[data-del-tier]').forEach(b => b.addEventListener('click', () => { state.tiers.splice(Number(b.dataset.delTier), 1); persistDraft(); renderStep(); }));
    root.querySelectorAll('[data-tier-name]').forEach(b => b.addEventListener('input', () => { state.tiers[Number(b.dataset.tierName)].name = b.value; persistDraft(); }));
    root.querySelectorAll('[data-tier-rate]').forEach(b => b.addEventListener('change', () => { state.tiers[Number(b.dataset.tierRate)].rate = Number(b.value); persistDraft(); }));
    root.querySelectorAll('[data-tier-quota]').forEach(b => b.addEventListener('change', () => { state.tiers[Number(b.dataset.tierQuota)].default_quota = b.value === '' ? null : Number(b.value); persistDraft(); }));
    root.querySelectorAll('[data-tier-min]').forEach(b => b.addEventListener('change', () => { state.tiers[Number(b.dataset.tierMin)].min_score = b.value === '' ? null : Number(b.value); persistDraft(); }));
    root.querySelectorAll('[data-tier-gq]').forEach(b => b.addEventListener('change', () => {
      const [ti, gk] = b.dataset.tierGq.split(':');
      const tier = state.tiers[Number(ti)];
      if (!tier.quota) tier.quota = {};
      if (b.value === '') delete tier.quota[gk];
      else tier.quota[gk] = Number(b.value);
      persistDraft();
    }));

    // Step 6 optic subjects
    const bkInput = root.querySelector('#bookletTypesInput');
    if (bkInput) bkInput.addEventListener('change', () => {
      state.optic_config.booklet_types = bkInput.value.split(',').map(x => x.trim().toUpperCase()).filter(Boolean).slice(0, 6);
      persistDraft();
    });
    const addSubj = root.querySelector('#btnAddSubject');
    if (addSubj) addSubj.addEventListener('click', () => { state.optic_config.default_subjects.push({ name: 'İngilizce', questions: 10, weight: 1 }); persistDraft(); renderStep(); });
    root.querySelectorAll('[data-del-subj]').forEach(b => b.addEventListener('click', () => { state.optic_config.default_subjects.splice(Number(b.dataset.delSubj), 1); persistDraft(); renderStep(); renderStepper(); }));
    root.querySelectorAll('[data-subj-name]').forEach(b => b.addEventListener('input', () => { state.optic_config.default_subjects[Number(b.dataset.subjName)].name = b.value; persistDraft(); }));
    root.querySelectorAll('[data-subj-q]').forEach(b => b.addEventListener('change', () => { state.optic_config.default_subjects[Number(b.dataset.subjQ)].questions = Number(b.value); persistDraft(); renderStep(); renderStepper(); }));
    root.querySelectorAll('[data-subj-w]').forEach(b => b.addEventListener('change', () => { state.optic_config.default_subjects[Number(b.dataset.subjW)].weight = Number(b.value); persistDraft(); }));

    root.querySelectorAll('[data-copy-default-grade]').forEach(b => b.addEventListener('click', () => {
      const gk = b.dataset.copyDefaultGrade;
      state.optic_config.grades[gk] = state.optic_config.default_subjects.map(s => ({ ...s }));
      persistDraft(); renderStep();
    }));
    root.querySelectorAll('[data-gsub-name]').forEach(b => b.addEventListener('input', () => { const [g, i] = b.dataset.gsubName.split(':'); state.optic_config.grades[g][Number(i)].name = b.value; persistDraft(); }));
    root.querySelectorAll('[data-gsub-q]').forEach(b => b.addEventListener('change', () => { const [g, i] = b.dataset.gsubQ.split(':'); state.optic_config.grades[g][Number(i)].questions = Number(b.value); persistDraft(); }));
    root.querySelectorAll('[data-gsub-w]').forEach(b => b.addEventListener('change', () => { const [g, i] = b.dataset.gsubW.split(':'); state.optic_config.grades[g][Number(i)].weight = Number(b.value); persistDraft(); }));
    root.querySelectorAll('[data-del-gsub]').forEach(b => b.addEventListener('click', () => { const [g, i] = b.dataset.delGsub.split(':'); state.optic_config.grades[g].splice(Number(i), 1); persistDraft(); renderStep(); }));

    // Step 7 FAQ & export buttons
    const addFaq = root.querySelector('#btnAddFaq');
    if (addFaq) addFaq.addEventListener('click', () => { state.web_page.faq.push({ question: '', answer: '' }); persistDraft(); renderStep(); });
    root.querySelectorAll('[data-del-faq]').forEach(b => b.addEventListener('click', () => { state.web_page.faq.splice(Number(b.dataset.delFaq), 1); persistDraft(); renderStep(); }));
    root.querySelectorAll('[data-faq-q]').forEach(b => b.addEventListener('input', () => { state.web_page.faq[Number(b.dataset.faqQ)].question = b.value; persistDraft(); }));
    root.querySelectorAll('[data-faq-a]').forEach(b => b.addEventListener('input', () => { state.web_page.faq[Number(b.dataset.faqA)].answer = b.value; persistDraft(); }));

    const btnDl = root.querySelector('#btnDownloadJson');
    if (btnDl) btnDl.addEventListener('click', downloadJsonPackage);

    const btnShare = root.querySelector('#btnShareMobile');
    if (btnShare) btnShare.addEventListener('click', shareMobilePackage);

    const btnSub = root.querySelector('#btnSubmitOnline');
    if (btnSub) btnSub.addEventListener('click', submitOnlinePackage);

    const btnWa = root.querySelector('#btnCopyWhatsapp');
    if (btnWa) btnWa.addEventListener('click', async () => {
      if (await safeCopyText(buildWhatsappSummaryText())) {
        showToast('Özet metin panoya kopyalandı; WhatsApp’a yapıştırabilirsiniz.', 'ok');
      } else {
        showToast('Pano izni alınamadı.', 'err');
      }
    });

    const btnToggleJson = root.querySelector('#btnToggleJsonBox');
    const jsonPanel = root.querySelector('#jsonCodePanel');
    if (btnToggleJson && jsonPanel) {
      btnToggleJson.addEventListener('click', () => {
        jsonPanel.hidden = !jsonPanel.hidden;
      });
    }

    const btnCopyRaw = root.querySelector('#btnCopyRawJson');
    if (btnCopyRaw) btnCopyRaw.addEventListener('click', async () => {
      const raw = JSON.stringify(buildExportPackage(), null, 2);
      if (await safeCopyText(raw)) {
        showToast('Tüm JSON kurulum paketi panoya kopyalandı.', 'ok');
      } else {
        const ta = root.querySelector('#rawJsonTextarea');
        if (ta) { ta.focus(); ta.select(); }
        showToast('Otomatik kopyalanamadı; metin seçildi, el ile kopyalayabilirsiniz.', 'err');
      }
    });

    const btnPrint = root.querySelector('#btnPrintSummary');
    if (btnPrint) btnPrint.addEventListener('click', () => window.print());
  }

  function renderAll() {
    renderStepper();
    renderStep();
  }

  document.getElementById('btnPrev').addEventListener('click', () => {
    if (activeStep > 0) { activeStep--; renderAll(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  });
  document.getElementById('btnNext').addEventListener('click', () => {
    if (activeStep < STEPS.length - 1) {
      activeStep++;
      renderAll();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (hasDirectBackend()) {
      submitOnlinePackage();
    } else {
      shareMobilePackage();
    }
  });
  document.getElementById('btnJumpExport').addEventListener('click', () => {
    activeStep = STEPS.length - 1;
    renderAll();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  document.getElementById('btnResetDraft').addEventListener('click', () => {
    if (window.confirm('Bu kampüs için girilen tüm alanlar varsayılan değerlere sıfırlansın mı?')) {
      safeRemoveItem(storageKey(state.meta.campus_key));
      state = createDefaultState(state.meta.campus_key);
      activeStep = 0;
      renderAll();
      showToast('Taslak sıfırlandı.', 'ok');
    }
  });

  try {
    renderAll();
  } catch (err) {
    const sc = document.getElementById('stepContainer');
    if (sc) {
      sc.innerHTML = '<div class="section-card"><div class="section-body"><div class="notice is-error"><div><strong>Form başlatılırken bir hata oluştu:</strong> ' + esc(err && err.message ? err.message : String(err)) + '</div></div></div></div>';
    }
  }
})();
