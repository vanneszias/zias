import { expect, test } from "bun:test";
import { letter, longest, read } from "./message";

const form = (fields: Record<string, string>) => {
  const data = new FormData();
  for (const [name, value] of Object.entries(fields)) data.set(name, value);
  return data;
};

test("a message with an address can be sent", () => {
  const { complete, robot, message } = read(
    form({ email: " an@example.com ", message: " Dag! " }),
  );
  expect(complete).toBe(true);
  expect(robot).toBe(false);
  expect(message).toEqual({ email: "an@example.com", text: "Dag!" });
});

test("half a message can't", () => {
  for (const [email, message] of [
    ["", "Dag!"],
    ["an@example.com", "  "],
    ["an", "Dag!"],
    ["an@example.com\nBcc: b@example.com", "Dag!"],
    ["an@example.com, b@example.com", "Dag!"],
    ["an@example.com", "a".repeat(longest + 1)],
  ])
    expect(read(form({ email, message })).complete, email).toBe(false);
});

test("a program gives itself away", () => {
  expect(read(form({ website: "https://example.com" })).robot).toBe(true);
});

test("an answer goes to whoever wrote the message", () => {
  const { to, replyTo, text } = letter({
    email: "an@example.com",
    text: "Dag!",
  });
  expect(to).toBe("hello@zias.be");
  expect(replyTo).toBe("an@example.com");
  expect(text).toStartWith("Dag!");
});
