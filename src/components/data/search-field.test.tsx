import { act, fireEvent, render, screen } from "@testing-library/react";
import * as React from "react";
import { afterEach, describe, expect, test, vi } from "vitest";

import { SearchField } from "./search-field";

describe("search field", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  test("supports uncontrolled and clear interactions", () => {
    const onValueChange = vi.fn();

    render(<SearchField defaultValue="old" onValueChange={onValueChange} />);

    const input = screen.getByLabelText("Search") as HTMLInputElement;

    expect(input.value).toBe("old");

    fireEvent.change(input, { target: { value: "new" } });

    expect(input.value).toBe("new");
    expect(onValueChange).toHaveBeenCalledWith("new");

    fireEvent.click(screen.getByRole("button", { name: "Clear search" }));

    expect(input.value).toBe("");
    expect(onValueChange).toHaveBeenCalledWith("");
  });

  test("supports controlled value and debounced callbacks", () => {
    vi.useFakeTimers();

    const onDebouncedValueChange = vi.fn();

    render(
      <SearchField
        value="query"
        onDebouncedValueChange={onDebouncedValueChange}
        debounceMs={100}
      />,
    );

    vi.advanceTimersByTime(99);
    expect(onDebouncedValueChange).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1);
    expect(onDebouncedValueChange).toHaveBeenCalledWith("query");
  });

  test("does not repeat the debounced callback when only the parent re-renders", () => {
    vi.useFakeTimers();

    const search = vi.fn();
    function Results() {
      const [results, setResults] = React.useState<string[]>([]);

      return (
        <SearchField
          value="query"
          resultCount={results.length}
          onDebouncedValueChange={(query) => {
            search(query);
            setResults([query]);
          }}
          debounceMs={100}
        />
      );
    }

    render(<Results />);

    for (let round = 0; round < 5; round += 1) {
      act(() => vi.advanceTimersByTime(100));
    }

    expect(search).toHaveBeenCalledTimes(1);
  });

  test("keeps focus in the field after clearing", () => {
    render(<SearchField defaultValue="old" />);

    const clear = screen.getByRole("button", { name: "Clear search" });
    clear.focus();
    fireEvent.click(clear);

    expect(document.activeElement).toBe(screen.getByLabelText("Search"));
  });

  test("renders loading, result count, and shortcut", () => {
    render(<SearchField loading resultCount={3} shortcut="/" />);

    expect(screen.getByText("3 results")).toBeTruthy();
    expect(screen.getByText("/")).toBeTruthy();
  });
});
