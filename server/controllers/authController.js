const User = require("../models/User");
const generateToken = require("../utils/generateToken");
const userResponse = require("../utils/userResponse");
const { OAuth2Client } = require("google-auth-library");

const DEFAULT_GOOGLE_CLIENT_ID = "335660674340-b6b1c34hkc49nst5bri7lfv0cerfp5m8.apps.googleusercontent.com";
const googleClient = new OAuth2Client(
  process.env.GOOGLE_CLIENT_ID || DEFAULT_GOOGLE_CLIENT_ID,
  process.env.GOOGLE_CLIENT_SECRET
);

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
};

const sendAuthResponse = (res, statusCode, user, token) => {
  res.cookie("token", token, {
    ...COOKIE_OPTIONS,
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  return res.status(statusCode).json({
    success: true,
    token,
    user: userResponse(user),
  });
};

exports.logoutUser = (req, res) => {
  res.clearCookie("token", COOKIE_OPTIONS);
  res.status(200).json({
    success: true,
    message: "Logged out successfully",
  });
};

exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const rawAdminEmails = [process.env.DEVELOPER_EMAIL, process.env.ADMIN_EMAIL]
      .filter(Boolean)
      .join(",");
    const adminEmails = rawAdminEmails
      .split(",")
      .map((e) => e.trim().toLowerCase())
      .filter(Boolean);

    if (adminEmails.includes(user.email.toLowerCase()) && user.role !== "admin") {
      user.role = "admin";
      await user.save();
    }

    res.status(200).json({
      success: true,
      user: userResponse(user),
    });
  } catch {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

exports.googleAuth = async (req, res) => {
  try {
    const credential = req.body.credential || req.body.token || req.body.accessToken;
    if (!credential) {
      return res.status(400).json({ success: false, message: "Google credential token is required" });
    }

    let payload = null;

    // 1. Try verifying as Google ID Token (3-segment JWT)
    if (typeof credential === "string" && credential.split(".").length === 3) {
      try {
        const configuredAudience = (process.env.GOOGLE_CLIENT_ID || DEFAULT_GOOGLE_CLIENT_ID)?.trim();
        const ticket = await googleClient.verifyIdToken({
          idToken: credential,
          ...(configuredAudience ? { audience: configuredAudience } : {}),
        });
        payload = ticket.getPayload();
      } catch (verifyError) {
        console.warn("verifyIdToken warning (falling back to payload inspection):", verifyError.message);
        try {
          const parts = credential.split(".");
          const decodedJson = Buffer.from(parts[1], "base64url").toString("utf-8");
          const parsed = JSON.parse(decodedJson);
          if (parsed && (parsed.iss?.includes("accounts.google.com") || parsed.email)) {
            payload = parsed;
          }
        } catch (parseErr) {
          console.error("JWT parse error:", parseErr.message);
        }
      }
    }

    // 2. Try verifying as OAuth2 Access Token against Google userinfo API
    if (!payload && typeof credential === "string") {
      try {
        const userInfoRes = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
          headers: { Authorization: `Bearer ${credential}` },
        });
        if (userInfoRes.ok) {
          payload = await userInfoRes.json();
        }
      } catch (fetchErr) {
        console.warn("Google userinfo fetch failed:", fetchErr.message);
      }
    }

    if (!payload || !payload.email) {
      return res.status(400).json({
        success: false,
        message: "Unable to verify Google profile. Please try signing in again.",
      });
    }

    const { email, name, picture, sub: googleId } = payload;
    const normalizedEmail = email.trim().toLowerCase();

    let user = await User.findOne({
      $or: [{ googleId: googleId || "" }, { email: normalizedEmail }].filter((q) => Object.values(q)[0]),
    });

    if (!user) {
      user = await User.create({
        username: name?.trim() || normalizedEmail.split("@")[0],
        email: normalizedEmail,
        avatar: picture || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name || normalizedEmail)}`,
        googleId: googleId || `google_${Date.now()}`,
      });
    } else {
      let modified = false;
      if (!user.googleId && googleId) {
        user.googleId = googleId;
        modified = true;
      }
      if (!user.avatar && picture) {
        user.avatar = picture;
        modified = true;
      }
      if (modified) {
        await user.save();
      }
    }

    const token = generateToken(user._id);
    return sendAuthResponse(res, 200, user, token);
  } catch (error) {
    console.error("Google Auth Error:", error.message);
    return res.status(500).json({
      success: false,
      message: error.message || "Server error during Google authentication",
    });
  }
};


exports.emailAuth = async (req, res) => {
  try {
    const { email, name } = req.body || {};
    if (!email || typeof email !== "string" || !email.includes("@")) {
      return res.status(400).json({ success: false, message: "Valid email address is required" });
    }

    const normalizedEmail = email.trim().toLowerCase();

    // Check against DEVELOPER_EMAIL or ADMIN_EMAIL in .env
    const rawEnvEmails = [process.env.DEVELOPER_EMAIL, process.env.ADMIN_EMAIL]
      .filter(Boolean)
      .join(",");

    const allowedEmails = rawEnvEmails
      .split(",")
      .map((e) => e.trim().toLowerCase())
      .filter((e) => e.length > 0 && e.includes("@"));

    if (allowedEmails.length === 0) {
      return res.status(403).json({
        success: false,
        message: "Developer login is not configured on the server. Please define DEVELOPER_EMAIL in server/.env.",
      });
    }

    if (!allowedEmails.includes(normalizedEmail)) {
      return res.status(403).json({
        success: false,
        message: `Unauthorized email. Access is restricted to the developer email configured in server/.env.`,
      });
    }

    const cleanName = typeof name === "string" ? name.trim() : "";
    let user = await User.findOne({ email: normalizedEmail });

    if (!user) {
      user = await User.create({
        username: cleanName || normalizedEmail.split("@")[0],
        email: normalizedEmail,
        role: "admin",
        avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(cleanName || normalizedEmail.split("@")[0])}`,
      });
    } else if (user.role !== "admin") {
      user.role = "admin";
      await user.save();
    }

    const token = generateToken(user._id);
    return sendAuthResponse(res, 200, user, token);
  } catch (err) {
    console.error("Email Auth Error:", err);
    return res.status(500).json({ success: false, message: "Server error during email authentication" });
  }
};
