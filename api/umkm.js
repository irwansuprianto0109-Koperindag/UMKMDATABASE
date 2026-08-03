export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  // Ambil URL API dari environment variable
  const API_URL = process.env.EXTERNAL_API_URL; 
  
  if (!API_URL) {
    return res.status(500).json({ 
      error: 'URL API eksternal belum dikonfigurasi. Silakan atur variabel environment EXTERNAL_API_URL.' 
    });
  }

  try {
    // Nantinya, jika API membutuhkan autentikasi seperti Bearer token, Anda bisa menambahkannya di headers
    const response = await fetch(API_URL, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        // 'Authorization': `Bearer ${process.env.EXTERNAL_API_TOKEN}` // Uncomment jika perlu token
      }
    });

    if (!response.ok) {
      throw new Error(`Gagal mengambil data dari API: ${response.status} - ${response.statusText}`);
    }

    const data = await response.json();
    
    // Kembalikan data dari API eksternal
    return res.status(200).json(data);
  } catch (error) {
    console.error('Error saat memanggil API eksternal:', error);
    return res.status(500).json({ error: 'Terjadi kesalahan pada server saat mengambil data API.' });
  }
}

