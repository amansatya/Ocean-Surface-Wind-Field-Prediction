import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import App from "./App";

describe("Application Landing Page", () => {
    it("renders the project title", () => {
        render(<App />);

        expect(
            screen.getByText("India Wind Field")
        ).toBeInTheDocument();
    });

    it("renders the regional wind explorer section", () => {
        render(<App />);

        expect(
            screen.getByText("Regional Wind Field Explorer")
        ).toBeInTheDocument();
    });

    it("displays the development status", () => {
        render(<App />);

        expect(
            screen.getByText("Development Progress")
        ).toBeInTheDocument();
    });

    it("displays the map placeholder", () => {
        render(<App />);

        expect(
            screen.getByText("Wind Map Coming Soon")
        ).toBeInTheDocument();
    });
});