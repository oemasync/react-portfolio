import React from "react";
import { render } from "@testing-library/react";
import HamburgerMenu from "./HamburgerMenu";

test("renders the mobile menu as a native dialog when open", () => {
  render(<HamburgerMenu isOpen={true} onClose={() => undefined} />);
  const dialog = document.querySelector("dialog.mobile-menu");
  expect(dialog).not.toBeNull();
  expect(dialog?.hasAttribute("open")).toBe(true);
  expect(dialog!.getAttribute("aria-label")).toBeTruthy();
});

test("renders no dialog when closed", () => {
  render(<HamburgerMenu isOpen={false} onClose={() => undefined} />);
  expect(document.querySelector("dialog.mobile-menu")).toBeNull();
});
