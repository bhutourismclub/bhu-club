import { useState, useRef } from 'react';
import { Button } from '../../components/ui/button';
import { Progress } from '../../components/ui/progress';
import { toast } from 'sonner';
import { Upload, X, ImageIcon, Loader2 } from 'lucide-react';
import publicAPI from '../../lib/publicApi';

const PublicImageUploader = ({ onUploadComplete, value, label, turnstileToken, type }) => {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const fileInputRef = useRef(null);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!turnstileToken) {
      toast.error('Please complete the Captcha first');
      return;
    }

    // Standard size check for the raw file
    if (file.size > 5 * 1024 * 1024) {
      toast.error('File size must be less than 5MB');
      return;
    }

    setUploading(true);
    setProgress(10);

    try {
      // If we have a specific type, use the optimization path for strict constraints
      if (type) {
        setProgress(20);
        // Convert to base64
        const reader = new FileReader();
        const base64Promise = new Promise((resolve) => {
          reader.onload = () => resolve(reader.result.split(',')[1]);
          reader.readAsDataURL(file);
        });
        
        const fileBase64 = await base64Promise;
        setProgress(40);

        const response = await publicAPI.optimizeImage(fileBase64, { 
          type, 
          crop: true 
        }, turnstileToken);

        if (response.success && response.data.publicUrl) {
          setProgress(100);
          onUploadComplete(response.data.publicUrl);
          toast.success(`${label || 'Image'} uploaded and optimized`);
        } else {
          throw new Error('Optimization failed');
        }
      } else {
        // Cloudinary signed upload path
        // 1. Get signed params from backend
        const { signature, timestamp, cloudName, apiKey, folder } = await publicAPI.getUploadParams(turnstileToken);
        setProgress(30);

        // 2. Prepare FormData for Cloudinary
        const formData = new FormData();
        formData.append('file', file);
        formData.append('api_key', apiKey);
        formData.append('timestamp', timestamp);
        formData.append('signature', signature);
        formData.append('folder', folder);

        // 3. Upload to Cloudinary
        const xhr = new XMLHttpRequest();
        xhr.open('POST', `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, true);

        xhr.upload.onprogress = (event) => {
          if (event.lengthComputable) {
            const percent = Math.round((event.loaded / event.total) * 60) + 30;
            setProgress(percent);
          }
        };

        xhr.onload = () => {
          if (xhr.status >= 200 && xhr.status < 300) {
            const response = JSON.parse(xhr.responseText);
            setProgress(100);
            onUploadComplete(response.secure_url);
            toast.success('Image uploaded successfully');
          } else {
            console.error('Cloudinary Error:', xhr.responseText);
            toast.error('Upload failed');
          }
          setUploading(false);
        };

        xhr.onerror = () => {
          toast.error('Network error during upload');
          setUploading(false);
        };

        xhr.send(formData);
        return; 
      }
    } catch (error) {
      console.error('Upload error:', error);
      toast.error(error.message || 'Failed to upload image');
    } finally {
      // Only set uploading false if we didn't go into the XHR path (which handles its own finish)
      if (type) setUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      {label && <label className="text-sm font-medium text-stone-700">{label}</label>}
      
      <div className="relative group">
        {value ? (
          <div className="relative aspect-video rounded-xl overflow-hidden border-2 border-stone-200">
            <img src={value} alt="Uploaded" className="w-full h-full object-cover" />
            <button
              onClick={() => onUploadComplete('')}
              className="absolute top-2 right-2 p-1.5 bg-white/90 rounded-full shadow-sm hover:bg-white text-red-600 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className="w-full aspect-video rounded-xl border-2 border-dashed border-stone-200 hover:border-secondary/20 hover:bg-stone-50 transition-all flex flex-col items-center justify-center gap-3 group"
          >
            {uploading ? (
              <div className="text-center space-y-3 w-full px-8">
                <Loader2 className="w-8 h-8 text-secondary animate-spin mx-auto" />
                <p className="text-sm text-stone-500 font-medium">Uploading... {progress}%</p>
                <Progress value={progress} className="h-1.5" />
              </div>
            ) : (
              <>
                <div className="w-12 h-12 bg-stone-100 rounded-full flex items-center justify-center group-hover:bg-primary transition-colors">
                  <Upload className="w-6 h-6 text-stone-400 group-hover:text-secondary" />
                </div>
                <div className="text-center">
                  <p className="text-sm font-medium text-stone-900 group-hover:text-secondary">
                    Click to upload image
                  </p>
                  <p className="text-xs text-stone-500 mt-1">PNG, JPG or WEBP (Max 5MB)</p>
                </div>
              </>
            )}
          </button>
        )}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
        />
      </div>
    </div>
  );
};

export default PublicImageUploader;
