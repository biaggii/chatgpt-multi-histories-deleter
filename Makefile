NAME := chatgpt-multi-histories-deleter
VERSION := $(shell sed -n 's/.*"version":"\([^"]*\)".*/\1/p' manifest.json | head -1)
STAGE := build/$(NAME)-$(VERSION)
FILES := manifest.json src _locales icons chatgpt-multi-histories-deleter.css

.PHONY: all chrome firefox clean

all: chrome firefox

key.pem:
	openssl genrsa -out key.pem 2048 2>/dev/null

chrome: key.pem
	rm -rf $(STAGE) dist/$(NAME)-$(VERSION)-chrome.crx
	mkdir -p $(STAGE) dist
	cp -r $(FILES) $(STAGE)/
	google-chrome --user-data-dir=$(CURDIR)/build/.chrome-pack --no-first-run --pack-extension=$(STAGE) --pack-extension-key=key.pem
	mv $(STAGE).crx dist/$(NAME)-$(VERSION)-chrome.crx

firefox:
	rm -rf $(STAGE) dist/$(NAME)-$(VERSION).xpi
	mkdir -p $(STAGE) dist
	cp -r $(FILES) $(STAGE)/
	cd $(STAGE) && zip -q -r -X ../../dist/$(NAME)-$(VERSION).xpi .

clean:
	rm -rf build dist
