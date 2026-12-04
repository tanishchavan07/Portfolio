import { fireEvent, render, screen, within } from "@testing-library/react";
import App from "./App";

beforeAll(() => {
  window.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() { return []; }
  };
  HTMLCanvasElement.prototype.getContext = () => null;
});

test("renders the control room identity, sections, and primary navigation", () => {
  render(<App />);

  expect(screen.getByRole("heading", { level: 1, name: /tanish santosh chavan/i })).toBeInTheDocument();
  expect(screen.getByRole("navigation", { name: /primary navigation/i })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /professional experience/i })).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: /my tech stack/i })).toBeInTheDocument();
  expect(screen.getByText("tanish@control-room:~$")).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /skip boot/i })).toBeInTheDocument();
  expect(screen.queryByText(/tools in the system/i)).not.toBeInTheDocument();
  expect(screen.queryByRole("button", { name: /programming languages/i })).not.toBeInTheDocument();
});

test("shows current project previews and the styled fallback for the non-embedded project", () => {
  render(<App />);

  expect(screen.getByTitle("Git Score live website preview")).toHaveAttribute("src", "https://git-score-sandy.vercel.app");
  expect(screen.getByTitle("Clinic Management live website preview")).toHaveAttribute("src", "https://clinic-one-rosy.vercel.app");
  expect(screen.queryByTitle("EasyTrack live website preview")).not.toBeInTheDocument();
  expect(screen.getByText(/PREVIEW UNAVAILABLE/i)).toBeInTheDocument();
  expect(screen.getAllByRole("link", { name: /live demo/i })[2]).toHaveAttribute(
    "href",
    "https://project-manager-3dwdbbo26-tanishchavan06-3441s-projects.vercel.app/"
  );
});

test("keeps live and source links separate and offers the resume download", () => {
  render(<App />);

  expect(screen.getAllByRole("link", { name: /live demo/i })[0]).toHaveAttribute(
    "href",
    "https://git-score-sandy.vercel.app"
  );
  expect(screen.getByRole("link", { name: "View Git Score source code on GitHub" })).toHaveAttribute(
    "href",
    "https://github.com/tanishchavan07/Git-Score"
  );
  expect(screen.getByRole("link", { name: "View EasyTrack source code on GitHub" })).toHaveAttribute(
    "href",
    "https://github.com/tanishchavan07/project_manager"
  );
  expect(screen.getAllByRole("link", { name: /resume/i }).some((link) => (
    link.getAttribute("href") === "/Tanish_Chavan_Resume.pdf" && link.hasAttribute("download")
  ))).toBe(true);
});

test("exposes contact links and the academic score", () => {
  render(<App />);

  expect(screen.getByRole("link", { name: /send email/i })).toHaveAttribute("href", "mailto:tanishchavan06@gmail.com");
  expect(screen.getByRole("link", { name: /connect/i })).toHaveAttribute("href", "https://linkedin.com/in/tanish-chavan");
  expect(screen.getByRole("link", { name: /view profile/i })).toHaveAttribute("href", "https://github.com/tanishchavan07");
  expect(screen.getByLabelText("CGPA: 9.63 out of 10")).toBeInTheDocument();
});

test("copies the email address and announces the result", async () => {
  const writeText = jest.fn().mockResolvedValue(undefined);
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    value: { writeText },
  });
  render(<App />);

  fireEvent.click(screen.getByRole("button", { name: "Copy" }));

  expect(writeText).toHaveBeenCalledWith("tanishchavan06@gmail.com");
  expect(await screen.findByRole("button", { name: "Copied!" })).toBeInTheDocument();
  expect(document.querySelector(".contact-card__status")).toHaveTextContent("Copied!");
});

test("opens full project details in a keyboard-accessible dialog", () => {
  render(<App />);

  fireEvent.click(screen.getAllByRole("button", { name: /view details/i })[0]);
  expect(screen.getByRole("dialog", { name: "Git Score" })).toBeInTheDocument();
  expect(screen.getByText("Saved profiles and personal/global leaderboards")).toBeInTheDocument();
  fireEvent.keyDown(document, { key: "Escape" });
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
});

test("does not render a Code action for projects without a source link", () => {
  render(<App />);

  const clinicTitle = screen.getByRole("heading", { name: "Clinic Management", level: 3 });
  const clinicCard = clinicTitle.closest(".project-card");
  expect(within(clinicCard).queryByRole("link", { name: /code/i })).not.toBeInTheDocument();
});
