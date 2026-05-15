const { initializeFirebase, errorResponse, successResponse } = require('./ai/_lib');
const admin = require('firebase-admin');
const cloudinary = require('cloudinary').v2;

// Initialize Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true
});

/**
 * Public Handler (Consolidated Router)
 * Handles non-authenticated public actions: Submissions, Captcha, Public Media
 */
module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return errorResponse(res, 405, 'Method not allowed');

  const { action, turnstileToken, data } = req.body;
  if (!action) return errorResponse(res, 400, 'Missing action');
  
  // CAPTCHA Verification
  if (action !== 'list-metadata') {
    if (!turnstileToken) {
      return errorResponse(res, 400, 'Captcha verification required');
    }

    try {
      const verifyRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: `secret=${encodeURIComponent(process.env.TURNSTILE_SECRET_KEY)}&response=${encodeURIComponent(turnstileToken)}`,
      });
      const verifyData = await verifyRes.json();
      if (!verifyData.success) {
        return errorResponse(res, 400, 'Captcha verification failed. Please try again.');
      }
    } catch (err) {
      console.error('[Turnstile] Error:', err);
    }
  }

  const db = initializeFirebase();

  try {
    switch (action) {
      case 'submit-entrepreneur':
        return await handleSubmitProfile(db, data, res);
      case 'submit-listing':
        return await handleSubmitListing(db, data, res);
      case 'get-upload-params':
        return await handleGetUploadParams(res);
      case 'optimize-image':
        return await handleOptimizeImage(req.body.imageParams, res);
      case 'list-metadata':
        return await handleListMetadata(db, res);
      default:
        return errorResponse(res, 400, `Unknown action: ${action}`);
    }
  } catch (error) {
    console.error(`[PublicHandler] Action ${action} failed:`, error);
    return errorResponse(res, 500, error.message);
  }
};

async function handleListMetadata(db, res) {
  const [cats, industries, types] = await Promise.all([
    db.collection('categories').get(),
    db.collection('taxonomies').doc('industries').get(),
    db.collection('taxonomies').get()
  ]);

  const listingTypes = types.docs.find(d => d.id === 'listing_types')?.data()?.items || [];
  const startupStages = types.docs.find(d => d.id === 'startup_stages')?.data()?.items || [];
  const employeeSizes = types.docs.find(d => d.id === 'employee_sizes')?.data()?.items || [];
  const cityItems = types.docs.find(d => d.id === 'cities')?.data()?.items || [];
  const industryItems = industries.exists ? (industries.data().items || []) : [];

  return successResponse(res, {
    categories: cats.docs.map(d => ({ id: d.id, ...d.data() })),
    industries: industryItems,
    listing_types: listingTypes,
    startup_stages: startupStages,
    employee_sizes: employeeSizes,
    cities: cityItems
  });
}

async function handleSubmitProfile(db, data, res) {
  if (!data.name || !data.email) return errorResponse(res, 400, 'Missing Name or Email');
  const submission = {
    ...data,
    status: 'pending',
    source: 'public',
    is_featured: false,
    view_count: 0,
    created_at: admin.firestore.FieldValue.serverTimestamp(),
    updated_at: admin.firestore.FieldValue.serverTimestamp(),
    slug: data.slug || generateSlug(data.name)
  };
  const docRef = await db.collection('profiles').add(submission);
  return successResponse(res, { id: docRef.id, name: data.name });
}

async function handleSubmitListing(db, data, res) {
  if (!data.business_name) return errorResponse(res, 400, 'Missing Business Name');
  const submission = {
    ...data,
    status: 'pending',
    source: 'public',
    is_featured: false,
    is_verified: false,
    view_count: 0,
    created_at: admin.firestore.FieldValue.serverTimestamp(),
    updated_at: admin.firestore.FieldValue.serverTimestamp(),
    slug: data.slug || generateSlug(data.business_name)
  };
  const docRef = await db.collection('listings').add(submission);
  return successResponse(res, { id: docRef.id, business_name: data.business_name });
}

/**
 * Generates a signed upload signature for direct Cloudinary uploads
 */
async function handleGetUploadParams(res) {
  const timestamp = Math.round((new Date()).getTime() / 1000);
  const folder = 'public_submissions';
  
  const signature = cloudinary.utils.api_sign_request(
    { timestamp, folder },
    process.env.CLOUDINARY_API_SECRET
  );

  return successResponse(res, {
    signature,
    timestamp,
    cloudName: process.env.CLOUDINARY_CLOUD_NAME,
    apiKey: process.env.CLOUDINARY_API_KEY,
    folder
  });
}

/**
 * Handles server-side upload to Cloudinary (for optimized images)
 */
async function handleOptimizeImage(params, res) {
  const { fileBase64, type = 'profile' } = params;
  
  // Define transformation based on type
  let transformation = [];
  if (type === 'profile' || type === 'logo') {
    transformation = [{ width: 400, height: 400, crop: 'fill', quality: 'auto', fetch_format: 'auto' }];
  } else if (type === 'cover') {
    transformation = [{ width: 1220, height: 320, crop: 'fill', quality: 'auto', fetch_format: 'auto' }];
  }

  try {
    const result = await cloudinary.uploader.upload(`data:image/jpeg;base64,${fileBase64}`, {
      folder: `public_optimized/${type}`,
      transformation
    });

    return successResponse(res, { 
      publicUrl: result.secure_url, 
      key: result.public_id 
    });
  } catch (error) {
    console.error('[Cloudinary] Upload failed:', error);
    return errorResponse(res, 500, 'Image upload failed');
  }
}

function generateSlug(text) {
  return text.toLowerCase().replace(/[^\w ]+/g, '').replace(/ +/g, '-');
}

