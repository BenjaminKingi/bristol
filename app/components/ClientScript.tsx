
'use client';

import Script from 'next/script';

export default function ClientScript() {
  return (
    <Script 
      src="https://readdy.ai/api/public/assistant/widget?projectId=4387415f-3e5c-48fa-8519-7fb6dd5024c4"
      strategy="afterInteractive"
      data-mode="hybrid"
      data-voice-show-transcript="true"
      data-theme="light"
      data-size="compact"
      data-radius="small"
      data-accent-color="#60A5FA"
      data-button-base-color="#3B82F6"
      data-button-accent-color="#FFFFFF"
    />
  );
}
