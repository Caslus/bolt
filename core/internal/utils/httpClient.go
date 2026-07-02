package utils

import (
	"bytes"
	"mime/multipart"
	"net/http"
	"time"
)

type HTTPClient struct {
	HTTPClient *http.Client
	UserAgent  string
}

func NewHTTPClient() *HTTPClient {
	return &HTTPClient{
		HTTPClient: &http.Client{
			Timeout: 15 * time.Second,
		},
		UserAgent: "Mozilla/5.0 (iPhone17,1; CPU iPhone OS 18_2_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Mohegan Sun/4.7.4",
	}
}

// Returns byte buffer and Content-Type
// Example usage:
//
//	fields := map[string]string{
//	    "id": "123456",
//	    "a": "b",
//	}
//
// body, contentType, err := MakeMultipartBody(fields)
func MakeMultipartBody(fields map[string]string) (*bytes.Buffer, string, error) {
	body := &bytes.Buffer{}
	writer := multipart.NewWriter(body)
	for key, value := range fields {
		if err := writer.WriteField(key, value); err != nil {
			return nil, "", err
		}
	}
	if err := writer.Close(); err != nil {
		return nil, "", err
	}

	return body, writer.FormDataContentType(), nil
}

func (c *HTTPClient) NewRequest(method, url string, body []byte, headers map[string]string) (*http.Response, error) {
	req, err := http.NewRequest(method, url, bytes.NewBuffer(body))
	if err != nil {
		return nil, err
	}

	req.Header.Set("User-Agent", c.UserAgent)
	for key, value := range headers {
		req.Header.Set(key, value)
	}

	resp, err := c.HTTPClient.Do(req)
	if err != nil {
		return nil, err
	}

	return resp, nil
}
