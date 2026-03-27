export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { expoPushToken, petName, message, petId } = req.body;

    if (!expoPushToken || !message || !petName) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const payload = {
      to: expoPushToken,
      sound: "default",
      title: `Message about ${petName}`,
      body: message,
      data: { petId },
    };

    const response = await fetch("https://exp.host/--/api/v2/push/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const result = await response.json();
    return res.status(200).json({ success: true, result });
  } catch (err) {
    console.error("Notification error:", err);
    return res.status(500).json({ error: "Internal server error" });
  }
}
