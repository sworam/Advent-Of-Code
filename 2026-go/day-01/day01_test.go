package main

import (
	"slices"
	"testing"
)

func TestFindMostCommon(t *testing.T) {

	t.Run("most common", func(t *testing.T) {
		ids := []int{57, 57, 55, 57, 76, 78, 57, 45, 43, 78, 43, 76, 43, 78, 57, 45, 57, 76, 43, 43, 76}
		number := 3
		direction := "DESC"

		got := FindTopK(ids, number, direction)
		want := []int{76, 57, 43}

		if len(got) != len(want) {
			t.Errorf("got len %d want %d given %v and number %d", len(got), len(want), ids, number)
			return
		}

		for _, wantValue := range want {
			if !slices.Contains(got, wantValue) {
				t.Errorf("got %v does not contain want %d ", got, wantValue)
			}
		}
	})

	t.Run("multiplied", func(t *testing.T) {
		ids := []int{57, 57, 55, 57, 76, 78, 57, 45, 43, 78, 43, 76, 43, 78, 57, 45, 57, 76, 43, 43, 76}
		number := 3
		direction := "DESC"

		got := FindTopKMultiplied(ids, number, direction)
		want := 186276

		if got != want {
			t.Errorf("got %d want %d given %v and number %d", got, want, ids, number)
		}
	})

}

func TestSortIntMap(t *testing.T) {
	t.Run("sort ASC", func(t *testing.T) {
		m := map[int]int{57: 6, 55: 1, 76: 4, 78: 3, 45: 2, 43: 5}
		direction := "ASC"

		want := []int{55, 45, 78, 76, 43, 57}
		got, error := SortIntMap(m, direction)

		if error != nil {
			t.Errorf("error: %v for %v with direction %v", error, m, direction)
		}

		if len(got) != len(want) {
			t.Errorf("got len %d want %d given %v", len(got), len(want), m)
			return
		}

		for i, wantValue := range want {
			gotValue := got[i]
			if gotValue != wantValue {
				t.Errorf("got %d want %d at index %d", gotValue, wantValue, i)
			}
		}
	})

	t.Run("sort DESC", func(t *testing.T) {
		m := map[int]int{57: 6, 55: 1, 76: 4, 78: 3, 45: 2, 43: 5}
		direction := "DESC"

		want := []int{57, 43, 76, 78, 45, 55}
		got, error := SortIntMap(m, direction)

		if error != nil {
			t.Errorf("error: %v for %v with direction %v", error, m, direction)
		}

		if len(got) != len(want) {
			t.Errorf("got len %d want %d given %v", len(got), len(want), m)
			return
		}

		for i, wantValue := range want {
			gotValue := got[i]
			if gotValue != wantValue {
				t.Errorf("got %d want %d at index %d", gotValue, wantValue, i)
			}
		}
	})

	t.Run("sort UNKNOWN", func(t *testing.T) {
		m := map[int]int{57: 6, 55: 1, 76: 4, 78: 3, 45: 2, 43: 5}
		direction := "UNKNOWN"

		_, error := SortIntMap(m, direction)

		if error == nil {
			t.Errorf("there was no error for %v with direction %v", m, direction)
		}
	})
}

func TestFindLeastCommon(t *testing.T) {
	// 57: IIIIII
	// 55: I
	// 76: IIII
	// 78: III
	// 45: II
	// 43: IIIII
	// Least Common: 55, 45, 78
	// Multiplied: 193050

	t.Run("least common", func(t *testing.T) {
		ids := []int{57, 57, 55, 57, 76, 78, 57, 45, 43, 78, 43, 76, 43, 78, 57, 45, 57, 76, 43, 43, 76}
		number := 3
		direction := "ASC"

		got := FindTopK(ids, number, direction)
		want := []int{55, 45, 78}

		if len(got) != len(want) {
			t.Errorf("got len %d want %d given %v and number %d", len(got), len(want), ids, number)
		}

		for _, wantValue := range want {
			if !slices.Contains(got, wantValue) {
				t.Errorf("got %v does not contain want %d ", got, wantValue)
			}
		}
	})

	t.Run("multiplied", func(t *testing.T) {
		ids := []int{57, 57, 55, 57, 76, 78, 57, 45, 43, 78, 43, 76, 43, 78, 57, 45, 57, 76, 43, 43, 76}
		number := 3
		direction := "ASC"

		got := FindTopKMultiplied(ids, number, direction)
		want := 193050

		if got != want {
			t.Errorf("got %d want %d given %v and number %d", got, want, ids, number)
		}
	})

}
