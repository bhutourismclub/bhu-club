const cloudinary = require('cloudinary').v2;
const admin = require('firebase-admin');
const axios = require('axios');

// Initialize Firebase Admin (Singleton)
if (!admin.apps.length) {
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY;
  if (projectId && clientEmail && privateKey) {
    admin.initializeApp({ credential: admin.credential.cert({ projectId, clientEmail, privateKey: privateKey.replace(/\\n/g, '\n') }) });
  } else {
    admin.initializeApp({ projectId: projectId || process.env.REACT_APP_FIREBASE_PROJECT_ID });
  }
}

// Initialize Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true
});

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,DELETE,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') return res.status(200).end();

  try {
    const authHeader = req.headers['authorization'];
    if (!authHeader?.startsWith('Bearer ')) return res.status(401).json({ error: 'Unauthorized' });
    const idToken = authHeader.split(' ')[1];
    await admin.auth().verifyIdToken(idToken);

    const { action } = req.query;

    // ACTION: LIST
    if (action === 'list' && req.method === 'GET') {
      const folderPrefix = process.env.CLOUDINARY_FOLDER || 'assets';
      const result = await cloudinary.api.resources({
        type: 'upload',
        prefix: folderPrefix,
        max_results: 100
      });

      const mediaItems = (result.resources || []).map(item => ({
        url: item.secure_url,
        fileName: item.public_id.split('/').pop(),
        contentType: `image/${item.format}`,
        size: item.bytes,
        lastModified: item.created_at,
        key: item.public_id,
      }));
      return res.status(200).json({ data: mediaItems });
    }

    // ACTION: DELETE
    if (action === 'delete' && req.method === 'DELETE') {
      const { key } = req.body;
      if (!key) return res.status(400).json({ error: 'Key (public_id) required' });
      await cloudinary.uploader.destroy(key);
      return res.status(200).json({ success: true });
    }

    // ACTION: UPLOAD (Direct via Signature)
    if (action === 'upload' && req.method === 'POST') {
      // For Admin, we can just return the signature for direct upload
      const timestamp = Math.round((new Date()).getTime() / 1000);
      const folder = process.env.CLOUDINARY_FOLDER || 'assets';
      const signature = cloudinary.utils.api_sign_request(
        { timestamp, folder },
        process.env.CLOUDINARY_API_SECRET
      );

      return res.status(200).json({
        signature,
        timestamp,
        cloudName: process.env.CLOUDINARY_CLOUD_NAME,
        apiKey: process.env.CLOUDINARY_API_KEY,
        folder
      });
    }

    // ACTION: OPTIMIZE (Server-side)
    if (action === 'optimize' && req.method === 'POST') {
      const { sourceUrl, fileBase64, width, height, quality = 'auto', crop = 'fill' } = req.body;
      
      let uploadSource;
      if (sourceUrl) uploadSource = sourceUrl;
      else if (fileBase64) uploadSource = `data:image/jpeg;base64,${fileBase64}`;
      else return res.status(400).json({ error: 'Source required' });

      const result = await cloudinary.uploader.upload(uploadSource, {
        folder: `${process.env.CLOUDINARY_FOLDER || 'assets'}/optimized`,
        transformation: [
          { 
            width: width ? Number(width) : undefined, 
            height: height ? Number(height) : undefined, 
            crop: crop === 'cover' ? 'fill' : (crop ? 'limit' : undefined),
            quality: quality,
            fetch_format: 'auto'
          }
        ]
      });

      return res.status(200).json({ 
        publicUrl: result.secure_url, 
        key: result.public_id, 
        optimized: true,
        originalSize: result.bytes // Cloudinary returns the final size
      });
    }

    return res.status(400).json({ error: 'Invalid action or method' });
  } catch (error) {
    console.error('Media Handler Error:', error);
    return res.status(500).json({ error: error.message });
  }
};

