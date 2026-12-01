import * as fs from "fs";

export type Machine = {
	targetLights: boolean[];
	buttonsPanel: Button[]
	joltage: number[];
}

export type Button = boolean[];

function main() {
	console.time("TotalExecutionTime");

	console.log("Starting Solution for Day 10 of Advent of Code!");
	const machines = getMachines("years/2025/day-10/puzzle-input.txt");

	console.time("calcMinButtonPresses");
	const minButtonPresses = calcMinButtonPresses(machines);
	console.log(`minButtonPresses: ${minButtonPresses}`);
	console.timeEnd("calcMinButtonPresses");

	console.time("findJoltageSolution");
	const joltageButtonPresses = calcButtonPressesForJoltageSolution(machines);
	console.log(`joltageButtonPresses: ${joltageButtonPresses}`);
	console.timeEnd("findJoltageSolution");

	console.timeEnd("TotalExecutionTime");
}

function getMachines(filePath: string): Machine[] {
	const fileContent = fs.readFileSync(filePath, "utf8");
	const lines = fileContent.split("\n").filter(line => line.trim() !== "")
	const machines: Machine[] = lines.map(l => {
		const splitLine = l.split(" ");
		const targetLights: boolean[] = [...splitLine[0].slice(1, -1)]
			.map(c => c === "." ? false : true);
		const joltage: number[] = numbersFromString(splitLine[splitLine.length - 1]);
		const buttonsPanel: Button[] = splitLine.slice(1, -1)
			.map(buttonStr => buttonFromString(buttonStr, targetLights.length));
		return {
			targetLights,
			buttonsPanel,
			joltage
		};
	});
	return machines;
}

function numbersFromString(inputString: string): number[] {
	// remove brackets at first and last index
	const numberString = inputString.slice(1, -1);
	return numberString.split(",").map(n => parseInt(n.trim()));
}

function buttonFromString(inputString: string, lenPanel: number): Button {
	const button: Button = Array(lenPanel).fill(false);
	const numbers = numbersFromString(inputString);
	for (const n of numbers) {
		button[n] = true;
	}
	return button;
}

function calcMinButtonPresses(machines: Machine[]): number {
	let total = 0;
	for (let i = 0; i < machines.length; i++) {
		const machine = machines[i];
		const minPresses = findMinButtonPresses(machine.targetLights, machine.buttonsPanel)
		total += minPresses;
	}
	return total;
}

function findMinButtonPresses(target: boolean[], buttons: Button[]): number {
	const start: boolean[] = Array(target.length).fill(false);
	const buttonIndices: number[] = [...buttons.keys()];
	const combinations = getCombinations(buttonIndices).sort((a, b) => a.length - b.length);

	for (const comb of combinations) {
		const buttonComb: Button[] = comb.map(i => buttons.at(i)!);
		const result = combineButtons(start, buttonComb);
		if (arraysMatch(result, target)) {
			return buttonComb.length;
		}
	}
	throw new Error(`could not find combination for target: ${target}`);
}

export function getCombinations(indices: number[]): number[][] {
	const result: number[][] = [[]];

	for (const i of indices) {
		const newCombinations = result.map(subset => [...subset, i]);
		result.push(...newCombinations);
	}
	return result
}

export function combineButtons(start: boolean[], buttons: Button[]): boolean[] {
	const panelSize = start.length;
	const result = start.slice();
	for (const button of buttons) {
		for (let i = 0; i < panelSize; i++) {
			result[i] = result[i] != button[i];
		}
	}
	return result;
}

function calcButtonPressesForJoltageSolution(machines: Machine[]): number {
	let totalButtonPresses = 0;
	for (let i = 0; i < machines.length; i++) {
		const machine = machines[i];
		console.log(`searching solution for machine ${i}`);
		totalButtonPresses += findJoltageSolution(machine).length;
	}
	return totalButtonPresses;
}

function findJoltageSolution(machine: Machine): Button[] {
	const solutionStack: Button[] = [];
	const disabledButtons: number[] = [];
	let currentState = countButtons(solutionStack, machine.targetLights.length);
	while (!arraysMatch(currentState, machine.joltage)) {
		console.log(currentState);
		const nextButton = findNextButton(machine.joltage, machine.buttonsPanel, disabledButtons, solutionStack);
		solutionStack.push(nextButton);
		currentState = countButtons(solutionStack, machine.targetLights.length)
	}
	return solutionStack;
}

function findNextButton(target: number[], buttons: Button[], disabledButtons: number[], partialSolution: Button[]): Button {
	if (buttons.length == 0) {
		throw new Error("Value Error: can not find solution without buttons");
	}

	const remainingTarget: number[] = getRemaining(target, partialSolution);
	disableButtons(remainingTarget, buttons, disabledButtons);
	const buttonsForLowestPosition: number[] = findLowestPositionButtons(remainingTarget, buttons, disabledButtons);
	const largestButton: Button = findLargestButton(buttons, buttonsForLowestPosition);
	return largestButton;
}

function getRemaining(target: number[], current: Button[]): number[] {
	const result = target.slice();
	const currentStatus = countButtons(current, target.length);
	for (let i = 0; i < currentStatus.length; i++) {
		result[i] -= currentStatus[i];
	}
	return result;
}

export function disableButtons(remainingTarget: number[], buttons: Button[], disabledButtons: number[]) {
	// disable a button if it would reduce the remaining target below zero
	for (let i = 0; i < buttons.length; i++) {
		if (disabledButtons.includes(i)) {
			continue;
		}
		for (let j = 0; j < remainingTarget.length; j++) {
			if (remainingTarget[j] == 0 && buttons[i][j]) {
				disabledButtons.push(j);
				break;
			}
		}
	}
}

export function findLowestPositionButtons(remainingTarget: number[], buttons: Button[], disabledButtons: number[]): number[] {
	const lowestPositions: number[] = findLowestPositions(remainingTarget);
	const lowestPositionButtons: number[] = [];
	for (let i = 0; i < buttons.length; i++) {
		const button = buttons[i];
		if (disabledButtons.includes(i)) {
			continue;
		}
		for (const pos of lowestPositions) {
			if (button[pos]) {
				lowestPositionButtons.push(i);
				break;
			}
		}
	}
	return lowestPositionButtons;
}

export function findLowestPositions(remainingTarget: number[]): number[] {
	let minTarget = Number.POSITIVE_INFINITY;
	let lowestPositions: number[] = [];
	for (let i = 0; i < remainingTarget.length; i++) {
		const target = remainingTarget[i];
		if (target < minTarget && target > 0) {
			minTarget = target;
			lowestPositions = [];
		}
		if (target === minTarget) {
			lowestPositions.push(i);
		}
	}
	return lowestPositions;
}

function findLargestButton(allButtons: Button[], selectedButtons: number[]): Button {
	const buttons: Button[] = selectedButtons.map(i => allButtons[i]);
	let maxButtonSize = 0;
	let largestButton: Button = [];
	for (const button of buttons) {
		if (button.length > maxButtonSize) {
			maxButtonSize = button.length;
			largestButton = button;
		}
	}
	return largestButton;
}

function countButtons(buttons: Button[], lenButtons: number): number[] {
	const result: number[] = Array(lenButtons).fill(0);
	if (buttons.length == 0) {
		result;
	}
	for (const button of buttons) {
		for (let i = 0; i <= button.length; i++) {
			if (button[i]) {
				result[i]++;
			}
		}
	}
	return result;
}

export function arraysMatch(arr1: any[], arr2: any[]): boolean {
	return arr1.every((val, index) => val === arr2[index]);
}

if (import.meta.main) {
	main();
}
