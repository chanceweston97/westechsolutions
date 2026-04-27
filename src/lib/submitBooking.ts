export type BookingPayload = {
  name: string;
  email: string;
  message: string;
  dateString: string;
  time: string;
};

type Web3FormsResponse = {
  success?: boolean;
  message?: string;
};

/**
 * Sends booking details to your inbox via Web3Forms.
 * Create a free key at https://web3forms.com — use the email you want notifications on.
 */
export async function submitBooking(payload: BookingPayload): Promise<void> {
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();

  if (!accessKey) {
    throw new Error(
      "Booking email is not set up yet. Add VITE_WEB3FORMS_ACCESS_KEY to a .env file in the project root (see .env.example), then restart the dev server."
    );
  }

  const messageBody = [
    payload.message || "(No additional message)",
    "",
    "---",
    `Preferred date: ${payload.dateString}`,
    `Preferred time: ${payload.time}`,
    `From (reply-to): ${payload.name} <${payload.email}>`,
  ].join("\n");

  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      access_key: accessKey,
      subject: `New consultation request — ${payload.name}`,
      name: payload.name,
      email: payload.email,
      message: messageBody,
    }),
  });

  let data: Web3FormsResponse = {};
  try {
    data = (await res.json()) as Web3FormsResponse;
  } catch {
    throw new Error("Invalid response from booking service. Please try again.");
  }

  if (!res.ok || data.success !== true) {
    throw new Error(
      data.message?.trim() ||
        "Could not send your booking right now. Please try again in a few minutes."
    );
  }
}
