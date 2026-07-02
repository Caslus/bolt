package main

import (
	"fmt"
	"net/http"

	"github.com/Caslus/bolt-core/internal/core"
	"github.com/Caslus/bolt-core/internal/utils"
)

func main() {
	manager := utils.NewManager()
	defer manager.Close()

	http.HandleFunc("/auction", core.GetAuctionData(manager))

	fmt.Println("Server is running on http://localhost:1982")
	http.ListenAndServe(":1982", nil)
}
