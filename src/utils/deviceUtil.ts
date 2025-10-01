import { DeviceInfo } from "@/types";
import { Capacitor } from "@capacitor/core";
import { Device } from "@capacitor/device";
import notificationService from "@/services/NotificationService";
import config from "../../package.json";
import { storageService } from "@/services";
import { STORAGE_KEYS } from "@/constants/storageKeys";
import { getPlatformInfo } from "./platformUtils";


function getOSVersion(): string {
    try {
        if (typeof navigator === "undefined") return "unknown";
        const ua = navigator.userAgent || "";

        let match = ua.match(/Android\s([\d\.]+)/i);
        if (match) return match[1];

        match = ua.match(/OS\s([\d\_]+)\slike\sMac\sOS\sX/i); // iOS
        if (match) return match[1].replace(/_/g, ".");

        match = ua.match(/CPU\s(iPhone)?\s?OS\s([\d\_]+)\slike\sMac\sOS\sX/i);
        if (match) return match[2].replace(/_/g, ".");

        match = ua.match(/Mac\sOS\sX\s([\d\_]+)/i);
        if (match) return match[1].replace(/_/g, ".");

        match = ua.match(/Windows\sNT\s([\d\.]+)/i);
        if (match) return match[1];

        return "unknown";
    } catch {
        return "unknown";
    }
}

export const DeviceUtil = {
    appendDeviceDetails: async (obj: any = {}) => {
        const deviceInfo: DeviceInfo = {
            deviceId: localStorage.getItem(STORAGE_KEYS.DEVICE_ID) || '',
            deviceType: getPlatformInfo().platform,
            osVersion: getOSVersion(),
            appVersion: (config as any)?.version,
            fcmToken: localStorage.getItem(STORAGE_KEYS.FCM_TOKEN) || ''
        };

        obj.deviceInfo = deviceInfo;
        return obj;
    }
};