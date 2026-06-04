import React, { useEffect, useContext } from 'react';
import { AppContext } from '../contexts/AppContext';

const GoogleAd = () => {
    const { isPremium } = useContext(AppContext);

    useEffect(() => {
        if (isPremium) return;
        try {
            // Push the ad config to the array
            if (window.adsbygoogle) {
                // Ensure it only pushes once per mount
                (window.adsbygoogle = window.adsbygoogle || []).push({});
            }
        } catch (e) {
            console.error('Google Ads initialization error', e);
        }
    }, [isPremium]);

    if (isPremium) return null;

    return (
        <div style={{
            minHeight: '280px', // Prevent Layout Shift
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            margin: '20px 0',
            width: '100%',
            overflow: 'hidden'
        }}>
            <ins className="adsbygoogle"
                 style={{ display: 'block', width: '100%' }}
                 data-ad-client="ca-pub-3694808392279984"
                 data-ad-slot="5395228297"
                 data-ad-format="auto"
                 data-full-width-responsive="true"></ins>
        </div>
    );
};

export default GoogleAd;
