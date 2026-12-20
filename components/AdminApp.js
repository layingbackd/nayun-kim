"use client";

import { useEffect, useState } from "react";
import "@/app/admin/admin.css";

const TOKEN_KEY = "nayun-admin-token";

export default function AdminApp() {
  const [token, setToken] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [content, setContent] = useState(null);
  const [tab, setTab] = useState("links");
  const [status, setStatus] = useState("");
  const [statusOk, setStatusOk] = useState(false);

  useEffect(() => {
    const saved = sessionStorage.getItem(TOKEN_KEY) || "";
    if (!saved) return;
    setToken(saved);
    loadContent(saved).catch(() => {
      sessionStorage.removeItem(TOKEN_KEY);
      setToken("");
    });
  }, []);

  async function api(url, options = {}) {
    const res = await fetch(url, options);
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || "요청에 실패했습니다.");
    return data;
  }

  async function loadContent(nextToken) {
    const data = await api("/api/admin/content", {
      headers: { Authorization: `Bearer ${nextToken}` },
    });
    setContent(data.content);
  }

  async function onLogin(event) {
    event.preventDefault();
    setLoginError("");
    try {
      const data = await api("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      sessionStorage.setItem(TOKEN_KEY, data.token);
      setToken(data.token);
      await loadContent(data.token);
    } catch (error) {
      setLoginError(error.message);
    }
  }

  function update(path, value) {
    setContent((prev) => {
      const next = structuredClone(prev);
      const keys = path.split(".");
      const last = keys.pop();
      const target = keys.reduce((acc, key) => acc[key], next);
      target[last] = value;
      return next;
    });
  }

  async function onUpload(path, file) {
    const form = new FormData();
    form.append("file", file);
    try {
      const data = await api("/api/admin/upload", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: form,
      });
      update(path, data.url);
      setStatus("파일을 올렸습니다. 저장을 눌러 반영하세요.");
      setStatusOk(false);
    } catch (error) {
      setStatus(error.message);
      setStatusOk(false);
    }
  }

  async function onSave() {
    setStatus("저장 중...");
    setStatusOk(false);
    try {
      await api("/api/admin/content", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ content }),
      });
      setStatus("저장했습니다. 사이트에서 바로 확인할 수 있습니다.");
      setStatusOk(true);
    } catch (error) {
      setStatus(error.message);
    }
  }

  if (!content) {
    return (
      <div className="admin">
        <section className="admin-login">
          <p className="admin-kicker">Nayun Kim</p>
          <h1>관리자</h1>
          <form onSubmit={onLogin}>
            <label>
              비밀번호
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
                required
              />
            </label>
            <button type="submit">들어가기</button>
            {loginError ? <p className="admin-error">{loginError}</p> : null}
          </form>
        </section>
      </div>
    );
  }

  const { site, home, about, music, musicDetail, live, contact } = content;

  return (
    <div className="admin">
      <header className="admin-top">
        <div>
          <p className="admin-kicker">Nayun Kim</p>
          <h1>사이트 관리</h1>
        </div>
        <div className="admin-top__actions">
          <a href="/" target="_blank" rel="noopener noreferrer">
            사이트 보기
          </a>
          <button type="button" onClick={onSave}>
            저장
          </button>
        </div>
      </header>

      <nav className="admin-tabs">
        {[
          ["links", "링크"],
          ["home", "Home"],
          ["about", "About"],
          ["music", "Music"],
          ["live", "Live"],
          ["contact", "Contact"],
        ].map(([id, label]) => (
          <button
            key={id}
            type="button"
            className={tab === id ? "is-active" : ""}
            onClick={() => setTab(id)}
          >
            {label}
          </button>
        ))}
      </nav>

      {status ? <p className={`admin-status${statusOk ? " is-ok" : ""}`}>{status}</p> : null}

      {tab === "links" && (
        <section className="admin-card">
          <h2>공통 링크</h2>
          <Field label="아티스트 이름" value={site.name} onChange={(v) => update("site.name", v)} />
          <Field label="이메일" value={site.email} onChange={(v) => update("site.email", v)} />
          <Field label="Instagram" value={site.instagram} onChange={(v) => update("site.instagram", v)} />
          <Field label="Spotify" value={site.spotify} onChange={(v) => update("site.spotify", v)} />
          <Field label="Apple Music" value={site.appleMusic} onChange={(v) => update("site.appleMusic", v)} />
          <Field label="YouTube" value={site.youtube} onChange={(v) => update("site.youtube", v)} />
          <ImageField label="홈 로고" value={site.logoHome} onChange={(v) => update("site.logoHome", v)} onUpload={(file) => onUpload("site.logoHome", file)} />
          <ImageField label="서브페이지 로고" value={site.logoInner} onChange={(v) => update("site.logoInner", v)} onUpload={(file) => onUpload("site.logoInner", file)} />
        </section>
      )}

      {tab === "home" && (
        <section className="admin-card">
          <h2>Home</h2>
          <ImageField wide label="배경 포스터" value={home.poster} onChange={(v) => update("home.poster", v)} onUpload={(file) => onUpload("home.poster", file)} />
          <ImageField wide label="배경 영상 MP4" value={home.video} onChange={(v) => update("home.video", v)} onUpload={(file) => onUpload("home.video", file)} />
          <Field label="발매 타이틀" value={home.releaseTitle} onChange={(v) => update("home.releaseTitle", v)} />
          <Field label="Listen 버튼 문구" value={home.listenLabel} onChange={(v) => update("home.listenLabel", v)} />
          <Field label="Listen 링크" value={home.listenUrl} onChange={(v) => update("home.listenUrl", v)} />
          <Field label="소개 문구" value={home.bio} textarea onChange={(v) => update("home.bio", v)} />
        </section>
      )}

      {tab === "about" && (
        <>
          <section className="admin-card">
            <h2>About</h2>
            <Field label="이름" value={about.name} onChange={(v) => update("about.name", v)} />
            <Field label="지역" value={about.location} onChange={(v) => update("about.location", v)} />
            <Field label="역할" value={about.role} onChange={(v) => update("about.role", v)} />
            <ImageField label="프로필 사진" value={about.photo} onChange={(v) => update("about.photo", v)} onUpload={(file) => onUpload("about.photo", file)} />
            <Field label="소개글" value={about.bio} textarea onChange={(v) => update("about.bio", v)} />
          </section>
          <section className="admin-card">
            <h2>Discography</h2>
            {about.discography.map((item, i) => (
              <div className="admin-card" key={`disco-${i}`}>
                <Field label="항목" value={item} onChange={(v) => update(`about.discography.${i}`, v)} />
                <button type="button" className="admin-add" onClick={() => update("about.discography", about.discography.filter((_, idx) => idx !== i))}>
                  삭제
                </button>
              </div>
            ))}
            <button type="button" className="admin-add" onClick={() => update("about.discography", [...about.discography, "새 항목"])}>
              항목 추가
            </button>
          </section>
          <section className="admin-card">
            <h2>Interview</h2>
            {about.interviews.map((item, i) => (
              <div className="admin-card" key={`interview-${i}`}>
                <Field label="제목" value={item.label} onChange={(v) => update(`about.interviews.${i}.label`, v)} />
                <Field label="링크" value={item.url} onChange={(v) => update(`about.interviews.${i}.url`, v)} />
                <button type="button" className="admin-add" onClick={() => update("about.interviews", about.interviews.filter((_, idx) => idx !== i))}>
                  삭제
                </button>
              </div>
            ))}
            <button
              type="button"
              className="admin-add"
              onClick={() => update("about.interviews", [...about.interviews, { label: "새 인터뷰", url: "#" }])}
            >
              인터뷰 추가
            </button>
          </section>
        </>
      )}

      {tab === "music" && (
        <>
          <section className="admin-card">
            <h2>Music</h2>
            <Field label="Listen 문구" value={music.listenLabel} onChange={(v) => update("music.listenLabel", v)} />
            <Field label="More info 문구" value={music.moreLabel} onChange={(v) => update("music.moreLabel", v)} />
            {music.slides.map((slide, i) => (
              <div className="admin-card" key={`slide-${i}`}>
                <ImageField label="앨범 이미지" value={slide.image} onChange={(v) => update(`music.slides.${i}.image`, v)} onUpload={(file) => onUpload(`music.slides.${i}.image`, file)} />
                <Field label="곡 제목" value={slide.title} onChange={(v) => update(`music.slides.${i}.title`, v)} />
                <Field label="Listen 링크" value={slide.listenUrl} onChange={(v) => update(`music.slides.${i}.listenUrl`, v)} />
                <button type="button" className="admin-add" onClick={() => update("music.slides", music.slides.filter((_, idx) => idx !== i))}>
                  삭제
                </button>
              </div>
            ))}
            <button
              type="button"
              className="admin-add"
              onClick={() =>
                update("music.slides", [
                  ...music.slides,
                  { image: "/music-1.jpg", title: "New Release", listenUrl: site.spotify },
                ])
              }
            >
              슬라이드 추가
            </button>
          </section>
          <section className="admin-card">
            <h2>More info</h2>
            <Field label="제목" value={musicDetail.title} onChange={(v) => update("musicDetail.title", v)} />
            {musicDetail.credits.map((item, i) => (
              <div className="admin-card" key={`credit-${i}`}>
                <Field label="항목" value={item.label} onChange={(v) => update(`musicDetail.credits.${i}.label`, v)} />
                <Field label="내용" value={item.value} onChange={(v) => update(`musicDetail.credits.${i}.value`, v)} />
              </div>
            ))}
            <Field label="인용문" value={musicDetail.quote} textarea onChange={(v) => update("musicDetail.quote", v)} />
            <Field label="본문" value={musicDetail.body} textarea onChange={(v) => update("musicDetail.body", v)} />
          </section>
        </>
      )}

      {tab === "live" && (
        <section className="admin-card">
          <h2>Live</h2>
          <Field label="타이틀" value={live.title} onChange={(v) => update("live.title", v)} />
          <Field label="일정 문구" value={live.meta} onChange={(v) => update("live.meta", v)} />
          {live.items.map((item, i) => (
            <div className="admin-card" key={`live-${i}`}>
              <ImageField wide label="공연 이미지" value={item.image} onChange={(v) => update(`live.items.${i}.image`, v)} onUpload={(file) => onUpload(`live.items.${i}.image`, file)} />
              <Field label="제목" value={item.title} onChange={(v) => update(`live.items.${i}.title`, v)} />
              <Field label="YouTube 링크 또는 ID" value={item.youtube} onChange={(v) => update(`live.items.${i}.youtube`, v)} />
              <button type="button" className="admin-add" onClick={() => update("live.items", live.items.filter((_, idx) => idx !== i))}>
                삭제
              </button>
            </div>
          ))}
          <button
            type="button"
            className="admin-add"
            onClick={() =>
              update("live.items", [
                ...live.items,
                { image: "/live-1.jpg", title: "New Performance", youtube: site.youtube },
              ])
            }
          >
            공연 추가
          </button>
        </section>
      )}

      {tab === "contact" && (
        <section className="admin-card">
          <h2>Contact</h2>
          <Field label="이메일 라벨" value={contact.emailLabel} onChange={(v) => update("contact.emailLabel", v)} />
          <Field label="SNS 라벨" value={contact.snsLabel} onChange={(v) => update("contact.snsLabel", v)} />
          <Field label="SNS 표시 문구" value={contact.snsText} onChange={(v) => update("contact.snsText", v)} />
          <p>이메일과 Instagram 주소는 링크 탭의 공통 값을 사용합니다.</p>
        </section>
      )}
    </div>
  );
}

function Field({ label, value, onChange, textarea = false }) {
  return (
    <label className="admin-field">
      {label}
      {textarea ? (
        <textarea value={value || ""} onChange={(event) => onChange(event.target.value)} />
      ) : (
        <input value={value || ""} onChange={(event) => onChange(event.target.value)} />
      )}
    </label>
  );
}

function ImageField({ label, value, onChange, onUpload, wide = false }) {
  return (
    <div className="admin-row">
      <img className={`admin-preview${wide ? " admin-preview--wide" : ""}`} src={value || ""} alt="" />
      <div>
        <Field label={label} value={value} onChange={onChange} />
        <label className="admin-field">
          파일 올리기
          <input
            type="file"
            accept="image/*,.svg,video/mp4"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) onUpload(file);
            }}
          />
        </label>
      </div>
    </div>
  );
}
