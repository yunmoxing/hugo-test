// 自定义鼠标指针拖尾：仅在桌面精确指针设备 + 未开启减少动效时启用。
// 只为移动时短暂运行 rAF，停止移动后自动退出，避免常驻动画占用 CPU。
(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduceMotion) return;

    const HOVER_SELECTOR = 'a, button, [role="button"], input, select, textarea, label, summary, .folder-card, .polaroid, .movie-info';

    function init() {
        const cursor = document.createElement("div");
        cursor.id = "cursor";
        cursor.className = "hidden";
        document.body.appendChild(cursor);

        let x = 0;
        let y = 0;
        let targetX = 0;
        let targetY = 0;
        let started = false;
        let rafId = 0;

        function paint() {
            cursor.style.left = `${x - 8}px`;
            cursor.style.top = `${y - 8}px`;
        }

        function render() {
            const dx = targetX - x;
            const dy = targetY - y;
            if (Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1) {
                x = targetX;
                y = targetY;
                paint();
                rafId = 0;
                return;
            }
            x += dx * 0.18;
            y += dy * 0.18;
            paint();
            rafId = requestAnimationFrame(render);
        }

        document.addEventListener("pointermove", (event) => {
            if (event.pointerType === "touch") return;
            targetX = event.clientX;
            targetY = event.clientY;
            if (!started) {
                started = true;
                x = targetX;
                y = targetY;
                paint();
            }
            cursor.classList.remove("hidden");
            if (!rafId) rafId = requestAnimationFrame(render);
        }, { passive: true });

        document.addEventListener("pointerover", (event) => {
            const target = event.target;
            cursor.classList.toggle(
                "hover",
                target instanceof Element && !!target.closest(HOVER_SELECTOR)
            );
        }, { passive: true });

        document.addEventListener("pointerdown", () => cursor.classList.add("active"), { passive: true });
        document.addEventListener("pointerup", () => cursor.classList.remove("active"), { passive: true });
        document.documentElement.addEventListener("mouseleave", () => cursor.classList.add("hidden"));
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init, { once: true });
    } else {
        init();
    }
})();
