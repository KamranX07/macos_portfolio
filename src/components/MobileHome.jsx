import dayjs from "dayjs";
import { BatteryFull, Signal, Wifi } from "lucide-react";

import { dockApps } from "#constants";
import useWindowStore from "#store/window";

const mobileApps = [
    ...dockApps,
    { id: "resume", name: "Resume", icon: "pdf.png", canOpen: true },
];

const dockAppIds = ["finder", "safari", "photos", "contact"];

const MobileAppIcon = ({ app, onOpen }) => (
    <button
        type="button"
        className="ios-app-icon"
        onClick={() => onOpen(app.id)}
        aria-label={`Open ${app.name}`}
    >
        <img src={`/images/${app.icon}`} alt="" />
        <span>{app.name}</span>
    </button>
);

const MobileHome = () => {
    const { windows, openWindow, closeWindow } = useWindowStore();

    const openApp = (appId) => {
        Object.entries(windows).forEach(([id, appWindow]) => {
            if (appWindow.isOpen) closeWindow(id);
        });
        openWindow(appId);
    };

    const dock = mobileApps.filter((app) => dockAppIds.includes(app.id));

    return (
        <section id="mobile-home" aria-label="iPhone home screen">
            <div className="ios-home-content">
                <p className="ios-greeting">Welcome to</p>
                <h1>My Portfolio</h1>

                <nav className="ios-app-grid" aria-label="Apps">
                    {mobileApps.map((app) => (
                        <MobileAppIcon key={app.id} app={app} onOpen={openApp} />
                    ))}
                </nav>
            </div>

            <div className="ios-home-dock" aria-label="Favorite apps">
                {dock.map((app) => (
                    <MobileAppIcon key={app.id} app={app} onOpen={openApp} />
                ))}
            </div>
        </section>
    );
};

export const MobileStatusBar = () => {
    const { windows, closeWindow } = useWindowStore();
    const hasOpenWindow = Object.values(windows).some((appWindow) => appWindow.isOpen);

    const returnHome = () => {
        Object.entries(windows).forEach(([id, appWindow]) => {
            if (appWindow.isOpen) closeWindow(id);
        });
    };

    return (
        <>
            <div
                className={`ios-status-bar${hasOpenWindow ? " is-app-open" : ""}`}
                aria-label="Status bar"
            >
                <time>{dayjs().format("h:mm")}</time>
                <div className="ios-status-icons" aria-hidden="true">
                    <Signal size={15} />
                    <Wifi size={16} />
                    <BatteryFull size={19} />
                </div>
            </div>
            <button
                type="button"
                className={`ios-home-indicator${hasOpenWindow ? " is-app-open" : ""}`}
                aria-label="Return to home screen"
                onClick={returnHome}
            />
        </>
    );
};

export default MobileHome;
