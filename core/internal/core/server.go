package core

import (
	"encoding/json"
	"log"
	"net/http"

	"github.com/Caslus/bolt-core/internal/adapters"
	"github.com/Caslus/bolt-core/internal/utils"
)

func GetAuctionData(m *utils.Manager) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		url := r.URL.Query().Get("url")
		log.Printf("Received request for URL: %s", url)
		adapter, err := adapters.MatchAdapter(url)
		if err != nil {
			http.Error(w, "There is no adapter for the provided URL.", http.StatusNotFound)
			return
		}
		data, err := adapter.GetData(m, url)
		if err != nil {
			http.Error(w, "Failed to get auction data.", http.StatusInternalServerError)
			return
		}
		response, err := json.Marshal(data)
		if err != nil {
			http.Error(w, "Failed to marshal auction data.", http.StatusInternalServerError)
			return
		}
		w.Header().Set("Content-Type", "application/json")
		w.Write(response)
	}
}
