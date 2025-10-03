// api/contact.js
export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({ success: false, error: "Method not allowed" });
    }

    const { name, email, message, recaptchaToken } = req.body || {};
    if (!name || !email || !message) {
        return res.status(400).json({ success: false, error: "Missing fields" });
    }
    if (!recaptchaToken) {
        return res.status(400).json({ success: false, error: "Missing reCAPTCHA token" });
    }

    try {
        // 1) verify v2 with Google
        const params = new URLSearchParams();
        params.append("secret", process.env.RECAPTCHA_SECRET_KEY || "");
        params.append("response", recaptchaToken);

        const verify = await fetch("https://www.google.com/recaptcha/api/siteverify", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: params.toString(),
        });
        const verifyJSON = await verify.json();
        if (!verifyJSON.success) {
            return res.status(200).json({ success: false, error: "Captcha verification failed" });
        }

        // 2) forward to Web3Forms (server-side; keeps key private)
        const w3 = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({
                access_key: process.env.WEB3FORMS_ACCESS_KEY,
                subject: process.env.WEB3FORMS_SUBJECT || "New message from Portfolio Contact Form",
                name,
                email,
                message,
            }),
        });

        const data = await w3.json();
        if (data?.success) {
            return res.status(200).json({ success: true });
        }
        return res.status(200).json({ success: false, error: data?.message || "Forward failed" });
    } catch (e) {
        return res.status(500).json({ success: false, error: "Server error" });
    }
}
