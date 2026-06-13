# Tax Calculator

A simple static Tax Calculator web application.

## Features

- Enter annual income
- Enter tax rate
- Calculate tax amount
- Calculate net income
- Jasmine unit tests
- Dockerfile for Nginx deployment
- Tekton YAML files for pipeline submission

## Run tests

```bash
npm install
npx jasmine
```

## Build Docker image

```bash
docker build -t tax-calculator .
```

## Run Docker container

```bash
docker run -d -p 8080:80 --name tax-calculator tax-calculator
docker ps
```

Then open:

```text
http://localhost:8080
```
