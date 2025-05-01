
export default async function handler(req, res) {
  const message = req.body.message;

  console.log("Nachricht von Vapi:", message);

  if (message?.type === "function-call") {
    return res.status(200).json({ result: "Funktion erfolgreich ausgeführt." });
  }

  return res.status(200).json({ result: "OK" });
}
