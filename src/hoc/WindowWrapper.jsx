import useWindowStore from "#store/window.js"
import { useGSAP } from "@gsap/react";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";

const WindowWrapper = (Component, windowKey) => {
    const Wrapped = (props) => {
        const { focusWindow, windows } = useWindowStore();
        const { isOpen, zIndex } = windows[windowKey];
        const ref = useRef(null);

        useGSAP(() => {
            const el = ref.current;
            if (!el) return;

            if (!isOpen) {
                gsap.killTweensOf(el);
                return;
            }

            const animation = gsap.fromTo(
                el,
                { scale: 0.8, opacity: 0, y: 40 },
                { scale: 1, opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }
            );

            return () => animation.kill();
        }, [isOpen]);

        useGSAP(() => {
            const el = ref.current;
            if (!el) return;

            const mediaQuery = window.matchMedia("(max-width: 767px)");
            let instance;

            const syncDraggable = () => {
                if (mediaQuery.matches) {
                    instance?.kill();
                    instance = undefined;
                    return;
                }

                [instance] = Draggable.create(el, { onPress: () => focusWindow(windowKey) });
            };

            syncDraggable();
            mediaQuery.addEventListener("change", syncDraggable);

            return () => {
                mediaQuery.removeEventListener("change", syncDraggable);
                instance?.kill();
            };
        }, []);

        useLayoutEffect(() => {
            const el = ref.current;
            if (!el) return;
            el.style.display = isOpen ? "block" : "none";
        }, [isOpen]);

        return (
            <section id={windowKey} ref={ref} style={{ zIndex }} className="absolute">
                <Component {...props} />
            </section>
        )
    }

    Wrapped.displayName = `WindowWrapper(${Component.displayName || Component.name || "Component"})`;

    return Wrapped;
}

export default WindowWrapper