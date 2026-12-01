package main

import (
	"errors"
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

// sort a map of int keys and values by their values
// direction can be either ASC or DESC
// returns a list of the sorted keys
// returns an error if direction is not ASC or DESC
func SortIntMap(m map[int]int, direction string) ([]int, error) {
	keys := make([]int, 0, len(m))
	for id := range m {
		keys = append(keys, id)
	}

	switch direction {
	case "ASC":
		sort.SliceStable(keys, func(i, j int) bool {
			return m[keys[i]] < m[keys[j]]
		})
		return keys, nil
	case "DESC":
		sort.SliceStable(keys, func(i, j int) bool {
			return m[keys[i]] > m[keys[j]]
		})
		return keys, nil
	default:
		return []int{}, errors.New("undefined direction")
	}
}

func FindTopK(ids []int, number int, direction string) []int {
	counter := map[int]int{}

	for _, i := range ids {
		counter[i] += 1
	}

	sortedKeys, error := SortIntMap(counter, direction)
	if error != nil {
		panic(error)
	}

	mostCommon := []int{}

	for i := range number {
		mostCommon = append(mostCommon, sortedKeys[i])
	}
	return mostCommon
}

func FindTopKMultiplied(ids []int, number int, direction string) int {
	mostCommon := FindTopK(ids, number, direction)
	result := 1

	for _, i := range mostCommon {
		result = result * i
	}
	return result
}

func main() {
	ids := GetIds()
	number := 3
	result := FindTopKMultiplied(ids, number, "DESC")
	fmt.Println("Result day 1-1: ", result)
	result2 := FindTopKMultiplied(ids, number, "ASC")
	fmt.Println("Result day 1-2: ", result2)
}
