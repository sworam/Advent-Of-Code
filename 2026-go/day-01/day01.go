package main

import (
	"fmt"
	"log"
	"os"
	"sort"
	"strconv"
	"strings"
)

func GetIds() []int {
	content, err := os.ReadFile("input.txt")
	if err != nil {
		log.Fatal(err)
	}
	lines := strings.Split(string(content), "\n")
	ids := []int{}

	for _, i := range lines {
		if i == "" {
			continue
		}
		j, err := strconv.Atoi(i)
		if err != nil {
			panic(err)
		}
		ids = append(ids, j)
	}
	return ids
}

func FindMostCommon(ids []int, number int) []int {
	counter := map[int]int{}

	for _, i := range ids {
		counter[i] += 1
	}

	keys := make([]int, 0, len(counter))
	for id := range counter {
		keys = append(keys, id)
	}

	sort.SliceStable(keys, func(i, j int) bool {
		return counter[keys[i]] > counter[keys[j]]
	})

	mostCommon := []int{}

	for i := range number {
		mostCommon = append(mostCommon, keys[i])
	}
	return mostCommon
}

func FindMostCommonMultiplied(ids []int, number int) int {
	mostCommon := FindMostCommon(ids, number)
	result := 1

	for _, i := range mostCommon {
		result = result * i
	}
	return result
}

func main() {
	ids := GetIds()
	number := 3
	result := FindMostCommonMultiplied(ids, number)
	fmt.Println("Result day 1-1: ", result)
}
