package main

import (
	"log"
	"net/http"

	"github.com/example/team-task-manager/internal/api"
)

func main() {
	router := api.NewRouter()
	log.Println("listening on :8080")
	log.Fatal(http.ListenAndServe(":8080", router))
}
