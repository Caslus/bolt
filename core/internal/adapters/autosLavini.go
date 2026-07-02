package adapters

import (
	"encoding/json"
	"strings"

	"github.com/Caslus/bolt-core/internal/types"
	"github.com/Caslus/bolt-core/internal/utils"
)

var _ types.AuctionBot = (*LaviniLeiloesAdapter)(nil)

type LaviniLeiloesAdapter struct{}

func (a *LaviniLeiloesAdapter) GetURL() string {
	return "autoslavini.com"
}

type lotResponse struct {
	Lot struct {
		Bid  float64 `json:"bid"`
		End  string  `json:"end"`
		ZTxt struct {
			Descricao struct {
				Marca   string `json:"Marca"`
				Modelo  string `json:"Modelo"`
				Ano     string `json:"Ano do Modelo"`
				KM      string `json:"Quilometragem"`
				ValFipe string `json:"Valor FIPE"`
			} `json:"Descrição"`
		} `json:"z_txt"`
	} `json:"lot"`
}

func (a *LaviniLeiloesAdapter) GetData(manager *utils.Manager, target string) (types.AuctionDetails, error) {
	id := strings.Split(target, "/lot/")[1]

	fields := map[string]string{
		"id": id,
	}
	body, contentType, err := utils.MakeMultipartBody(fields)
	if err != nil {
		return types.AuctionDetails{}, err
	}

	headers := map[string]string{
		"Content-Type": contentType,
	}
	resp, err := manager.HTTPClient.NewRequest("POST", "https://autoslavini.com/api/lot.php", body.Bytes(), headers)
	if err != nil {
		return types.AuctionDetails{}, err
	}
	defer resp.Body.Close()

	var raw lotResponse
	if err := json.NewDecoder(resp.Body).Decode(&raw); err != nil {
		return types.AuctionDetails{}, err
	}

	details := types.AuctionDetails{
		CurrentBid: raw.Lot.Bid,
		EndDate:    raw.Lot.End,
		Car: types.CarDetails{
			Brand:   raw.Lot.ZTxt.Descricao.Marca,
			Model:   raw.Lot.ZTxt.Descricao.Modelo,
			Year:    utils.FormatStringToInt(raw.Lot.ZTxt.Descricao.Ano),
			Mileage: utils.FormatMileage(raw.Lot.ZTxt.Descricao.KM),
			FIPE:    utils.FormatCurrencyToFloat(raw.Lot.ZTxt.Descricao.ValFipe),
		},
	}

	return details, nil
}

func (a *LaviniLeiloesAdapter) PlaceBid(manager *utils.Manager, amount float64) error {
	return nil
}
