import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "발명씨앗 Lab",
    short_name: "발명씨앗",
    description: "트리즈 생각 열쇠로 해결 방법을 스스로 찾는 발명 작업방",
    start_url: "/",
    display: "standalone",
    background_color: "#eef4fb",
    theme_color: "#eef4fb",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
