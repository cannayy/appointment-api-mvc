require('dotenv').config();
const app = require('./src/app');
const { sequelize } = require('./src/models');

const PORT = process.env.PORT || 3000;

(async () => {
  try {
    await sequelize.authenticate();
    console.log('MySQL bağlantısı başarılı ✅');

    // hızlı teslim için: tabloyu otomatik oluşturur (migration yok)
    await sequelize.sync({ alter: true });
    console.log('Tablolar senkronize ✅');

    app.listen(PORT, () => {
      console.log(`Server ${PORT} portunda çalışıyor 🚀`);
    });
  } catch (err) {
    console.error('Başlatma hatası ❌:', err.message);
    process.exit(1);
  }
})();
