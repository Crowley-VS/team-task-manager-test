package api

import (
	"net/http"
)

func NewRouter() http.Handler {
	mux := http.NewServeMux()
	mux.HandleFunc("/health", func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(http.StatusOK)
	})
	mux.HandleFunc("/api/v1/projects", ProjectsHandler)
	mux.HandleFunc("/api/v1/tasks", TasksHandler)
	mux.HandleFunc("/api/v1/users/me", MeHandler)
	return mux
}
