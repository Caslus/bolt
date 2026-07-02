package utils

import (
	"fmt"
	"strconv"
	"strings"
)

func FormatMileage(mileage string) int {
	mileage = strings.ReplaceAll(mileage, ".", "")
	mileage = strings.ReplaceAll(mileage, ",", "")
	result, _ := strconv.Atoi(mileage)
	return result
}

func FormatCurrencyToString(value float64) string {
	result := fmt.Sprintf("%.2f", value)
	parts := strings.Split(result, ".")
	intPart := parts[0]
	decPart := parts[1]
	var intPartWithSep strings.Builder
	for i, digit := range intPart {
		if i > 0 && (len(intPart)-i)%3 == 0 {
			intPartWithSep.WriteString(".")
		}
		intPartWithSep.WriteRune(digit)
	}
	result = intPartWithSep.String() + "," + decPart
	result = "R$ " + result
	return result
}

func FormatCurrencyToFloat(value string) float64 {
	value = strings.ReplaceAll(value, "R$ ", "")
	value = strings.ReplaceAll(value, ".", "")
	value = strings.ReplaceAll(value, ",", ".")
	value = strings.ReplaceAll(value, " ", "")
	value = strings.TrimSpace(value)
	result, _ := strconv.ParseFloat(value, 64)
	return result
}

func FormatStringToInt(value string) int {
	result, _ := strconv.Atoi(value)
	return result
}
