.PHONY: deps fmt check-local check
deps:
	npm ci --prefer-offline --no-audit --no-fund

fmt:
	./node_modules/.bin/prettier --plugin prettier-plugin-svelte --single-quote --write src demo tests scripts *.ts *.js

check-local:
	npm run check
	npm run test:unit -- --maxWorkers=1

check:
	docker compose run --build --rm test
