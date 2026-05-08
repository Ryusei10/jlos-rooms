// src/lib/tracking.ts
"use client";

/**
 * 簡易セッションID生成 (CookieやLocalStorageで永続化するのが理想)
 */
export const getSessionId = () => {
  if (typeof window === 'undefined') return '';
  let id = localStorage.getItem('jlos_session_id');
  if (!id) {
    id = `sess_${Math.random().toString(36).substring(2, 15)}`;
    localStorage.setItem('jlos_session_id', id);
  }
  return id;
};

/**
 * Lume側へイベントを送信する (本格稼働ではAPIを叩く)
 */
export const trackEvent = async (eventName: string, properties: any) => {
  console.log(`[Tracking] ${eventName}`, {
    session_id: getSessionId(),
    timestamp: new Date().toISOString(),
    ...properties
  });
  
  // TODO: 本番環境ではここで Lume Event Collector API を fetch する
};