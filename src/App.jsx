import { useEffect, useMemo, useRef, useState } from "react";
import { Html5Qrcode } from "html5-qrcode";

const translations = {
  it: {
    appName: "CMF Inventory",
    subtitle: "Sistema interno prodotti",
    guestLogin: "Entra come guest",
    accountLogin: "Accesso account",
    email: "Email",
    password: "Password",
    login: "Accedi",
    logout: "Esci",
    guest: "Guest",
    admin: "Admin",
    staff: "Staff",
    family: "Family",
    search: "Cerca",
    scanSearch: "Scansiona o cerca barcode",
    barcode: "Barcode",
    category: "Categoria",
    supplier: "Fornitore",
    quantity: "Quantità",
    purchasePrice: "Prezzo acquisto",
    sellingPrice: "Prezzo vendita",
    lastStockIn: "Ultimo carico",
    description: "Descrizione",
    addProduct: "Aggiungi prodotto",
    editProduct: "Modifica prodotto",
    save: "Salva",
    cancel: "Annulla",
    productName: "Nome prodotto",
    uploadImage: "Carica immagini",
    noPermission: "Guest può solo vedere, non modificare",
    autofill: "Se il barcode esiste già, i dati vengono compilati automaticamente",
    notFound: "Prodotto non trovato",
    invalidCredentials: "Credenziali non valide",
    showPurchase: "Mostra prezzi acquisto",
    hidePurchase: "Nascondi prezzi acquisto",
    language: "Lingua",
    guestHint: "Guest può solo cercare e vedere i prodotti",
    accountHint: "Gli account possono aggiungere o modificare prodotti",
    imagePreview: "Anteprima immagini",
    chooseMode: "Scegli modalità",
    newProduct: "Nuovo prodotto",
    startScan: "Avvia scansione",
    stopScan: "Ferma scansione",
    productsTab: "Prodotti",
    categoriesTab: "Categorie",
    suppliersTab: "Fornitori",
    totalProducts: "Totale prodotti",
    totalCategories: "Totale categorie",
    totalSuppliers: "Totale fornitori",
    viewProducts: "Vedi prodotti",
    back: "Indietro",
    cameraHint: "Consenti l’accesso alla fotocamera se richiesto",
    loginWelcome: "Gestione prodotti, categorie e fornitori",
    scannerArea: "Scanner barcode",
    deleteProduct: "Elimina prodotto",
    removeImage: "Rimuovi immagine",
    confirmDelete: "Sei sicura di voler eliminare questo prodotto?",
  },
  zh: {
    appName: "CMF 库存系统",
    subtitle: "内部产品管理系统",
    guestLogin: "以 guest 进入",
    accountLogin: "账号登录",
    email: "邮箱",
    password: "密码",
    login: "登录",
    logout: "退出",
    guest: "访客",
    admin: "管理员",
    staff: "员工",
    family: "家人",
    search: "搜索",
    scanSearch: "扫码或搜索条码",
    barcode: "条码",
    category: "分类",
    supplier: "供应商",
    quantity: "数量",
    purchasePrice: "进价",
    sellingPrice: "售价",
    lastStockIn: "最后入库时间",
    description: "描述",
    addProduct: "新增产品",
    editProduct: "编辑产品",
    save: "保存",
    cancel: "取消",
    productName: "产品名称",
    uploadImage: "上传图片",
    noPermission: "guest 只能查看，不能修改",
    autofill: "如果条码已存在，会自动带出资料",
    notFound: "未找到产品",
    invalidCredentials: "账号或密码错误",
    showPurchase: "显示进价",
    hidePurchase: "隐藏进价",
    language: "语言",
    guestHint: "guest 只能搜索和查看商品",
    accountHint: "有账号的用户可以新增或修改商品",
    imagePreview: "图片预览",
    chooseMode: "选择模式",
    newProduct: "新产品",
    startScan: "开始扫码",
    stopScan: "停止扫码",
    productsTab: "产品",
    categoriesTab: "分类",
    suppliersTab: "供应商",
    totalProducts: "产品总数",
    totalCategories: "分类总数",
    totalSuppliers: "供应商总数",
    viewProducts: "查看产品",
    back: "返回",
    cameraHint: "如果浏览器提示相机权限，请点允许",
    loginWelcome: "管理产品、分类和供应商",
    scannerArea: "条码扫描区",
    deleteProduct: "删除产品",
    removeImage: "删除图片",
    confirmDelete: "确定要删除这个产品吗？",
  },
  bn: {
    appName: "CMF ইনভেন্টরি",
    subtitle: "অভ্যন্তরীণ পণ্য ব্যবস্থাপনা",
    guestLogin: "গেস্ট হিসেবে ঢুকুন",
    accountLogin: "অ্যাকাউন্ট লগইন",
    email: "ইমেইল",
    password: "পাসওয়ার্ড",
    login: "লগইন",
    logout: "লগআউট",
    guest: "গেস্ট",
    admin: "অ্যাডমিন",
    staff: "স্টাফ",
    family: "পরিবার",
    search: "খুঁজুন",
    scanSearch: "বারকোড স্ক্যান বা খুঁজুন",
    barcode: "বারকোড",
    category: "ক্যাটাগরি",
    supplier: "সরবরাহকারী",
    quantity: "পরিমাণ",
    purchasePrice: "ক্রয়মূল্য",
    sellingPrice: "বিক্রয়মূল্য",
    lastStockIn: "শেষ স্টক ইন",
    description: "বর্ণনা",
    addProduct: "পণ্য যোগ করুন",
    editProduct: "পণ্য সম্পাদনা করুন",
    save: "সংরক্ষণ করুন",
    cancel: "বাতিল",
    productName: "পণ্যের নাম",
    uploadImage: "ছবি আপলোড করুন",
    noPermission: "গেস্ট শুধু দেখতে পারবে, বদলাতে পারবে না",
    autofill: "বারকোড আগে থাকলে তথ্য নিজে থেকে ভরে যাবে",
    notFound: "পণ্য পাওয়া যায়নি",
    invalidCredentials: "ইমেইল বা পাসওয়ার্ড ভুল",
    showPurchase: "ক্রয়মূল্য দেখান",
    hidePurchase: "ক্রয়মূল্য লুকান",
    language: "ভাষা",
    guestHint: "গেস্ট শুধু খুঁজে দেখতে পারবে",
    accountHint: "অ্যাকাউন্টধারীরা পণ্য যোগ বা সম্পাদনা করতে পারবে",
    imagePreview: "ছবির প্রিভিউ",
    chooseMode: "মোড বেছে নিন",
    newProduct: "নতুন পণ্য",
    startScan: "স্ক্যান শুরু করুন",
    stopScan: "স্ক্যান বন্ধ করুন",
    productsTab: "পণ্য",
    categoriesTab: "ক্যাটাগরি",
    suppliersTab: "সরবরাহকারী",
    totalProducts: "মোট পণ্য",
    totalCategories: "মোট ক্যাটাগরি",
    totalSuppliers: "মোট সরবরাহকারী",
    viewProducts: "পণ্য দেখুন",
    back: "ফিরে যান",
    cameraHint: "ক্যামেরা অনুমতি চাইলে Allow দিন",
    loginWelcome: "পণ্য, ক্যাটাগরি ও সরবরাহকারী পরিচালনা",
    scannerArea: "বারকোড স্ক্যানার",
    deleteProduct: "পণ্য মুছুন",
    removeImage: "ছবি মুছুন",
    confirmDelete: "আপনি কি এই পণ্যটি মুছতে চান?",
  },
  ur: {
    appName: "CMF انوینٹری",
    subtitle: "اندرونی پروڈکٹ مینجمنٹ",
    guestLogin: "گيسٹ کے طور پر داخل ہوں",
    accountLogin: "اکاؤنٹ لاگ اِن",
    email: "ای میل",
    password: "پاس ورڈ",
    login: "لاگ اِن",
    logout: "لاگ آؤٹ",
    guest: "گيسٹ",
    admin: "ایڈمن",
    staff: "اسٹاف",
    family: "خاندان",
    search: "تلاش کریں",
    scanSearch: "بارکوڈ اسکین یا تلاش کریں",
    barcode: "بارکوڈ",
    category: "کیٹیگری",
    supplier: "سپلائر",
    quantity: "مقدار",
    purchasePrice: "خرید قیمت",
    sellingPrice: "فروخت قیمت",
    lastStockIn: "آخری اسٹاک اِن",
    description: "تفصیل",
    addProduct: "پروڈکٹ شامل کریں",
    editProduct: "پروڈکٹ میں ترمیم کریں",
    save: "محفوظ کریں",
    cancel: "منسوخ کریں",
    productName: "پروڈکٹ کا نام",
    uploadImage: "تصاویر اپلوڈ کریں",
    noPermission: "گيسٹ صرف دیکھ سکتا ہے، تبدیل نہیں کر سکتا",
    autofill: "اگر بارکوڈ پہلے سے موجود ہو تو معلومات خود بھر جائیں گی",
    notFound: "پروڈکٹ نہیں ملی",
    invalidCredentials: "ای میل یا پاس ورڈ غلط ہے",
    showPurchase: "خرید قیمت دکھائیں",
    hidePurchase: "خرید قیمت چھپائیں",
    language: "زبان",
    guestHint: "گيسٹ صرف تلاش اور دیکھ سکتا ہے",
    accountHint: "اکاؤنٹ والے صارفین شامل یا ترمیم کر سکتے ہیں",
    imagePreview: "تصویر پیش نظارہ",
    chooseMode: "موڈ منتخب کریں",
    newProduct: "نئی پروڈکٹ",
    startScan: "اسکین شروع کریں",
    stopScan: "اسکین بند کریں",
    productsTab: "پروڈکٹس",
    categoriesTab: "کیٹیگریز",
    suppliersTab: "سپلائرز",
    totalProducts: "کل پروڈکٹس",
    totalCategories: "کل کیٹیگریز",
    totalSuppliers: "کل سپلائرز",
    viewProducts: "پروڈکٹس دیکھیں",
    back: "واپس",
    cameraHint: "اگر کیمرہ اجازت مانگے تو Allow کریں",
    loginWelcome: "پروڈکٹس، کیٹیگریز اور سپلائرز مینج کریں",
    scannerArea: "بارکوڈ اسکینر",
    deleteProduct: "پروڈکٹ حذف کریں",
    removeImage: "تصویر حذف کریں",
    confirmDelete: "کیا آپ واقعی یہ پروڈکٹ حذف کرنا چاہتے ہیں؟",
  },
};

const demoUsers = [
  { email: "admin@cmf.it", password: "123456", role: "admin", name: "Elisa" },
  { email: "staff@cmf.it", password: "123456", role: "staff", name: "Rahim" },
  { email: "family@cmf.it", password: "123456", role: "family", name: "Yaya" },
];

const initialProducts = [
  {
    id: 1,
    name: "Set giardino in acciaio grigio",
    barcode: "8015361982843",
    category: "Giardino",
    supplier: "General Trade",
    quantity: 18,
    purchasePrice: 62.5,
    sellingPrice: 99.99,
    lastStockIn: "2026-04-16",
    description: "Set da giardino in acciaio, colore grigio.",
    images: ["https://placehold.co/600x400?text=CMF+Product"],
  },
  {
    id: 2,
    name: "Bilancia digitale da cucina",
    barcode: "8050000001122",
    category: "Cucina",
    supplier: "Casa Home",
    quantity: 55,
    purchasePrice: 6.3,
    sellingPrice: 12.99,
    lastStockIn: "2026-04-10",
    description: "Bilancia digitale compatta per cucina.",
    images: ["https://placehold.co/600x400?text=Kitchen+Scale"],
  },
];

const emptyForm = {
  id: null,
  name: "",
  barcode: "",
  category: "",
  supplier: "",
  quantity: "",
  purchasePrice: "",
  sellingPrice: "",
  lastStockIn: "",
  description: "",
  images: [],
};

function App() {
  const [language, setLanguage] = useState("it");
  const [user, setUser] = useState(null);
  const [loginMode, setLoginMode] = useState("guest");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [products, setProducts] = useState(initialProducts);
  const [query, setQuery] = useState("");
  const [scanQuery, setScanQuery] = useState("");
  const [scanResult, setScanResult] = useState(null);
  const [showPurchase, setShowPurchase] = useState(true);
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(false);
  const [scannerOpen, setScannerOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState("products");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedSupplier, setSelectedSupplier] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);

  const scannerRef = useRef(null);
  const scannerElementId = "barcode-reader";

  const t = translations[language];
  const isRtl = language === "ur";
  const canEdit = user && user.role !== "guest";

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter((p) =>
      [p.name, p.barcode, p.category, p.supplier, p.description]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [products, query]);

  const categories = useMemo(() => {
    return [...new Set(products.map((p) => p.category).filter(Boolean))].sort();
  }, [products]);

  const suppliers = useMemo(() => {
    return [...new Set(products.map((p) => p.supplier).filter(Boolean))].sort();
  }, [products]);

  const categoryProducts = useMemo(() => {
    if (!selectedCategory) return [];
    return products.filter((p) => p.category === selectedCategory);
  }, [products, selectedCategory]);

  const supplierProducts = useMemo(() => {
    if (!selectedSupplier) return [];
    return products.filter((p) => p.supplier === selectedSupplier);
  }, [products, selectedSupplier]);

  useEffect(() => {
    return () => {
      if (scannerRef.current) {
        scannerRef.current
          .stop()
          .then(() => scannerRef.current?.clear())
          .catch(() => {});
      }
    };
  }, []);

  const handleGuestLogin = () => {
    setUser({ name: t.guest, role: "guest" });
    setError("");
  };

  const handleAccountLogin = () => {
    const found = demoUsers.find((u) => u.email === email && u.password === password);
    if (!found) {
      setError(t.invalidCredentials);
      return;
    }
    setUser(found);
    setError("");
  };

  const handleLogout = async () => {
    await stopScanner();
    setUser(null);
    setScanResult(null);
    setEditing(false);
    setForm(emptyForm);
    setScanQuery("");
    setQuery("");
    setEmail("");
    setPassword("");
    setCurrentPage("products");
    setSelectedCategory(null);
    setSelectedSupplier(null);
    setSelectedImage(null);
  };

  const editProduct = (product) => {
    setForm({
      id: product.id,
      name: product.name,
      barcode: product.barcode,
      category: product.category,
      supplier: product.supplier,
      quantity: String(product.quantity),
      purchasePrice: String(product.purchasePrice),
      sellingPrice: String(product.sellingPrice),
      lastStockIn: product.lastStockIn,
      description: product.description,
      images: product.images || [],
    });
    setEditing(true);
  };

  const lookupBarcode = () => {
    const code = scanQuery.trim();
    if (!code) return;

    const found = products.find((p) => p.barcode === code);

    if (user?.role === "guest") {
      setScanResult(found || null);
      return;
    }

    if (found) {
      setScanResult(found);
      editProduct(found);
    } else {
      setScanResult(null);
      setForm({
        ...emptyForm,
        barcode: code,
        lastStockIn: new Date().toISOString().slice(0, 10),
      });
      setEditing(true);
    }
  };

  const handleScannedCode = async (decodedText) => {
    setScanQuery(decodedText);

    const found = products.find((p) => p.barcode === decodedText);

    if (user?.role === "guest") {
      setScanResult(found || null);
    } else {
      if (found) {
        setScanResult(found);
        editProduct(found);
      } else {
        setScanResult(null);
        setForm({
          ...emptyForm,
          barcode: decodedText,
          lastStockIn: new Date().toISOString().slice(0, 10),
        });
        setEditing(true);
      }
    }

    await stopScanner();
  };

  const startScanner = async () => {
    if (scannerRef.current) return;

    const html5QrCode = new Html5Qrcode(scannerElementId);
    scannerRef.current = html5QrCode;

    try {
      await html5QrCode.start(
        { facingMode: "environment" },
        {
          fps: 10,
          qrbox: { width: 260, height: 140 },
        },
        (decodedText) => {
          handleScannedCode(decodedText);
        },
        () => {}
      );
      setScannerOpen(true);
    } catch (err) {
      console.error("Scanner start error:", err);
      alert("Camera not available or permission denied.");
      scannerRef.current = null;
      setScannerOpen(false);
    }
  };

  const stopScanner = async () => {
    if (!scannerRef.current) return;
    try {
      await scannerRef.current.stop();
      await scannerRef.current.clear();
    } catch (err) {
      console.error("Scanner stop error:", err);
    }
    scannerRef.current = null;
    setScannerOpen(false);
  };

  const handleFormChange = (field, value) => {
    let next = { ...form, [field]: value };

    if (field === "barcode") {
      const existing = products.find((p) => p.barcode === value && p.id !== form.id);
      if (existing) {
        next = {
          id: existing.id,
          name: existing.name,
          barcode: existing.barcode,
          category: existing.category,
          supplier: existing.supplier,
          quantity: String(existing.quantity),
          purchasePrice: String(existing.purchasePrice),
          sellingPrice: String(existing.sellingPrice),
          lastStockIn: existing.lastStockIn,
          description: existing.description,
          images: existing.images || [],
        };
      }
    }

    setForm(next);
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    const readers = files.map(
      (file) =>
        new Promise((resolve) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result);
          reader.readAsDataURL(file);
        })
    );

    Promise.all(readers).then((results) => {
      setForm((prev) => ({
        ...prev,
        images: [...(prev.images || []), ...results],
      }));
    });
  };

  const removeFormImage = (indexToRemove) => {
    setForm((prev) => ({
      ...prev,
      images: prev.images.filter((_, index) => index !== indexToRemove),
    }));
  };

  const saveProduct = () => {
    const product = {
      id: form.id || Date.now(),
      name: form.name,
      barcode: form.barcode,
      category: form.category,
      supplier: form.supplier,
      quantity: Number(form.quantity || 0),
      purchasePrice: Number(form.purchasePrice || 0),
      sellingPrice: Number(form.sellingPrice || 0),
      lastStockIn: form.lastStockIn,
      description: form.description,
      images:
        form.images && form.images.length > 0
          ? form.images
          : ["https://placehold.co/600x400?text=CMF+Product"],
    };

    if (form.id) {
      setProducts((prev) => prev.map((p) => (p.id === form.id ? product : p)));
    } else {
      setProducts((prev) => [product, ...prev]);
    }

    setForm(emptyForm);
    setEditing(false);
    setScanResult(product);
  };

  const deleteProduct = (id) => {
    const ok = window.confirm(t.confirmDelete);
    if (!ok) return;

    setProducts((prev) => prev.filter((p) => p.id !== id));

    if (form.id === id) {
      setForm(emptyForm);
      setEditing(false);
    }

    if (scanResult && scanResult.id === id) {
      setScanResult(null);
    }
  };

  const roleLabel =
    user?.role === "admin"
      ? t.admin
      : user?.role === "staff"
      ? t.staff
      : user?.role === "family"
      ? t.family
      : t.guest;

  const coverImage = (product) =>
    product.images && product.images.length > 0 ? product.images[0] : null;

  if (!user) {
    return (
      <div dir={isRtl ? "rtl" : "ltr"} style={styles.page}>
        <div style={styles.loginShell}>
          <div style={styles.brandBox}>
            <div style={styles.brandBadge}>CMF</div>
            <h1 style={styles.brandTitle}>{t.appName}</h1>
            <p style={styles.brandSubtitle}>{t.loginWelcome}</p>
          </div>

          <div style={styles.loginCard}>
            <div style={styles.loginHeaderRow}>
              <div>
                <h2 style={styles.cardTitle}>{t.chooseMode}</h2>
                <p style={styles.cardSub}>{t.subtitle}</p>
              </div>

              <select value={language} onChange={(e) => setLanguage(e.target.value)} style={styles.inputSmall}>
                <option value="it">Italiano</option>
                <option value="zh">中文</option>
                <option value="bn">বাংলা</option>
                <option value="ur">اردو</option>
              </select>
            </div>

            <div style={styles.loginModeRow}>
              <button
                style={loginMode === "guest" ? styles.modeButtonActive : styles.modeButton}
                onClick={() => setLoginMode("guest")}
              >
                {t.guestLogin}
              </button>
              <button
                style={loginMode === "account" ? styles.modeButtonActive : styles.modeButton}
                onClick={() => setLoginMode("account")}
              >
                {t.accountLogin}
              </button>
            </div>

            {loginMode === "account" ? (
              <>
                <p style={styles.muted}>{t.accountHint}</p>
                <input
                  style={styles.input}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.email}
                />
                <input
                  style={styles.input}
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={t.password}
                />
                {error ? <p style={{ color: "#c1121f", marginTop: 0 }}>{error}</p> : null}
                <button style={styles.button} onClick={handleAccountLogin}>
                  {t.login}
                </button>
              </>
            ) : (
              <>
                <p style={styles.muted}>{t.guestHint}</p>
                <button style={styles.button} onClick={handleGuestLogin}>
                  {t.guestLogin}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div dir={isRtl ? "rtl" : "ltr"} style={styles.page}>
      <div style={styles.topbar}>
        <div>
          <div style={styles.logoMini}>CMF</div>
          <h2 style={{ margin: "8px 0 4px 0" }}>{t.appName}</h2>
          <small style={{ color: "#6b7280" }}>{roleLabel}</small>
        </div>

        <div style={styles.row}>
          <select value={language} onChange={(e) => setLanguage(e.target.value)} style={styles.inputSmall}>
            <option value="it">Italiano</option>
            <option value="zh">中文</option>
            <option value="bn">বাংলা</option>
            <option value="ur">اردو</option>
          </select>

          <button style={styles.buttonSecondary} onClick={() => setShowPurchase((v) => !v)}>
            {showPurchase ? t.hidePurchase : t.showPurchase}
          </button>

          <button style={styles.buttonSecondary} onClick={handleLogout}>
            {t.logout}
          </button>
        </div>
      </div>

      <div style={styles.tabs}>
        <button
          style={currentPage === "products" ? styles.tabActive : styles.tab}
          onClick={() => {
            setCurrentPage("products");
            setSelectedCategory(null);
            setSelectedSupplier(null);
          }}
        >
          {t.productsTab}
        </button>
        <button
          style={currentPage === "categories" ? styles.tabActive : styles.tab}
          onClick={() => {
            setCurrentPage("categories");
            setSelectedSupplier(null);
          }}
        >
          {t.categoriesTab}
        </button>
        <button
          style={currentPage === "suppliers" ? styles.tabActive : styles.tab}
          onClick={() => {
            setCurrentPage("suppliers");
            setSelectedCategory(null);
          }}
        >
          {t.suppliersTab}
        </button>
      </div>

      {currentPage === "products" ? (
        <>
          <div style={styles.statsGrid}>
            <div style={styles.statCard}>
              <div style={styles.statLabel}>{t.totalProducts}</div>
              <div style={styles.statValue}>{products.length}</div>
            </div>
            <div style={styles.statCard}>
              <div style={styles.statLabel}>{t.totalCategories}</div>
              <div style={styles.statValue}>{categories.length}</div>
            </div>
            <div style={styles.statCard}>
              <div style={styles.statLabel}>{t.totalSuppliers}</div>
              <div style={styles.statValue}>{suppliers.length}</div>
            </div>
          </div>

          <div style={styles.card}>
            <h3 style={styles.sectionTitle}>{t.scannerArea}</h3>
            <p style={styles.muted}>{t.cameraHint}</p>

            <div style={styles.row}>
              <input
                style={styles.input}
                value={scanQuery}
                onChange={(e) => setScanQuery(e.target.value)}
                placeholder={t.barcode}
              />
              <button style={styles.button} onClick={lookupBarcode}>
                {t.search}
              </button>
              {!scannerOpen ? (
                <button style={styles.buttonSecondary} onClick={startScanner}>
                  {t.startScan}
                </button>
              ) : (
                <button style={styles.buttonSecondary} onClick={stopScanner}>
                  {t.stopScan}
                </button>
              )}
            </div>

            {scannerOpen ? <div id={scannerElementId} style={styles.scannerBox}></div> : null}

            {user?.role === "guest" && scanResult ? (
              <div style={styles.resultBox}>
                <div style={styles.resultHeader}>
                  <div>
                    <h4 style={{ margin: "0 0 6px 0" }}>{scanResult.name}</h4>
                    <div style={styles.resultMeta}>{t.barcode}: {scanResult.barcode}</div>
                  </div>
                  {coverImage(scanResult) ? (
                    <img
                      src={coverImage(scanResult)}
                      alt={scanResult.name}
                      style={styles.resultThumb}
                      onClick={() => setSelectedImage(coverImage(scanResult))}
                    />
                  ) : null}
                </div>

                <p>{t.category}: {scanResult.category}</p>
                <p>{t.supplier}: {scanResult.supplier}</p>
                <p>{t.quantity}: {scanResult.quantity}</p>
                <p>{t.lastStockIn}: {scanResult.lastStockIn}</p>
                {showPurchase ? <p>{t.purchasePrice}: € {scanResult.purchasePrice}</p> : null}
              </div>
            ) : user?.role === "guest" && scanQuery ? (
              <p>{t.notFound}</p>
            ) : null}
          </div>

          <div style={styles.card}>
            <div style={styles.rowBetween}>
              <h3 style={styles.sectionTitle}>{t.productsTab}</h3>
              {canEdit ? (
                <button
                  style={styles.button}
                  onClick={() => {
                    setForm({
                      ...emptyForm,
                      lastStockIn: new Date().toISOString().slice(0, 10),
                    });
                    setEditing(true);
                  }}
                >
                  {t.addProduct}
                </button>
              ) : (
                <span style={styles.muted}>{t.noPermission}</span>
              )}
            </div>

            <input
              style={styles.input}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.search}
            />

            <div style={styles.productsGrid}>
              {filteredProducts.map((p) => (
                <div key={p.id} style={styles.productCard}>
                  {coverImage(p) ? (
                    <img
                      src={coverImage(p)}
                      alt={p.name}
                      style={styles.productThumb}
                      onClick={() => setSelectedImage(coverImage(p))}
                    />
                  ) : null}

                  <strong style={{ fontSize: "16px" }}>{p.name}</strong>
                  <div style={styles.smallLine}>{t.barcode}: {p.barcode}</div>
                  <div style={styles.smallLine}>{t.category}: {p.category}</div>
                  <div style={styles.smallLine}>{t.supplier}: {p.supplier}</div>
                  <div style={styles.smallLine}>{t.quantity}: {p.quantity}</div>
                  <div style={styles.smallLine}>{t.lastStockIn}: {p.lastStockIn}</div>
                  {showPurchase ? <div style={styles.smallLine}>{t.purchasePrice}: € {p.purchasePrice}</div> : null}

                  {canEdit ? (
                    <div style={styles.cardActions}>
                      <button style={styles.buttonSecondaryFull} onClick={() => editProduct(p)}>
                        {t.editProduct}
                      </button>
                      <button style={styles.deleteButton} onClick={() => deleteProduct(p.id)}>
                        {t.deleteProduct}
                      </button>
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </>
      ) : null}

      {currentPage === "categories" ? (
        <div style={styles.card}>
          {!selectedCategory ? (
            <>
              <h3 style={styles.sectionTitle}>{t.categoriesTab}</h3>
              <div style={styles.groupGrid}>
                {categories.map((cat) => (
                  <div key={cat} style={styles.groupCard}>
                    <strong>{cat}</strong>
                    <div style={styles.smallLine}>
                      {products.filter((p) => p.category === cat).length} {t.productsTab}
                    </div>
                    <button style={styles.buttonSecondaryFull} onClick={() => setSelectedCategory(cat)}>
                      {t.viewProducts}
                    </button>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              <div style={styles.rowBetween}>
                <h3 style={styles.sectionTitle}>{selectedCategory}</h3>
                <button style={styles.buttonSecondary} onClick={() => setSelectedCategory(null)}>
                  {t.back}
                </button>
              </div>

              <div style={styles.productsGrid}>
                {categoryProducts.map((p) => (
                  <div key={p.id} style={styles.productCard}>
                    {coverImage(p) ? (
                      <img
                        src={coverImage(p)}
                        alt={p.name}
                        style={styles.productThumb}
                        onClick={() => setSelectedImage(coverImage(p))}
                      />
                    ) : null}
                    <strong>{p.name}</strong>
                    <div style={styles.smallLine}>{t.barcode}: {p.barcode}</div>
                    <div style={styles.smallLine}>{t.supplier}: {p.supplier}</div>
                    <div style={styles.smallLine}>{t.quantity}: {p.quantity}</div>
                    {showPurchase ? <div style={styles.smallLine}>{t.purchasePrice}: € {p.purchasePrice}</div> : null}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      ) : null}

      {currentPage === "suppliers" ? (
        <div style={styles.card}>
          {!selectedSupplier ? (
            <>
              <h3 style={styles.sectionTitle}>{t.suppliersTab}</h3>
              <div style={styles.groupGrid}>
                {suppliers.map((sup) => (
                  <div key={sup} style={styles.groupCard}>
                    <strong>{sup}</strong>
                    <div style={styles.smallLine}>
                      {products.filter((p) => p.supplier === sup).length} {t.productsTab}
                    </div>
                    <button style={styles.buttonSecondaryFull} onClick={() => setSelectedSupplier(sup)}>
                      {t.viewProducts}
                    </button>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              <div style={styles.rowBetween}>
                <h3 style={styles.sectionTitle}>{selectedSupplier}</h3>
                <button style={styles.buttonSecondary} onClick={() => setSelectedSupplier(null)}>
                  {t.back}
                </button>
              </div>

              <div style={styles.productsGrid}>
                {supplierProducts.map((p) => (
                  <div key={p.id} style={styles.productCard}>
                    {coverImage(p) ? (
                      <img
                        src={coverImage(p)}
                        alt={p.name}
                        style={styles.productThumb}
                        onClick={() => setSelectedImage(coverImage(p))}
                      />
                    ) : null}
                    <strong>{p.name}</strong>
                    <div style={styles.smallLine}>{t.barcode}: {p.barcode}</div>
                    <div style={styles.smallLine}>{t.category}: {p.category}</div>
                    <div style={styles.smallLine}>{t.quantity}: {p.quantity}</div>
                    {showPurchase ? <div style={styles.smallLine}>{t.purchasePrice}: € {p.purchasePrice}</div> : null}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      ) : null}

      {editing ? (
        <div style={styles.modalOverlay}>
          <div style={styles.modalCard}>
            <div style={styles.rowBetween}>
              <h3 style={styles.sectionTitle}>{form.id ? t.editProduct : t.newProduct}</h3>
              <button style={styles.closeButton} onClick={() => setEditing(false)}>×</button>
            </div>

            <p style={styles.muted}>{t.autofill}</p>

            <div style={styles.formGrid}>
              <input
                style={styles.input}
                value={form.name}
                onChange={(e) => handleFormChange("name", e.target.value)}
                placeholder={t.productName}
              />
              <input
                style={styles.input}
                value={form.barcode}
                onChange={(e) => handleFormChange("barcode", e.target.value)}
                placeholder={t.barcode}
              />
              <input
                style={styles.input}
                value={form.category}
                onChange={(e) => handleFormChange("category", e.target.value)}
                placeholder={t.category}
              />
              <input
                style={styles.input}
                value={form.supplier}
                onChange={(e) => handleFormChange("supplier", e.target.value)}
                placeholder={t.supplier}
              />
              <input
                style={styles.input}
                value={form.quantity}
                onChange={(e) => handleFormChange("quantity", e.target.value)}
                placeholder={t.quantity}
              />
              <input
                style={styles.input}
                value={form.purchasePrice}
                onChange={(e) => handleFormChange("purchasePrice", e.target.value)}
                placeholder={t.purchasePrice}
              />
              <input
                style={styles.input}
                value={form.sellingPrice}
                onChange={(e) => handleFormChange("sellingPrice", e.target.value)}
                placeholder={t.sellingPrice}
              />
              <input
                style={styles.input}
                type="date"
                value={form.lastStockIn}
                onChange={(e) => handleFormChange("lastStockIn", e.target.value)}
              />
            </div>

            <div style={{ marginBottom: "10px" }}>
              <label style={styles.uploadLabel}>{t.uploadImage}</label>
              <input
                style={styles.input}
                type="file"
                accept="image/*"
                multiple
                onChange={handleImageUpload}
              />
            </div>

            {form.images && form.images.length > 0 ? (
              <div style={{ marginBottom: "12px" }}>
                <div style={styles.muted}>{t.imagePreview}</div>
                <div style={styles.previewGrid}>
                  {form.images.map((img, index) => (
                    <div key={index} style={styles.previewItem}>
                      <img
                        src={img}
                        alt={`preview-${index}`}
                        style={styles.previewImage}
                        onClick={() => setSelectedImage(img)}
                      />
                      <button
                        type="button"
                        style={styles.removeImageButton}
                        onClick={() => removeFormImage(index)}
                        title={t.removeImage}
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            <textarea
              style={styles.textarea}
              value={form.description}
              onChange={(e) => handleFormChange("description", e.target.value)}
              placeholder={t.description}
            />

            <div style={styles.row}>
              <button style={styles.button} onClick={saveProduct}>
                {t.save}
              </button>
              <button style={styles.buttonSecondary} onClick={() => setEditing(false)}>
                {t.cancel}
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {selectedImage ? (
        <div style={styles.imageOverlay} onClick={() => setSelectedImage(null)}>
          <img
            src={selectedImage}
            alt="preview"
            style={styles.largePreview}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      ) : null}
    </div>
  );
}

const styles = {
  page: {
    fontFamily: "Inter, Arial, sans-serif",
    background: "linear-gradient(180deg, #f8fafc 0%, #eef2ff 100%)",
    minHeight: "100vh",
    padding: "20px",
  },
  loginShell: {
    maxWidth: "1100px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "1.1fr 0.9fr",
    gap: "24px",
    alignItems: "center",
    minHeight: "calc(100vh - 40px)",
  },
  brandBox: {
    padding: "40px 20px",
  },
  brandBadge: {
    width: "70px",
    height: "70px",
    borderRadius: "22px",
    background: "#111827",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 800,
    fontSize: "24px",
    marginBottom: "24px",
    boxShadow: "0 12px 30px rgba(17,24,39,0.2)",
  },
  brandTitle: {
    margin: 0,
    fontSize: "44px",
    lineHeight: 1.1,
    color: "#111827",
  },
  brandSubtitle: {
    marginTop: "14px",
    color: "#4b5563",
    fontSize: "18px",
    maxWidth: "520px",
  },
  loginCard: {
    background: "#fff",
    borderRadius: "28px",
    padding: "28px",
    boxShadow: "0 16px 50px rgba(15,23,42,0.08)",
    border: "1px solid #e5e7eb",
  },
  loginHeaderRow: {
    display: "flex",
    justifyContent: "space-between",
    gap: "16px",
    alignItems: "flex-start",
    flexWrap: "wrap",
  },
  cardTitle: {
    margin: 0,
    fontSize: "26px",
    color: "#111827",
  },
  cardSub: {
    margin: "8px 0 0 0",
    color: "#6b7280",
  },
  loginModeRow: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "12px",
    marginTop: "18px",
    marginBottom: "16px",
  },
  modeButton: {
    padding: "14px 16px",
    borderRadius: "16px",
    border: "1px solid #dbe1ea",
    background: "#fff",
    color: "#111827",
    cursor: "pointer",
    fontWeight: 600,
  },
  modeButtonActive: {
    padding: "14px 16px",
    borderRadius: "16px",
    border: "1px solid #111827",
    background: "#111827",
    color: "#fff",
    cursor: "pointer",
    fontWeight: 700,
  },
  topbar: {
    background: "rgba(255,255,255,0.9)",
    backdropFilter: "blur(10px)",
    borderRadius: "24px",
    padding: "18px 20px",
    marginBottom: "18px",
    boxShadow: "0 8px 30px rgba(15,23,42,0.06)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "12px",
    flexWrap: "wrap",
    border: "1px solid #e5e7eb",
  },
  logoMini: {
    width: "42px",
    height: "42px",
    borderRadius: "14px",
    background: "#111827",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 800,
  },
  tabs: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
    marginBottom: "18px",
  },
  tab: {
    padding: "12px 18px",
    borderRadius: "14px",
    border: "1px solid #d0d7de",
    background: "#fff",
    color: "#111827",
    cursor: "pointer",
    fontWeight: 600,
  },
  tabActive: {
    padding: "12px 18px",
    borderRadius: "14px",
    border: "1px solid #111827",
    background: "#111827",
    color: "#fff",
    cursor: "pointer",
    fontWeight: 700,
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "14px",
    marginBottom: "18px",
  },
  statCard: {
    background: "#fff",
    borderRadius: "22px",
    padding: "20px",
    border: "1px solid #e5e7eb",
    boxShadow: "0 8px 24px rgba(15,23,42,0.05)",
  },
  statLabel: {
    color: "#6b7280",
    fontSize: "14px",
  },
  statValue: {
    fontSize: "30px",
    fontWeight: 800,
    marginTop: "8px",
    color: "#111827",
  },
  card: {
    background: "#fff",
    borderRadius: "24px",
    padding: "22px",
    marginBottom: "18px",
    boxShadow: "0 10px 30px rgba(15,23,42,0.05)",
    border: "1px solid #e5e7eb",
  },
  sectionTitle: {
    margin: "0 0 12px 0",
    fontSize: "22px",
    color: "#111827",
  },
  row: {
    display: "flex",
    gap: "10px",
    alignItems: "center",
    flexWrap: "wrap",
  },
  rowBetween: {
    display: "flex",
    gap: "10px",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
  },
  input: {
    width: "100%",
    maxWidth: "420px",
    padding: "14px 16px",
    borderRadius: "14px",
    border: "1px solid #d0d7de",
    marginBottom: "10px",
    boxSizing: "border-box",
    fontSize: "15px",
    background: "#fff",
  },
  inputSmall: {
    padding: "10px 12px",
    borderRadius: "12px",
    border: "1px solid #d0d7de",
    background: "#fff",
  },
  textarea: {
    width: "100%",
    minHeight: "110px",
    padding: "14px 16px",
    borderRadius: "14px",
    border: "1px solid #d0d7de",
    marginBottom: "10px",
    boxSizing: "border-box",
    fontSize: "15px",
  },
  button: {
    padding: "14px 18px",
    borderRadius: "14px",
    border: "none",
    background: "#111827",
    color: "#fff",
    cursor: "pointer",
    fontWeight: 700,
  },
  buttonSecondary: {
    padding: "14px 18px",
    borderRadius: "14px",
    border: "1px solid #d0d7de",
    background: "#fff",
    color: "#111827",
    cursor: "pointer",
    fontWeight: 600,
  },
  buttonSecondaryFull: {
    padding: "12px 14px",
    borderRadius: "12px",
    border: "1px solid #d0d7de",
    background: "#fff",
    color: "#111827",
    cursor: "pointer",
    fontWeight: 600,
    width: "100%",
  },
  deleteButton: {
    padding: "12px 14px",
    borderRadius: "12px",
    border: "1px solid #ef4444",
    background: "#fff",
    color: "#ef4444",
    cursor: "pointer",
    fontWeight: 700,
    width: "100%",
  },
  cardActions: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "8px",
    marginTop: "8px",
  },
  productsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "14px",
  },
  productCard: {
    border: "1px solid #e5e7eb",
    borderRadius: "20px",
    padding: "16px",
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    background: "#fff",
  },
  groupGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "14px",
  },
  groupCard: {
    border: "1px solid #e5e7eb",
    borderRadius: "20px",
    padding: "18px",
    background: "#fff",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  resultBox: {
    background: "#f9fafb",
    border: "1px solid #e5e7eb",
    borderRadius: "18px",
    padding: "16px",
    marginTop: "12px",
  },
  resultHeader: {
    display: "flex",
    justifyContent: "space-between",
    gap: "12px",
    alignItems: "flex-start",
    marginBottom: "8px",
    flexWrap: "wrap",
  },
  resultMeta: {
    color: "#6b7280",
    fontSize: "14px",
  },
  resultThumb: {
    width: "88px",
    height: "88px",
    objectFit: "cover",
    borderRadius: "14px",
    border: "1px solid #ddd",
    cursor: "pointer",
  },
  muted: {
    color: "#6b7280",
    fontSize: "14px",
    marginBottom: "10px",
  },
  smallLine: {
    color: "#4b5563",
    fontSize: "14px",
  },
  productThumb: {
    width: "100%",
    height: "180px",
    objectFit: "cover",
    borderRadius: "14px",
    border: "1px solid #ddd",
    cursor: "pointer",
    marginBottom: "8px",
  },
  previewGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
    gap: "10px",
  },
  previewItem: {
    position: "relative",
  },
  previewImage: {
    width: "100%",
    height: "120px",
    objectFit: "cover",
    borderRadius: "14px",
    border: "1px solid #ddd",
    cursor: "pointer",
  },
  removeImageButton: {
    position: "absolute",
    top: "6px",
    right: "6px",
    width: "28px",
    height: "28px",
    borderRadius: "50%",
    border: "none",
    background: "rgba(0,0,0,0.7)",
    color: "#fff",
    cursor: "pointer",
    fontSize: "18px",
    lineHeight: 1,
  },
  uploadLabel: {
    display: "block",
    marginBottom: "6px",
    fontSize: "14px",
    color: "#374151",
  },
  scannerBox: {
    width: "100%",
    maxWidth: "420px",
    marginTop: "12px",
    borderRadius: "16px",
    overflow: "hidden",
    border: "1px solid #d0d7de",
    background: "#fff",
  },
  modalOverlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(15,23,42,0.45)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 2000,
    padding: "18px",
  },
  modalCard: {
    width: "100%",
    maxWidth: "820px",
    maxHeight: "90vh",
    overflow: "auto",
    background: "#fff",
    borderRadius: "24px",
    padding: "22px",
    boxShadow: "0 20px 60px rgba(15,23,42,0.2)",
  },
  formGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "10px",
  },
  closeButton: {
    width: "40px",
    height: "40px",
    borderRadius: "12px",
    border: "1px solid #d0d7de",
    background: "#fff",
    cursor: "pointer",
    fontSize: "24px",
    lineHeight: 1,
  },
  imageOverlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.75)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 3000,
    padding: "20px",
  },
  largePreview: {
    maxWidth: "92%",
    maxHeight: "92%",
    borderRadius: "18px",
    background: "#fff",
    boxShadow: "0 20px 60px rgba(0,0,0,0.35)",
  },
};

export default App;








