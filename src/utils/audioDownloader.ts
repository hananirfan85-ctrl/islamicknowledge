// Robust Audio Downloader utility for Quran Surahs and Islamic audio

export interface DownloadResult {
  success: boolean;
  message: string;
  fallbackUsed?: boolean;
}

export async function downloadAudioFile(
  url: string,
  filename: string,
  onStatusUpdate?: (status: string) => void
): Promise<DownloadResult> {
  if (onStatusUpdate) onStatusUpdate('Starting download...');

  try {
    // Strategy 1: Fetch as blob (Works perfectly with CORS enabled CDNs and forces filename)
    if (onStatusUpdate) onStatusUpdate('Fetching audio file...');
    const response = await fetch(url, { mode: 'cors' });
    
    if (response.ok) {
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = blobUrl;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      
      setTimeout(() => {
        window.URL.revokeObjectURL(blobUrl);
        document.body.removeChild(a);
      }, 1000);

      if (onStatusUpdate) onStatusUpdate('Download completed!');
      return { success: true, message: `Successfully downloaded ${filename}` };
    }
  } catch (err) {
    console.warn('Direct blob fetch failed (likely CORS or iframe security). Falling back to direct trigger.', err);
  }

  // Strategy 2: Direct <a> trigger with download attribute
  try {
    if (onStatusUpdate) onStatusUpdate('Connecting to audio stream...');
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      document.body.removeChild(a);
    }, 500);

    if (onStatusUpdate) onStatusUpdate('Download stream opened!');
    return { 
      success: true, 
      message: `Audio stream opened for ${filename}. Click Save in your browser if prompted.`,
      fallbackUsed: true
    };
  } catch (fallbackError) {
    console.error('Download trigger error:', fallbackError);
    // Strategy 3: Window open fallback
    try {
      window.open(url, '_blank');
      return { 
        success: true, 
        message: 'Opened audio in a new tab for download.', 
        fallbackUsed: true 
      };
    } catch (e) {
      return { 
        success: false, 
        message: 'Unable to initiate download. Please check your browser popup blocker settings.' 
      };
    }
  }
}
