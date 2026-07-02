package types

import (
	"github.com/Caslus/bolt-core/internal/utils"
)

type CarDetails struct {
	Brand   string  `json:"brand"`
	Model   string  `json:"model"`
	Year    int     `json:"year"`
	Mileage int     `json:"mileage,omitempty"`
	FIPE    float64 `json:"fipe,omitempty"`
}

type AuctionDetails struct {
	CurrentBid float64    `json:"currentBid"`
	EndDate    string     `json:"endDate"`
	Car        CarDetails `json:"car"`
}

type AuctionBot interface {
	GetURL() string
	GetData(manager *utils.Manager, target string) (AuctionDetails, error)
	PlaceBid(manager *utils.Manager, amount float64) error
}
