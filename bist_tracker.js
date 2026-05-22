const yahooFinance = require('yahoo-finance2').default;
const sqlite3 = require('sqlite3').verbose();

// BIST hisseleri Yahoo Finance üzerinde ".IS" uzantısı ile çalışır
const portfolio = [
    'LOGO.IS', 'FROTO.IS', 'THYAO.IS', 'ISMEN.IS', 
    'SISE.IS', 'TUPRS.IS', 'TCELL.IS', 'AEFES.IS'
];

// SQLite veritabanı bağlantısı ve tablo kurulumu
const db = new sqlite3.Database('./portfolio_data.db', (err) => {
    if (err) console.error("Veritabanı hatası:", err.message);
});

db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS financial_metrics (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            ticker TEXT,
            date TEXT,
            price REAL,
            pe_ratio REAL,
            market_cap REAL,
            total_debt REAL,
            total_revenue REAL
        )
    `);
});

async function fetchAndSaveData() {
    console.log("Finansal veriler çekiliyor...\n");
    const today = new Date().toISOString().split('T')[0];

    for (const ticker of portfolio) {
        try {
            // QuoteSummary üzerinden temel finansalları çekiyoruz
            const result = await yahooFinance.quoteSummary(ticker, { 
                modules: ['price', 'summaryDetail', 'financialData'] 
            });

            const price = result.price?.regularMarketPrice || null;
            const peRatio = result.summaryDetail?.trailingPE || null;
            const marketCap = result.price?.marketCap || null;
            const totalDebt = result.financialData?.totalDebt || null;
            const totalRevenue = result.financialData?.totalRevenue || null;

            // Veritabanına yazma işlemi
            const stmt = db.prepare(`
                INSERT INTO financial_metrics 
                (ticker, date, price, pe_ratio, market_cap, total_debt, total_revenue) 
                VALUES (?, ?, ?, ?, ?, ?, ?)
            `);
            stmt.run(ticker, today, price, peRatio, marketCap, totalDebt, totalRevenue);
            stmt.finalize();

            // Konsol çıktısı
            console.log(`[${ticker}] Fiyat: ₺${price} | F/K: ${peRatio ? peRatio.toFixed(2) : 'N/A'} | Borç: ${totalDebt}`);

        } catch (error) {
            console.error(`[${ticker}] Veri çekilirken hata oluştu:`, error.message);
        }
    }
    
    console.log("\nVeriler başarıyla SQLite veritabanına (portfolio_data.db) kaydedildi.");
    db.close();
}

// Scripti çalıştır
fetchAndSaveData();