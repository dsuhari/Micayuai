import type { Request, Response } from 'express';

const ELEVENLABS_API_KEY = process.env.ELEVENLABS_API_KEY;
const AGENT_ID = 'agent_7101k4jfsfw2enbshteesd6drhv4';

/**
 * Generate a signed URL for ElevenLabs conversation
 * This is required for secure client-side access to the voice agent
 */
export async function getSignedUrl(req: Request, res: Response) {
  try {
    if (!ELEVENLABS_API_KEY) {
      console.error('ELEVENLABS_API_KEY is not set in environment variables');
      return res.status(500).json({ 
        success: false, 
        message: 'ElevenLabs API key is not configured' 
      });
    }

    const apiUrl = new URL('https://api.elevenlabs.io/v1/convai/conversation/get_signed_url');
    apiUrl.searchParams.set('agent_id', AGENT_ID);
    
    const response = await fetch(apiUrl.toString(), {
      method: 'GET',
      headers: {
        'xi-api-key': ELEVENLABS_API_KEY
      }
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('ElevenLabs API error:', response.status, errorText);
      return res.status(response.status).json({ 
        success: false, 
        message: 'Failed to get signed URL from ElevenLabs' 
      });
    }
    
    const data = await response.json();
    
    res.json({ 
      success: true, 
      signedUrl: data.signed_url 
    });
  } catch (error) {
    console.error('Error getting ElevenLabs signed URL:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Internal server error while getting signed URL' 
    });
  }
}
