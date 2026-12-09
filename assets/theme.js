/**
 * @file theme.js
 * @module PortalTheme
 * @description
 * 화이트 / 다크 테마 전환. 테마에 관한 것은 이 파일 한 곳에서만 다룬다.
 * 2026-12-07 사용자 지시: 상단에 다크 · 화이트 버튼.
 *
 * 주요 책임:
 * - <html data-theme> 설정 (색 값은 src/tailwind.css 가 가진다)
 * - 고른 테마를 브라우저에 저장. 고른 적이 없으면 OS 설정을 따른다
 *
 * 주요 의존성:
 * - index.html 의 button[data-theme-button]
 *
 * 공개 인터페이스:
 * - 없음 (<head> 에서 바로 실행. 화면이 그려지기 전에 색을 정해야 번쩍이지 않는다)
 */
(function () {
    const STORAGE_KEY = "u4a-portal-theme";

    let systemDark = window.matchMedia("(prefers-color-scheme: dark)");

    // 저장소가 막힌 브라우저에서도 페이지는 떠야 하므로 실패하면 "고른 적 없음" 으로 본다
    function readSaved() {
        try {
            return window.localStorage.getItem(STORAGE_KEY);
        } catch (err) {
            return null;
        }
    }

    function save(theme) {
        try {
            window.localStorage.setItem(STORAGE_KEY, theme);
        } catch (err) {
            console.warn("테마를 저장하지 못했습니다.", err);
        }
    }

    function applyTheme(theme) {
        document.documentElement.dataset.theme = theme;

        for (let button of document.querySelectorAll("button[data-theme-button]")) {
            button.setAttribute("aria-pressed", String(button.dataset.themeButton === theme));
        }
    }

    function getInitialTheme() {
        let saved = readSaved();

        if (saved === "light" || saved === "dark") {
            return saved;
        }

        return systemDark.matches ? "dark" : "light";
    }

    applyTheme(getInitialTheme());

    document.addEventListener("DOMContentLoaded", () => {
        // <head> 실행 때는 버튼이 아직 없었으므로 눌림 표시를 다시 맞춘다
        applyTheme(document.documentElement.dataset.theme);

        for (let button of document.querySelectorAll("button[data-theme-button]")) {
            button.addEventListener("click", () => {
                save(button.dataset.themeButton);
                applyTheme(button.dataset.themeButton);
            });
        }
    });

    systemDark.addEventListener("change", () => applyTheme(getInitialTheme()));
})();
