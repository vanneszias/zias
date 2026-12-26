import { mail } from "../copy";

export interface Message {
  email: string;
  text: string;
}
export const longest = 5000;

/** What someone filled in, and whether it can be sent. */
export function read(form: FormData) {
  const field = (name: string) => String(form.get(name) ?? "").trim();
  const message: Message = { email: field("email"), text: field("message") };
  return {
    message,
    complete:
      message.email.length < 255 &&
      /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(message.email) &&
      message.text.length > 0 &&
      message.text.length <= longest,
    // A field people don't see. Only a program fills it in.
    robot: field("website") !== "",
  };
}

/** The email it becomes. Answering it goes to whoever wrote it. */
export const letter = ({ email, text }: Message) => ({
  from: { email: mail, name: "zias.be" },
  to: mail,
  replyTo: email,
  subject: `Bericht van ${email}`,
  text: `${text}\n\n${email}, via het formulier op zias.be`,
});
