import { rest } from "msw";

export const handlers = [
  rest.post("/login", async (req, res, ctx) => {
    const { email, password } = await req.json();

    if (email === "test@example.com" && password === "123456") {
      return res(
        ctx.status(200),
        ctx.json({ message: "Login Successful" })
      );
    }

    return res(
      ctx.status(401),
      ctx.json({ message: "Invalid credentials" })
    );
  }),
];
