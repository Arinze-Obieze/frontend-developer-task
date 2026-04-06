import { render, screen } from "@testing-library/react";

import { EmptyState } from "./empty-state";

describe("EmptyState", () => {
  it("renders the supplied message and description", () => {
    render(
      <EmptyState
        title="No products found"
        description="Adjust your filters and try again."
      />,
    );

    expect(screen.getByText("Empty state")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "No products found" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Adjust your filters and try again."),
    ).toBeInTheDocument();
  });
});
