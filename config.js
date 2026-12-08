// Mağaza sürümü: adres "?store" ile açıldığında (Play Store paketi böyle açar) kaynağı belgelenemeyen
// fotoğraflar ve sağlık durumuna göre menü uyarlaması kapatılır. Web sürümü etkilenmez.
export const STORE = typeof location !== 'undefined' && new URLSearchParams(location.search).has('store');
