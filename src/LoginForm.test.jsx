import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import LoginForm from "./LoginForm";
import { server } from "./mocks/server";
import { rest } from "msw";
import "whatwg-fetch";

test("successful login", async () => {
  const user = userEvent.setup();
  const onSuccess = jest.fn();

  render(<LoginForm onSuccess={onSuccess} />);

  await user.type(screen.getByPlaceholderText(/email/i), "test@example.com");
  await user.type(screen.getByPlaceholderText(/password/i), "123456");
  await user.click(screen.getByRole("button", { name: /login/i }));

  await waitFor(() =>
    expect(onSuccess).toHaveBeenCalledWith({ message: "Login Successful" })
  );
});

test("server returns invalid credentials error", async () => {
  const user = userEvent.setup();

  render(<LoginForm />);

  await user.type(screen.getByPlaceholderText(/email/i), "wrong@test.com");
  await user.type(screen.getByPlaceholderText(/password/i), "wrong");
  await user.click(screen.getByRole("button", { name: /login/i }));

  expect(await screen.findByRole("alert")).toHaveTextContent(
    "Invalid credentials"
  );
});

test("handles server 500 error", async () => {
  server.use(
    rest.post("/api/login", (req, res, ctx) => {
      return res(ctx.status(500), ctx.json({ message: "Server Error" }));
    })
  );

  const user = userEvent.setup();

  render(<LoginForm />);

  await user.type(screen.getByPlaceholderText(/email/i), "a@test.com");
  await user.type(screen.getByPlaceholderText(/password/i), "123");
  await user.click(screen.getByRole("button", { name: /login/i }));

  expect(await screen.findByRole("alert")).toHaveTextContent("Server Error");
});
