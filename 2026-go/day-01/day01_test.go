package main

import (
	"slices"
	"testing"
)

func TestFindMostCommon(t *testing.T) {

	t.Run("most common", func(t *testing.T) {
		ids := []int{57, 57, 55, 57, 76, 78, 57, 45, 43, 78, 43, 76, 43, 78, 57, 45, 57, 76, 43, 43, 76}
		number := 3

		got := FindMostCommon(ids, number)
		want := []int{76, 57, 43}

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

		got := FindMostCommonMultiplied(ids, number)
		want := 186276

		if got != want {
			t.Errorf("got %d want %d given %v and number %d", got, want, ids, number)
		}
	})

}
