import { execSync } from "child_process";
import crypto from "crypto";
import { app } from "electron";
import fs from "fs-extra";
import { JSONFilePreset } from "lowdb/node";
import { join } from "path";
import { getAppDir } from "../root";

type TMeta = {
  license: string;
};

const META_PATH = join(getAppDir(), "meta.json");
const root = app.getAppPath();

const publicKeyPath = join(root, "public.pem");
const PUBLIC_KEY = fs.readFileSync(publicKeyPath, "utf8");

let meta: Awaited<ReturnType<typeof JSONFilePreset<TMeta>>> | null = null;

export const getMeta = async () => {
  if (!meta) {
    if (!(await fs.pathExists(META_PATH))) {
      await fs.writeJSON(META_PATH, {
        license: ""
      });
    }
    meta = await JSONFilePreset<TMeta>(META_PATH, {
      license: ""
    });
  }

  return meta;
};

export function getBiosUUID() {
  try {
    const stdout = execSync("wmic csproduct get UUID").toString();
    const lines = stdout.split("\n").filter(Boolean);
    return lines[1]?.trim(); // The UUID string
  } catch {
    return null;
  }
}

export const loadLicense = async () => {
  const meta = await getMeta();
  return meta.data.license;
};

export const saveLicense = async (license: string) => {
  const meta = await getMeta();
  meta.data.license = license;
  await meta.write();
};

function verifier(key) {
  try {
    const decoded = JSON.parse(Buffer.from(key, "base64").toString());
    const { data, signature } = decoded;

    const isValid = crypto.verify(
      "sha256",
      Buffer.from(data),
      {
        key: PUBLIC_KEY,
        padding: crypto.constants.RSA_PKCS1_PSS_PADDING
      },
      Buffer.from(signature, "base64")
    );

    if (!isValid)
      return {
        success: false,
        message: "Invalid license",
        code: -2
      };

    const payload = JSON.parse(data);

    if (payload.biosId !== getBiosUUID())
      return {
        success: false,
        message: "Invalid license",
        code: -2
      };

    if (new Date(payload.expiry) < new Date())
      return {
        success: false,
        message: "License expired",
        code: -1
      };

    return {
      success: true,
      message: "License valid",
      code: 1
    };
  } catch (err) {
    return {
      success: false,
      message: "Unable to verify license",
      code: -2
    };
  }
}

export const checkLicense = async () => {
  const key = await loadLicense();
  if (!key) {
    return {
      success: false,
      message: "License not found",
      code: 0
    };
  }
  return verifier(key);
};

export const verifyLicense = async (key: string) => {
  const meta = await getMeta();
  try {
    const res = verifier(key);
    if (res.success) {
      meta.data.license = key;
      await meta.write();
    }
    return res;
  } catch (err) {
    return { success: false, message: "Can not add license", code: -1 };
  }
};
