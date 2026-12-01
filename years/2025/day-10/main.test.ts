import { describe, expect, test } from "vitest";
import { combineButtons, disableButtons, findLowestPositionButtons, findLowestPositions, getCombinations } from "./main";

describe.each([
	{
		indices: [0, 1, 2],
		expected: [[], [0], [1], [0, 1], [2], [0, 2], [1, 2], [0, 1, 2]]
	},
	{
		indices: [0, 1],
		expected: [[], [0], [1], [0, 1]]
	},
	{
		indices: [1, 2, 3, 4],
		expected: [[], [1], [2], [1, 2], [3], [1, 3], [2, 3], [1, 2, 3], [4], [1, 4],
		[2, 4], [1, 2, 4], [3, 4], [1, 3, 4], [2, 3, 4], [1, 2, 3, 4]]
	}
])("getCombinations($indices, $n)", ({ indices, expected }) => {
	test(`Expected: ${expected}`, () => {
		const actual = getCombinations(indices);
		expect(actual).toEqual(expected);
	});
});

describe.each([
	{
		start: [false, false, false],
		buttons: [
			[false, false, true],
			[true, false, false],
		],
		expected: [true, false, true],
	},
	{
		start: [false, false, false],
		buttons: [
			[false, false, true],
			[true, false, true],
			[false, false, true],
		],
		expected: [true, false, true],
	},
])("combineButtons($start, $buttons)", ({ start, buttons, expected }) => {
	test(`Expected: ${expected}`, () => {
		const actual = combineButtons(start, buttons);
		expect(actual).toEqual(expected);
	});
});

describe.each([
	{
		remainingTarget: [0, 1, 1],
		buttons: [
		],
		disabledButtons: [],
		expected: [],
		testName: "no buttons none disabled",
	},
	{
		remainingTarget: [0, 1, 1],
		buttons: [
			[true, false, false]
		],
		disabledButtons: [],
		expected: [0],
		testName: "one button should be disabled",
	},
	{
		remainingTarget: [0, 1, 1],
		buttons: [
			[true, false, false],
			[false, true, true],
		],
		disabledButtons: [],
		expected: [0],
		testName: "two buttons first should be disabled",
	},
])("disableButtons-$testName", ({ remainingTarget, buttons, disabledButtons, expected }) => {
	test(`Expected: ${expected}`, () => {
		disableButtons(remainingTarget, buttons, disabledButtons)
		expect(disabledButtons.length).toEqual(expected.length);
		for (const disabledButton of disabledButtons) {
			expect(expected).toContain(disabledButton);
		}
	});
});

describe.each([
	{
		remainingTarget: [0, 1, 1],
		buttons: [
			[false, true, true],
		],
		disabledButtons: [],
		expected: [0],
		testName: "one button returned",
	},
	{
		remainingTarget: [0, 1, 1],
		buttons: [
			[false, true, false],
			[true, false, false],
		],
		disabledButtons: [],
		expected: [0],
		testName: "two buttons, first returned",
	},
	{
		remainingTarget: [0, 2, 1],
		buttons: [
			[false, true, false],
			[false, false, true],
		],
		disabledButtons: [],
		expected: [1],
		testName: "two buttons second returned",
	},
	{
		remainingTarget: [0, 2, 1, 3, 1],
		buttons: [
			[false, true, false, true, true],
			[false, false, true, false, false],
			[true, false, false, true, true],
			[false, true, false, true, false],
			[false, true, true, false, false],
		],
		disabledButtons: [],
		expected: [0, 1, 2, 4],
		testName: "five buttons two lowest positions, 4 returned",
	},
])("findLowestPositionButtons-$testName", ({ remainingTarget, buttons, disabledButtons, expected }) => {
	test(`Expected: ${expected}`, () => {
		const actual = findLowestPositionButtons(remainingTarget, buttons, disabledButtons)
		//expect(actual.length).toEqual(expected.length);
		for (const b of actual) {
			expect(expected).toContain(b);
		}
	});
});

describe.each([
	{
		remainingTarget: [0, 1, 1],
		expected: [1, 2],
		testName: "two lowest positions",
	},
	{
		remainingTarget: [0, 1, 2],
		expected: [1],
		testName: "one lowest positions",
	},
	{
		remainingTarget: [0, 2, 1, 3, 1],
		expected: [2, 4],
		testName: "five position, two lowest positions",
	},
])("findLowestPosition-$testName", ({ remainingTarget, expected }) => {
	test(`Expected: ${expected}`, () => {
		const actual = findLowestPositions(remainingTarget)
		// expect(actual.length).toEqual(expected.length);
		for (const b of actual) {
			expect(expected).toContain(b);
		}
	});
});
