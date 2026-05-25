package auth

import (
	"testing"
	"time"
)

func TestJWTRoundTrip(t *testing.T) {
	svc := NewJWTService("test-secret", time.Hour)
	token, err := svc.Sign("user-1", "alice@example.com", "org-1")
	if err != nil {
		t.Fatalf("Sign: %v", err)
	}
	claims, err := svc.Verify(token)
	if err != nil {
		t.Fatalf("Verify: %v", err)
	}
	if claims.UserID != "user-1" {
		t.Errorf("expected user-1, got %s", claims.UserID)
	}
	if claims.Email != "alice@example.com" {
		t.Errorf("expected alice@example.com, got %s", claims.Email)
	}
}

func TestJWTExpiry(t *testing.T) {
	svc := NewJWTService("test-secret", -time.Second)
	token, err := svc.Sign("user-1", "alice@example.com", "")
	if err != nil {
		t.Fatalf("Sign: %v", err)
	}
	_, err = svc.Verify(token)
	if err == nil {
		t.Fatal("expected error for expired token")
	}
}

func TestJWTTampered(t *testing.T) {
	svc := NewJWTService("test-secret", time.Hour)
	token, _ := svc.Sign("user-1", "alice@example.com", "")
	_, err := svc.Verify(token + "x")
	if err == nil {
		t.Fatal("expected error for tampered token")
	}
}
