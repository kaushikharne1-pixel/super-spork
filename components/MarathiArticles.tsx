"use client";

import { ChangeEvent, FormEvent, useEffect, useState } from "react";

type UploadedArticle = {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  fileName: string;
  fileType: string;
  file: Blob;
};

const seedArticles = [
  {
    id: "seed-1",
    category: "समाजविचार",
    title: "आपण विचारायला न विसरलेली प्रश्ने",
    excerpt: "दैनंदिन जीवनात आपण सहज स्वीकारतो ती परिस्थिती आणि विचारण्याची संधी आपण कधी गमावतो?",
    date: "लवकरच",
  },
  {
    id: "seed-2",
    category: "शिक्षण",
    title: "गुणांपलीकडे शिक्षण",
    excerpt: "शिक्षणाचा उद्देश परीणाम, कुतूहल, मूल्ये आणि आत्मविश्वास यांच्यात समतोल साधण्यापुरता मर्यादित नसावा.",
    date: "लवकरच",
  },
];

const defaultMarathiPhoto = "/images/rajmudra-seal.jpg";

export default function MarathiArticles() {
  const [uploaded, setUploaded] = useState<UploadedArticle[]>([]);
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState("");
  const [photoUrl, setPhotoUrl] = useState(defaultMarathiPhoto);

  useEffect(() => {
    const savedPhoto = localStorage.getItem("marathi-section-photo");
    if (savedPhoto) setPhotoUrl(savedPhoto);

    const loadArticles = async () => {
      try {
        const db = await openDatabase();
        const transaction = db.transaction("articles", "readonly");
        const request = transaction.objectStore("articles").getAll();
        request.onsuccess = () => {
          setUploaded((request.result as UploadedArticle[]).sort((a, b) => b.id - a.id));
        };
      } catch {
        setStatus("लेख ब्राउझरमध्ये जतन करता आले नाहीत.");
      }
    };
    loadArticles();
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const title = String(formData.get("title") ?? "").trim();
    const excerpt = String(formData.get("excerpt") ?? "").trim();
    const category = String(formData.get("category") ?? "").trim() || "इतर";
    const file = formData.get("file");

    if (!title || !(file instanceof File) || file.size === 0) {
      setStatus("लेखाचे शीर्षक आणि फाइल आवश्यक आहेत.");
      return;
    }

    const article: UploadedArticle = {
      id: Date.now(),
      title,
      excerpt: excerpt || "मराठी लेख",
      category,
      date: new Intl.DateTimeFormat("mr-IN", { day: "numeric", month: "long", year: "numeric" }).format(new Date()),
      fileName: file.name,
      fileType: file.type,
      file,
    };

    try {
      const db = await openDatabase();
      await new Promise<void>((resolve, reject) => {
        const transaction = db.transaction("articles", "readwrite");
        transaction.objectStore("articles").put(article);
        transaction.oncomplete = () => resolve();
        transaction.onerror = () => reject(transaction.error);
      });
      setUploaded((current) => [article, ...current]);
      setStatus("लेख यशस्वीरित्या जोडला.");
      form.reset();
      setOpen(false);
    } catch {
      setStatus("लेख जतन करता आला नाही. कृपया पुन्हा प्रयत्न करा.");
    }
  }

  function openArticle(article: UploadedArticle) {
    const url = URL.createObjectURL(article.file);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function handlePhotoChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setStatus("कृपया फोटो फाइल निवडा.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result ?? "");
      setPhotoUrl(result);
      try {
        localStorage.setItem("marathi-section-photo", result);
        setStatus("फोटो यशस्वीरित्या बदलला.");
      } catch {
        setStatus("फोटो जतन करता आला नाही. कृपया लहान आकाराची फाइल निवडा.");
      }
    };
    reader.readAsDataURL(file);
  }

  return (
    <section className="marathi-section" id="marathi-writing">
      <div className="section-heading marathi-heading">
        <div className="marathi-title-copy">
          <div className="section-kicker">०३ / मराठी लेखन</div>
          <h2><em>माय मराठी</em></h2>
          <p>विचार, अनुभव आणि समाज — मराठी भाषेतून</p>
        </div>
        <div className="marathi-photo-frame">
          {photoUrl ? (
            <img
              className={photoUrl === defaultMarathiPhoto ? "marathi-default-photo" : undefined}
              src={photoUrl}
              alt={photoUrl === defaultMarathiPhoto ? "छत्रपती शिवाजी महाराजांची राजमुद्रा" : "मराठी लेख विभागातील फोटो"}
            />
          ) : (
            <div className="marathi-photo-placeholder" aria-label="फोटोसाठी जागा">
              <span>म</span>
            </div>
          )}
          {photoUrl === defaultMarathiPhoto && (
            <a
              className="marathi-photo-credit"
              href="https://commons.wikimedia.org/wiki/File:Chhatrapati_Shivaji_Maharaj_Rajmudra.jpg"
              target="_blank"
              rel="noreferrer"
            >
              Rajmudra · Wikimedia Commons (public domain)
            </a>
          )}
          <div className="marathi-photo-caption">
            <b>मराठी मनन</b>
            <span>२०२६</span>
          </div>
          <label className="marathi-photo-change">
            फोटो बदला
            <input type="file" accept="image/*" onChange={handlePhotoChange} />
          </label>
        </div>
      </div>

      <button className="marathi-add-button" type="button" onClick={() => setOpen((current) => !current)}>
        {open ? "फॉर्म बंद करा ×" : "नवा लेख अपलोड करा +"}
      </button>

      {open && (
        <form className="marathi-upload-form" onSubmit={handleSubmit}>
          <label>
            लेखाचे शीर्षक
            <input name="title" type="text" placeholder="उदा. शिक्षण आणि समाज" required />
          </label>
          <label>
            विभाग
            <input name="category" type="text" placeholder="उदा. शिक्षण, समाजविचार" />
          </label>
          <label className="marathi-excerpt">
            थोडक्यात परिचय
            <textarea name="excerpt" rows={3} placeholder="लेखाचा संक्षिप्त परिचय..." />
          </label>
          <label className="marathi-file">
            लेखाची फाइल
            <input name="file" type="file" accept=".pdf,.txt,.doc,.docx" required />
          </label>
          <button className="marathi-submit" type="submit">लेख जतन करा ↗</button>
        </form>
      )}
      {status && <p className="marathi-status" role="status">{status}</p>}

      <div className="article-grid marathi-grid">
        {uploaded.map((article, index) => (
          <article className="article-card marathi-card" key={article.id}>
            <div className="article-topline">
              <span className="article-number">{String(index + 1).padStart(2, "0")}</span>
              <span className="article-category">{article.category}</span>
            </div>
            <h3>{article.title}</h3>
            <p>{article.excerpt}</p>
            <button className="marathi-read-link" type="button" onClick={() => openArticle(article)}>
              लेख वाचा <span>↗</span>
            </button>
            <div className="article-bottom">
              <span>{article.date}</span>
              <span>{article.fileName}</span>
            </div>
          </article>
        ))}
        {seedArticles.map((article, index) => (
          <article className="article-card marathi-card marathi-placeholder" key={article.id}>
            <div className="article-topline">
              <span className="article-number">{String(uploaded.length + index + 1).padStart(2, "0")}</span>
              <span className="article-category">{article.category}</span>
            </div>
            <h3>{article.title}</h3>
            <p>{article.excerpt}</p>
            <div className="article-bottom">
              <span>{article.date}</span>
              <span>मराठी लेख</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("kaushik-harne-marathi", 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains("articles")) {
        db.createObjectStore("articles", { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}
