import { getDisplayMode } from "@packages/core";

const mode = getDisplayMode({ safeMode: true, meetingType: "meet" });
console.log("Popup bootstrapped", mode);
