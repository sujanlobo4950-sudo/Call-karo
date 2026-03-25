export const APP_NAME = "AirDroid Web Clone";
export const APP_DESCRIPTION = "A fully functional web application for remote device management, file transfer, and messaging, similar to AirDroid.";

export const DEVICE_TYPES = {
  android: "Android",
  ios: "iOS",
  windows: "Windows",
  mac: "macOS",
} as const;

export const FILE_STATUS = {
  pending: "Pending",
  uploading: "Uploading",
  completed: "Completed",
  failed: "Failed",
} as const;
