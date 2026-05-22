# BIST Financial Tracker

A lightweight Node.js script that fetches fundamental financial metrics for selected Borsa Istanbul (BIST) stocks and logs them into a local SQLite database. Built for automated tracking and custom fundamental analysis without relying on paid financial APIs.

## Features
* **Free Data Source:** Utilizes the `yahoo-finance2` library to scrape data (no API keys required).
* **Core Metrics Tracked:** Pulls Price, Trailing P/E Ratio, Market Cap, Total Debt, and Total Revenue.
* **Local Storage:** Automatically initializes and writes historical records to an SQLite database (`portfolio_data.db`).
* **Customizable:** Pre-configured for a specific 8-stock portfolio, but easily expandable by adding new tickers with the `.IS` suffix.

## Prerequisites
* [Node.js](https://nodejs.org/) installed on your machine.

## Installation

1. Clone this repository to your local machine.
2. Install the required dependencies:

```bash
npm install yahoo-finance2 sqlite3
