// 提灯 · 观心手札
// 每个 <form data-journal data-key="..."> 是一份独立练习。
// 隐私原则：不上传任何内容；仅在用户允许时使用本机 localStorage 保存草稿。
(() => {
  const PREFIX = "tideng-journal:v1:";
  const OPTOUT = "tideng-journal:optout"; // 只记录「不允许本地保存」这一偏好，不含任何反思内容
  // v0.4 原型的「照见五蕴」草稿（数组格式）。现归属第 05 篇，单次迁移、不覆盖、不主动删除。
  const LEGACY_KEY = "tideng-heart-reflection-v1";
  const LEGACY_OWNER = PREFIX + "heart-sutra-05";

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} },
  };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  document.querySelectorAll("form[data-journal]").forEach((form) => {
    const id = form.dataset.key;
    const key = PREFIX + id;
    const legacy = form.dataset.legacy || "";
    const title = form.dataset.title || "观心手札";
    const fields = [...form.querySelectorAll("textarea[data-field]")];
    const consent = form.querySelector("[data-consent]");
    const status = form.querySelector("[data-status]");
    const notify = (t) => { status.textContent = t; };

    // 「只在当前页面编辑」模式：不读取、不写入本机存储；以前保存的草稿保留不删
    if (form.dataset.mode === "page") {
      const head = form.dataset.copyHead;
      const empty = form.dataset.copyEmpty;
      const textP = head
        ? () => `${head}\n\n${fields.map((f) => `${f.dataset.label}\n${f.value.trim() || empty || "未填写"}`).join("\n\n")}`
        : () => `提灯 · THE ENLIGHTEN\n观心手札｜${title}\n${new Date().toLocaleDateString("zh-CN")}\n\n${fields.map((f) => `${f.dataset.label}：\n${f.value || "（未填写）"}`).join("\n\n")}`;
      if (store.get(key) || (legacy && store.get(legacy))) notify("此浏览器中仍保存着你以前写的草稿，可在「观心手札」页查看、导出或清除。");
      form.addEventListener("click", async (ev) => {
        const btn = ev.target.closest("button[data-action]");
        if (!btn) return;
        if (btn.dataset.action === "copy") {
          try { await navigator.clipboard.writeText(textP()); notify("已复制到剪贴板"); }
          catch (e) {
            const ta = document.createElement("textarea"); ta.value = textP(); ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
            document.body.append(ta); ta.select(); const ok = document.execCommand("copy"); ta.remove();
            notify(ok ? "已复制到剪贴板" : "复制受限，请手动选取文字复制");
          }
        } else if (btn.dataset.action === "clear") {
          if (!confirm("确定清空本页填写的内容吗？")) return;
          fields.forEach((f) => { f.value = ""; }); notify("已清空本页内容");
        }
      });
      return;
    }

    if (store.get(OPTOUT) === "1") consent.checked = false;

    // 读取已有草稿
    const raw = store.get(key);
    let migrated = false;
    if (raw) {
      try {
        const data = JSON.parse(raw);
        fields.forEach((f) => { f.value = (data.fields || {})[f.dataset.field] || ""; });
        notify("已载入此浏览器中保存的草稿");
      } catch (e) {}
    } else if (legacy && store.get(legacy)) {
      // 新 key 没有内容时，才从旧 key 读取（v0.4 按题目顺序保存为数组）
      try {
        const old = JSON.parse(store.get(legacy));
        if (Array.isArray(old)) { fields.forEach((f, i) => { f.value = old[i] || ""; }); migrated = true; }
      } catch (e) {}
    }

    const serialize = () => fields.map((f) => `${f.dataset.label}：\n${f.value || "（未填写）"}`).join("\n\n");
    const text = () => `提灯 · THE ENLIGHTEN\n观心手札｜${title}\n${new Date().toLocaleDateString("zh-CN")}\n\n${serialize()}\n\n（现代教学辅助练习，并非经文原文）`;

    const save = () => {
      if (!consent.checked) return;
      const payload = { title, url: location.pathname, updated: new Date().toISOString(), fields: Object.fromEntries(fields.map((f) => [f.dataset.field, f.value])) };
      const ok = store.set(key, JSON.stringify(payload));
      notify(ok ? "草稿已保存在此浏览器" : "无法自动保存，请使用复制或导出。");
      return ok;
    };
    // 旧草稿写入新位置；旧 key 保留不删，直到用户自己清空
    if (migrated) {
      if (consent.checked && save()) notify("已从旧版页面带入你之前写的草稿，并保存到本篇");
      else notify("已显示旧版页面中保存的草稿");
    }
    const removeLocal = () => { store.del(key); if (legacy) store.del(legacy); };
    let timer;
    fields.forEach((f) => f.addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(save, 400); }));

    consent.addEventListener("change", () => {
      if (consent.checked) { store.del(OPTOUT); save(); }
      else { store.set(OPTOUT, "1"); removeLocal(); notify("已关闭本地保存，并清除本页已有的本地草稿"); }
    });

    form.addEventListener("click", async (ev) => {
      const btn = ev.target.closest("button[data-action]");
      if (!btn) return;
      const act = btn.dataset.action;
      if (act === "copy") {
        try { await navigator.clipboard.writeText(text()); notify("已复制到剪贴板"); }
        catch (e) {
          const ta = document.createElement("textarea"); ta.value = text(); ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
          document.body.append(ta); ta.select(); const ok = document.execCommand("copy"); ta.remove();
          notify(ok ? "已复制到剪贴板" : "复制受限，请使用导出 TXT");
        }
      } else if (act === "download") {
        const blob = new Blob(["﻿" + text()], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a"); a.href = url; a.download = (form.dataset.file || "提灯-观心手札") + ".txt";
        document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1500);
        notify("已生成 TXT 文件");
      } else if (act === "print") {
        const w = window.open("", "_blank");
        if (!w) { notify("浏览器阻止了弹窗，请允许弹窗后重试"); return; }
        w.document.write('<!doctype html><html lang="zh-CN"><meta charset="utf-8"><title>提灯 · 观心手札空白模板</title><style>body{font-family:serif;max-width:720px;margin:45px auto;color:#333;padding:0 16px}h1{text-align:center}section{margin:22px 0;break-inside:avoid}.line{height:85px;border-bottom:1px solid #aaa}small{color:#666}</style><h1>提灯 · 观心手札</h1><p style="text-align:center">' + esc(title) + "</p>" + fields.map((f) => "<section><strong>" + esc(f.dataset.label) + '</strong><div class="line"></div></section>').join("") + "<small>无标准答案；如感到不适可随时停止。</small></html>");
        w.document.close(); w.focus(); setTimeout(() => w.print(), 350);
        notify("已打开可打印的空白模板");
      } else if (act === "clear") {
        if (!confirm("确定清空本页全部填写内容和本地草稿吗？")) return;
        fields.forEach((f) => { f.value = ""; }); removeLocal(); notify("已清空记录");
      }
    });
  });

  // 观心手札总览页：列出本机已保存的手札、导出全部、清除全部
  const hub = document.querySelector("[data-journal-hub]");
  if (hub) {
    const list = hub.querySelector("[data-saved-list]");
    const hubStatus = hub.querySelector("[data-hub-status]");
    const keys = () => {
      const out = [];
      try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith(PREFIX) || k === LEGACY_KEY) out.push(k); } } catch (e) {}
      return out;
    };
    // 第 05 篇已有新草稿时，旧版草稿视为已迁移，不重复列出
    const entries = () => keys().filter((k) => !(k === LEGACY_KEY && store.get(LEGACY_OWNER))).map((k) => {
      let d = null; try { d = JSON.parse(store.get(k)); } catch (e) {}
      if (Array.isArray(d)) d = { title: "《心经》第 05 篇｜练习01｜照见五蕴（旧版页面草稿）", url: null, fields: Object.fromEntries(d.map((v, i) => [i, v])) };
      return d ? { k, ...d } : null;
    }).filter((e) => e && Object.values(e.fields || {}).some((v) => v && v.trim()));
    const render = () => {
      const es = entries();
      document.querySelectorAll("[data-practice-key]").forEach((el) => {
        const k = PREFIX + el.dataset.practiceKey;
        const has = es.some((e) => e.k === k || (k === LEGACY_OWNER && e.k === LEGACY_KEY));
        el.hidden = !has;
      });
      list.innerHTML = es.length
        ? es.map((e) => `<li>${esc(e.title || "观心手札")}${e.updated ? `<span class="muted small"> · ${esc(new Date(e.updated).toLocaleString("zh-CN"))}</span>` : ""}</li>`).join("")
        : '<li class="muted">此浏览器中目前没有保存的手札。</li>';
    };
    hub.addEventListener("click", (ev) => {
      const btn = ev.target.closest("button[data-hub]"); if (!btn) return;
      if (btn.dataset.hub === "export") {
        const es = entries();
        if (!es.length) { hubStatus.textContent = "没有可导出的内容"; return; }
        const body = es.map((e) => `【${e.title}】\n` + Object.values(e.fields).map((v) => v || "（未填写）").join("\n\n")).join("\n\n————————\n\n");
        const blob = new Blob(["﻿提灯 · THE ENLIGHTEN\n观心手札 · 全部导出\n\n" + body], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = "提灯-观心手札-全部.txt";
        document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1500);
        hubStatus.textContent = "已导出全部手札";
      } else if (btn.dataset.hub === "clear") {
        if (!confirm("确定删除此浏览器中保存的全部观心手札吗？此操作无法撤销。")) return;
        keys().forEach((k) => store.del(k)); render(); hubStatus.textContent = "已清除此浏览器中的全部手札";
      }
    });
    render();
  }
})();
