import { render, screen } from "@testing-library/react";
import BookingForm from "./BookingForm";

test("Renders the BookingForm static text", () => {
    render(<BookingForm />);
    const staticText = screen.getByText("BookingForm");
    expect(staticText).toBeInTheDocument();
});

import { render, screen } from "@testing-library/react";
import BookingForm from "./BookingForm";

test("Write a unit test for the initializeTimes function to validate that it returns the correct expected value."), () => {
    const expected = ["17:00", "18:00", "19:00"]
    const result = initializeTimes();
    expect(result).toEqual(expected);
}

import updateTimes from "./BookingForm";

test("updateTimes returns the same state provided"), () => {
    const state = ["17:00", "18:00", "19:00"]
    const date = new Date();
    const result = updateTimes(state, date);

    expect(result).toEqual(state);
}