"use client";

import { useEffect } from "react";
import { track } from "@vercel/analytics";
import { botUrl, managerUrl, vkMessageUrl } from "@/lib/site";

const contactEvents = new Map([
  [botUrl, "order_bot_click"],
  [managerUrl, "manager_click"],
  [vkMessageUrl, "vk_click"],
]);

export function ContactEvents() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest("a");
      if (!link) return;

      const name =
        contactEvents.get(link.href) ??
        (link.dataset.route ? "route_click" : null);

      if (name) track(name, { page: window.location.pathname });
    }

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
