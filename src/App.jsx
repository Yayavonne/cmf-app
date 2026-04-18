import { useMemo, useState } from "react";

const translations = {
  it: {
    appName: "CMF Inventory",
    subtitle: "Gestione prodotti interna",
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
    scanSearch: "Inserisci o scansiona barcode",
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
    uploadImage: "Carica immagine",
    noPermission: "Guest può solo vedere, non modificare",
    autofill: "Se il barcode esiste già, i dati vengono compilati automaticamente",
    notFound: "Prodotto non trovato",
    invalidCredentials: "Credenziali non valide",
    showPurchase: "Mostra prezzi acquisto",
    hidePurchase: "Nascondi prezzi acquisto",
    language: "Lingua",
    guestHint: "Il guest può solo cercare e vedere i prodotti",
    accountHint: "Gli utenti con account possono aggiungere o modificare prodotti",
    imagePreview: "Anteprima immagine",
    chooseMode: "Scegli modalità",
    newProduct: "Nuovo prodotto",
    enterBarcode: "Inserisci barcode e premi Cerca",
  },
  zh: {
    appName: "CMF 库存系统",
    subtitle: "店内产品管理",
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
    scanSearch: "输入或扫描条码",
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
    productName: "产品名",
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
    enterBarcode: "输入条码后点击搜索",
  },
  bn: {
    appName: "CMF ইনভেন্টরি",
    subtitle: "দোকানের পণ্য ব্যবস্থাপনা",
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
    scanSearch: "বারকোড লিখুন বা স্ক্যান করুন",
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
    enterBarcode: "বারকোড লিখে খুঁজুন",
  },
  ur: {
    appName: "CMF انوینٹری",
    subtitle: "دکان کی پروڈکٹ مینجمنٹ",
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
    scanSearch: "بارکوڈ لکھیں یا اسکین کریں",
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
    uploadImage: "تصویر اپلوڈ کریں",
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
    enterBarcode: "بارکوڈ لکھ کر تلاش کریں",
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
    image: "https://placehold.co/600x400?text=CMF+Product",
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
  image: "",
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

  const t = translations[language];
  const isRtl = language === "ur";
  const canEdit = user && user.role !== "guest";

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter((p) =>
      [p.name, p.barcode, p.category, p.supplier].join(" ").toLowerCase().includes(q)
    );
  }, [products, query]);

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

  const handleLogout = () => {
    setUser(null);
    setScanResult(null);
    setEditing(false);
    setForm(emptyForm);
    setScanQuery("");
    setQuery("");
    setEmail("");
    setPassword("");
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
      image: product.image,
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

  const handleScanKeyDown = (e) => {
    if (e.key === "Enter") {
      lookupBarcode();
    }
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
          image: existing.image,
        };
      }
    }

    setForm(next);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setForm((prev) => ({
        ...prev,
        image: reader.result,
      }));
    };
    reader.readAsDataURL(file);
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
      image: form.image || "https://placehold.co/600x400?text=CMF+Product",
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

  const roleLabel =
    user?.role === "admin"
      ? t.admin
      : user?.role === "staff"
      ? t.staff
      : user?.role === "family"
      ? t.family
      : t.guest;

  if (!user) {
    return (
      <div dir={isRtl ? "rtl" : "ltr"} style={styles.page}>
        <div style={styles.card}>
          <h1>{t.appName}</h1>
          <p>{t.subtitle}</p>

          <div style={styles.row}>
            <label>{t.language}</label>
            <select value={language} onChange={(e) => setLanguage(e.target.value)} style={styles.input}>
              <option value="it">Italiano</option>
              <option value="zh">中文</option>
              <option value="bn">বাংলা</option>
              <option value="ur">اردو</option>
            </select>
          </div>

          <p style={styles.muted}>{t.chooseMode}</p>

          <div style={styles.row}>
            <button style={styles.buttonSecondary} onClick={() => setLoginMode("guest")}>
              {t.guestLogin}
            </button>
            <button style={styles.buttonSecondary} onClick={() => setLoginMode("account")}>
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
              {error ? <p style={{ color: "red" }}>{error}</p> : null}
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
    );
  }

  return (
    <div dir={isRtl ? "rtl" : "ltr"} style={styles.page}>
      <div style={styles.topbar}>
        <div>
          <h2 style={{ margin: 0 }}>{t.appName}</h2>
          <small>{roleLabel}</small>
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

      <div style={styles.card}>
        <h3>{t.scanSearch}</h3>
        <p style={styles.muted}>{t.enterBarcode}</p>
        <div style={styles.row}>
          <input
            style={styles.input}
            value={scanQuery}
            onChange={(e) => setScanQuery(e.target.value)}
            onKeyDown={handleScanKeyDown}
            placeholder={t.barcode}
            autoFocus
          />
          <button style={styles.button} onClick={lookupBarcode}>
            {t.search}
          </button>
        </div>

        {user?.role === "guest" && scanResult ? (
          <div style={styles.resultBox}>
            <p><strong>{scanResult.name}</strong></p>
            <p>{t.barcode}: {scanResult.barcode}</p>
            <p>{t.category}: {scanResult.category}</p>
            <p>{t.supplier}: {scanResult.supplier}</p>
            <p>{t.quantity}: {scanResult.quantity}</p>
            <p>{t.lastStockIn}: {scanResult.lastStockIn}</p>
            {showPurchase ? <p>{t.purchasePrice}: € {scanResult.purchasePrice}</p> : null}
            {scanResult.image ? (
              <img src={scanResult.image} alt={scanResult.name} style={styles.previewImage} />
            ) : null}
          </div>
        ) : user?.role === "guest" && scanQuery ? (
          <p>{t.notFound}</p>
        ) : null}
      </div>

      <div style={styles.card}>
        <div style={styles.rowBetween}>
          <h3>{t.search}</h3>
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
            <span>{t.noPermission}</span>
          )}
        </div>

        <input
          style={styles.input}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.search}
        />

        {filteredProducts.map((p) => (
          <div key={p.id} style={styles.productCard}>
            <div>
              <strong>{p.name}</strong>
              <div>{t.barcode}: {p.barcode}</div>
              <div>{t.category}: {p.category}</div>
              <div>{t.supplier}: {p.supplier}</div>
              <div>{t.quantity}: {p.quantity}</div>
              <div>{t.lastStockIn}: {p.lastStockIn}</div>
              {showPurchase ? <div>{t.purchasePrice}: € {p.purchasePrice}</div> : null}
            </div>
            {canEdit ? (
              <button style={styles.buttonSecondary} onClick={() => editProduct(p)}>
                {t.editProduct}
              </button>
            ) : null}
          </div>
        ))}
      </div>

      {editing ? (
        <div style={styles.card}>
          <h3>{form.id ? t.editProduct : t.newProduct}</h3>
          <p>{t.autofill}</p>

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

          <div style={{ marginBottom: "10px" }}>
            <label style={styles.uploadLabel}>{t.uploadImage}</label>
            <input style={styles.input} type="file" accept="image/*" onChange={handleImageUpload} />
          </div>

          {form.image ? (
            <div style={{ marginBottom: "12px" }}>
              <div style={styles.muted}>{t.imagePreview}</div>
              <img src={form.image} alt="preview" style={styles.previewImage} />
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
      ) : null}
    </div>
  );
}

const styles = {
  page: {
    fontFamily: "Arial, sans-serif",
    background: "#f5f6fa",
    minHeight: "100vh",
    padding: "24px",
  },
  card: {
    background: "#fff",
    borderRadius: "16px",
    padding: "20px",
    marginBottom: "20px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
  },
  topbar: {
    background: "#fff",
    borderRadius: "16px",
    padding: "16px 20px",
    marginBottom: "20px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "12px",
    flexWrap: "wrap",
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
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #d0d7de",
    marginBottom: "10px",
    boxSizing: "border-box",
  },
  inputSmall: {
    padding: "10px",
    borderRadius: "10px",
    border: "1px solid #d0d7de",
  },
  textarea: {
    width: "100%",
    minHeight: "100px",
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #d0d7de",
    marginBottom: "10px",
    boxSizing: "border-box",
  },
  button: {
    padding: "12px 16px",
    borderRadius: "10px",
    border: "none",
    background: "#111827",
    color: "#fff",
    cursor: "pointer",
  },
  buttonSecondary: {
    padding: "12px 16px",
    borderRadius: "10px",
    border: "1px solid #d0d7de",
    background: "#fff",
    color: "#111827",
    cursor: "pointer",
  },
  productCard: {
    border: "1px solid #e5e7eb",
    borderRadius: "12px",
    padding: "14px",
    marginTop: "12px",
    display: "flex",
    justifyContent: "space-between",
    gap: "12px",
    flexWrap: "wrap",
  },
  resultBox: {
    background: "#f9fafb",
    border: "1px solid #e5e7eb",
    borderRadius: "12px",
    padding: "14px",
    marginTop: "12px",
  },
  muted: {
    color: "#6b7280",
    fontSize: "14px",
    marginBottom: "10px",
  },
  previewImage: {
    width: "220px",
    maxWidth: "100%",
    borderRadius: "12px",
    border: "1px solid #ddd",
    marginTop: "8px",
  },
  uploadLabel: {
    display: "block",
    marginBottom: "6px",
    fontSize: "14px",
  },
};

export default App;





