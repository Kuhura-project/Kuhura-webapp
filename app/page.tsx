"use client";

import { useEffect, useState } from "react";

type TgUser = {
  id: number;
  first_name?: string;
  last_name?: string;
  username?: string;
};

export default function Page() {
  const [status, setStatus] = useState("Ожидаю Telegram...");
  const [user, setUser] = useState<TgUser | null>(null);

  useEffect(() => {
    const tg = (window as any).Telegram?.WebApp;
    if (!tg) {
      setStatus("Открой это внутри Telegram (через бота).");
      return;
    }

    tg.ready();
    tg.expand();

    const initData = tg.initData;

    fetch("https://normal-manufactured-disposition-singer.trycloudflare.com/auth/telegram", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ initData }),
    })
      .then((r) => r.json())
      .then((data) => {
        if (!data.ok) {
          setStatus("Ошибка авторизации: " + (data.message || data.error || "unknown"));
          return;
        }
        setUser(data.user);
        setStatus("OK");
      })
      .catch((e) => setStatus("Ошибка запроса: " + String(e)));
  }, []);

  return (
    <main style={{ padding: 16, fontFamily: "system-ui" }}>
      <h1>KuhuraProject Mini App</h1>
      <p>Status: {status}</p>

      {user && (
        <div style={{ marginTop: 12 }}>
          <div><b>ID:</b> {user.id}</div>
          <div><b>Name:</b> {user.first_name} {user.last_name}</div>
          <div><b>Username:</b> @{user.username}</div>
        </div>
      )}
    </main>
  );
}