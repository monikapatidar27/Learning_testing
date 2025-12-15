import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import LoginForm from "./LoginForm";

test("successful login (integration)", async () => {
  const user = userEvent.setup();
  const onSuccess = jest.fn();

  render(<LoginForm onSuccess={onSuccess} />);

  await user.type(screen.getByPlaceholderText(/email/i), "test@example.com");
  await user.type(screen.getByPlaceholderText(/password/i), "123456");
  await user.click(screen.getByRole("button", { name: /login/i }));

  expect(await screen.findByText("Login Successful")).toBeInTheDocument();
  expect(onSuccess).toHaveBeenCalled();
});
const user = userEvent.setup();
const onSuccess = jest.fn();
render (<LoginForm onSuccess={onSuccess}/>);
await user.type(screen.getByPlaceholderText(/email/i),"test@ex")
test("shows invalid credentials error", async () => {
  const user = userEvent.setup();

  render(<LoginForm />);

  await user.type(screen.getByPlaceholderText(/email/i), "wrong@test.com");
  await user.type(screen.getByPlaceholderText(/password/i), "wrong");
  await user.click(screen.getByRole("button", { name: /login/i }));

  expect(await screen.findByRole("alert"))
    .toHaveTextContent("Invalid credentials");
});

test("handles server error (500)", async () => {
  const user = userEvent.setup();

  render(<LoginForm />);

  await user.type(screen.getByPlaceholderText(/email/i), "any@test.com");
  await user.type(screen.getByPlaceholderText(/password/i), "123");
  await user.click(screen.getByRole("button", { name: /login/i }));

  expect(await screen.findByRole("alert"))
    .toBeInTheDocument();
});
