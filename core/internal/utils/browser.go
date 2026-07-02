package utils

import (
	"log"

	"github.com/playwright-community/playwright-go"
)

type Manager struct {
	pw         *playwright.Playwright
	Browser    playwright.Browser
	Context    playwright.BrowserContext
	HTTPClient *HTTPClient
}

func NewManager() *Manager {
	pw, err := playwright.Run()
	if err != nil {
		log.Fatalf("could not launch playwright: %v", err)
	}

	browser, err := pw.Chromium.Launch(playwright.BrowserTypeLaunchOptions{
		Headless: playwright.Bool(true),
	})
	if err != nil {
		log.Fatalf("could not launch browser: %v", err)
	}

	ctx, _ := browser.NewContext()

	return &Manager{
		pw:         pw,
		Browser:    browser,
		Context:    ctx,
		HTTPClient: NewHTTPClient(),
	}
}

func (m *Manager) NewPage(url string) (playwright.Page, error) {
	page, err := m.Context.NewPage()
	if err != nil {
		return nil, err
	}

	if _, err := page.Goto(url); err != nil {
		return nil, err
	}
	return page, nil
}

func (m *Manager) Close() {
	m.Browser.Close()
	m.Context.Close()
	m.pw.Stop()
}
