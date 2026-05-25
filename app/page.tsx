"use client";

import { ChangeEvent, FormEvent, useEffect, useMemo, useState } from "react";
import { artistStyles } from "@/lib/artists";

type GenerationState = "idle" | "working" | "done" | "error";

export default function Home() {
  const [selectedId, setSelectedId] = useState(artistStyles[0].id);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const [resultUrl, setResultUrl] = useState<string>("");
  const [status, setStatus] = useState<GenerationState>("idle");
  const [message, setMessage] = useState("");
  const [hasReadPrompt, setHasReadPrompt] = useState(false);
  const [progress, setProgress] = useState(0);

  const selectedStyle = useMemo(
    () => artistStyles.find((style) => style.id === selectedId) ?? artistStyles[0],
    [selectedId]
  );

  useEffect(() => {
    if (status !== "working") return;

    setProgress(8);
    const timer = window.setInterval(() => {
      setProgress((current) => {
        if (current < 58) return current + 4;
        if (current < 82) return current + 2;
        if (current < 94) return current + 1;
        return current;
      });
    }, 1400);

    return () => window.clearInterval(timer);
  }, [status]);

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
      setMessage("PNG, JPG, WebP 그림 파일만 올릴 수 있어요.");
      setStatus("error");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setMessage("그림 파일은 10MB보다 작아야 해요.");
      setStatus("error");
      return;
    }

    if (previewUrl) URL.revokeObjectURL(previewUrl);
    if (resultUrl) URL.revokeObjectURL(resultUrl);

    setImageFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setResultUrl("");
    setProgress(0);
    setStatus("idle");
    setMessage("");
  }

  function chooseStyle(id: string) {
    setSelectedId(id);
    setHasReadPrompt(false);
    setResultUrl("");
    setProgress(0);
    setStatus("idle");
    setMessage("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!imageFile) {
      setStatus("error");
      setMessage("먼저 바꾸고 싶은 그림을 올려주세요.");
      return;
    }
    if (!hasReadPrompt) {
      setStatus("error");
      setMessage("화풍 설명을 읽고 체크한 다음 변환할 수 있어요.");
      return;
    }

    setStatus("working");
    setProgress(8);
    setMessage("그림을 새 화풍으로 바꾸는 중이에요. 1~2분 정도 걸릴 수 있어요.");
    setResultUrl("");

    const formData = new FormData();
    formData.append("image", imageFile);
    formData.append("styleId", selectedStyle.id);

    try {
      const response = await fetch("/api/transform", {
        method: "POST",
        body: formData
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error ?? "이미지 변환에 실패했어요.");
      }

      setResultUrl(`data:image/png;base64,${data.image}`);
      setProgress(100);
      setStatus("done");
      setMessage("완성됐어요. 마음에 들면 다운로드해 보세요.");
    } catch (error) {
      setProgress(0);
      setStatus("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "알 수 없는 문제가 생겼어요. 잠시 후 다시 시도해 주세요."
      );
    }
  }

  return (
    <main className="page-shell">
      <section className="intro">
        <div>
          <p className="eyebrow">미술 수업용 이미지 변환</p>
          <h1>내 그림을 화가의 느낌으로 바꿔요</h1>
          <p className="lead">
            그림을 올리고, 화풍 설명을 읽은 다음 변환해 보세요. 완성된 이미지는 바로
            다운로드할 수 있어요.
          </p>
        </div>
        <div className="teacher-note">
          <strong>선생님 확인</strong>
          <span>API 키는 서버에만 저장됩니다.</span>
        </div>
      </section>

      <form className="workspace" onSubmit={handleSubmit}>
        <section className="upload-panel">
          <div className="section-title">
            <span>1</span>
            <h2>그림 올리기</h2>
          </div>
          <label className="upload-box">
            <input type="file" accept="image/png,image/jpeg,image/webp" onChange={handleFileChange} />
            {previewUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={previewUrl} alt="올린 그림 미리보기" />
            ) : (
              <div>
                <strong>그림 파일 선택</strong>
                <p>PNG, JPG, WebP 파일을 올릴 수 있어요.</p>
                <p className="privacy-note">얼굴 사진은 본인 또는 보호자 허락을 받은 사진만 사용하세요.</p>
              </div>
            )}
          </label>
        </section>

        <section className="style-panel">
          <div className="section-title">
            <span>2</span>
            <h2>화풍 고르기</h2>
          </div>
          <div className="style-grid" role="list">
            {artistStyles.map((style) => (
              <button
                className={style.id === selectedId ? "style-card selected" : "style-card"}
                key={style.id}
                type="button"
                onClick={() => chooseStyle(style.id)}
                role="listitem"
              >
                <span className="style-name">{style.nameKo}</span>
                <span className="style-period">{style.periodKo}</span>
                <span className="style-short">{style.shortKo}</span>
                <span className="swatches" aria-hidden="true">
                  {style.colors.map((color) => (
                    <span key={color} style={{ background: color }} />
                  ))}
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className="prompt-panel">
          <div className="section-title">
            <span>3</span>
            <h2>설명 읽기</h2>
          </div>
          <div className="prompt-reader">
            <p className="selected-name">{selectedStyle.nameKo}</p>
            <p>{selectedStyle.studentPromptKo}</p>
            <label className="read-check">
              <input
                type="checkbox"
                checked={hasReadPrompt}
                onChange={(event) => setHasReadPrompt(event.target.checked)}
              />
              <span>설명을 읽었어요.</span>
            </label>
          </div>
          <button className="generate-button" disabled={status === "working"} type="submit">
            {status === "working" ? "변환 중..." : "이 화풍으로 바꾸기"}
          </button>
          {status === "working" ? (
            <div className="progress-wrap" aria-live="polite" aria-label="이미지 변환 진행 상태">
              <div className="progress-top">
                <span>이미지를 만드는 중</span>
                <strong>{progress}%</strong>
              </div>
              <div className="progress-track">
                <div className="progress-bar" style={{ width: `${progress}%` }} />
              </div>
              <p>창을 닫지 말고 잠시만 기다려 주세요.</p>
            </div>
          ) : null}
          {message ? <p className={`status ${status}`}>{message}</p> : null}
        </section>
      </form>

      <section className="result-panel">
        <div className="section-title">
          <span>4</span>
          <h2>결과 보기</h2>
        </div>
        <div className="result-grid">
          <div className="result-box">
            <h3>원래 그림</h3>
            {previewUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={previewUrl} alt="원래 그림" />
            ) : (
              <p>아직 그림을 올리지 않았어요.</p>
            )}
          </div>
          <div className="result-box emphasized">
            <h3>바뀐 그림</h3>
            {resultUrl ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={resultUrl} alt="화풍이 바뀐 그림" />
                <a className="download-button" href={resultUrl} download={`${selectedStyle.id}-art.png`}>
                  다운로드
                </a>
              </>
            ) : (
              <p>변환을 완료하면 여기에 결과가 보여요.</p>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
