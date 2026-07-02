package adapters

import (
	"fmt"
	"strings"

	"github.com/Caslus/bolt-core/internal/types"
	"github.com/Caslus/bolt-core/internal/utils"
	"github.com/playwright-community/playwright-go"
)

var _ types.AuctionBot = (*FreitasLeiloeiroAdapter)(nil)

type FreitasLeiloeiroAdapter struct{}

func (a *FreitasLeiloeiroAdapter) GetURL() string {
	return "freitasleiloeiro.com.br"
}

func getCarDetails(page playwright.Page) (types.CarDetails, error) {
	div := page.Locator(".text-secondary.d-flex.flex-column").First()
	description := div.Locator("div").First()
	text, _ := description.InnerText()
	brand := strings.Split(text, "/")[0]
	model := strings.Split(text, "/")[1]
	modelName := strings.Split(model, " - ")[0]
	year := strings.Split(text, "/")[2]

	return types.CarDetails{
		Brand: strings.TrimSpace(brand),
		Model: strings.TrimSpace(modelName),
		Year:  utils.FormatStringToInt(strings.TrimSpace(year)),
	}, nil
}

func getCurrentBid(page playwright.Page) (string, error) {
	div := page.Locator("#dvMaiorLance").First()
	bidStr, _ := div.Locator("div").Last().InnerText()
	return bidStr, nil
}

func getEndDate(page playwright.Page) (string, error) {
	div := page.Locator(".row.box-menu-detalhes").First()
	dateStr, _ := div.Locator(".text-center").Nth(1).InnerText()
	timeStr, _ := div.Locator(".text-center").Nth(2).InnerText()
	return fmt.Sprintf("%s %s", dateStr, timeStr), nil
}

func (a *FreitasLeiloeiroAdapter) GetData(manager *utils.Manager, target string) (types.AuctionDetails, error) {
	page, err := manager.NewPage(target)
	if err != nil {
		return types.AuctionDetails{}, err
	}
	defer page.Close()

	carDetails, err := getCarDetails(page)
	if err != nil {
		return types.AuctionDetails{}, err
	}
	currentBid, err := getCurrentBid(page)
	if err != nil {
		return types.AuctionDetails{}, err
	}
	endDate, err := getEndDate(page)
	if err != nil {
		return types.AuctionDetails{}, err
	}

	return types.AuctionDetails{
		CurrentBid: utils.FormatCurrencyToFloat(currentBid),
		EndDate:    endDate,
		Car:        carDetails,
	}, nil
}

func (a *FreitasLeiloeiroAdapter) PlaceBid(manager *utils.Manager, amount float64) error {
	return nil
}
