import { rest } from "msw";

export const handlers = [
  rest.post("/api/login", async (req, res, ctx) => {
    const { email, password } = await req.json();

    if (email === "test@example.com" && password === "123456") {
      return res(ctx.status(200), ctx.json({ message: "Login Successful" }));
    }

    if (email === "wrong@test.com") {
      return res(ctx.status(400), ctx.json({ message: "Invalid credentials" }));
    }

    return res(ctx.status(500), ctx.json({ message: "Server Error" }));
  }),
];
