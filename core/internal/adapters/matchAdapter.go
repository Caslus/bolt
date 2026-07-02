package adapters

import (
	"fmt"
	"strings"

	"github.com/Caslus/bolt-core/internal/types"
)

type adapterFactory func() types.AuctionBot

var registry = map[string]adapterFactory{
	"freitasleiloeiro.com.br": func() types.AuctionBot { return &FreitasLeiloeiroAdapter{} },
	"autoslavini.com":         func() types.AuctionBot { return &LaviniLeiloesAdapter{} },
}

func MatchAdapter(url string) (types.AuctionBot, error) {
	for domain, creator := range registry {
		if strings.Contains(url, domain) {
			return creator(), nil
		}
	}
	return nil, fmt.Errorf("no adapter found for url: %s", url)
}
