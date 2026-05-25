package auth

import (
	"context"
	"testing"
	"time"
)

func TestSessionStoreCreateAndGet(t *testing.T) {
	store := NewInMemorySessionStore()
	ctx := context.Background()

	sess := &Session{
		ID:        "sess-abc",
		UserID:    "user-1",
		OrgID:     "org-1",
		CreatedAt: time.Now(),
		ExpiresAt: time.Now().Add(time.Hour),
	}

	if err := store.Create(ctx, sess); err != nil {
		t.Fatal(err)
	}

	got, err := store.Get(ctx, "sess-abc")
	if err != nil {
		t.Fatal(err)
	}
	if got.UserID != "user-1" {
		t.Errorf("want user-1 got %s", got.UserID)
	}
}

func TestSessionStoreExpired(t *testing.T) {
	store := NewInMemorySessionStore()
	ctx := context.Background()

	_ = store.Create(ctx, &Session{
		ID:        "expired-sess",
		UserID:    "user-1",
		ExpiresAt: time.Now().Add(-time.Second),
	})

	_, err := store.Get(ctx, "expired-sess")
	if err != ErrSessionNotFound {
		t.Errorf("expected ErrSessionNotFound, got %v", err)
	}
}
