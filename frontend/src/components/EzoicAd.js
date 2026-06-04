import React, { useEffect, useContext } from 'react';
import { AppContext } from '../contexts/AppContext';

const EzoicAd = ({ placementId }) => {
    const { isPremium } = useContext(AppContext);

    useEffect(() => {
        if (isPremium) return;
        try {
            // Check if ezstandalone object is available on window
            if (window.ezstandalone && window.ezstandalone.cmd) {
                window.ezstandalone.cmd.push(() => {
                    // Try to re-init/display the ad correctly in an SPA
                    try {
                        if (window.ezstandalone.showAds) {
                            window.ezstandalone.showAds(placementId);
                        } else if (window.ezstandalone.display) {
                            window.ezstandalone.display();
                        }
                    } catch (err) {
                        console.warn('Ezoic showAds error:', err);
                    }
                });
            }
        } catch (error) {
            console.warn('Ezoic Ad Component Error:', error);
        }
        
        return () => {
            if (isPremium) return;
            // Ezoic SPA Guideline: Clean up the placeholder when the React component unmounts
            // This prevents "unpredictable ad behaviour" and ghost placeholders in memory.
            try {
                if (window.ezstandalone && window.ezstandalone.cmd) {
                    window.ezstandalone.cmd.push(() => {
                        if (window.ezstandalone.destroyPlaceholders) {
                            window.ezstandalone.destroyPlaceholders(placementId);
                        }
                    });
                }
            } catch (err) {
                console.warn('Ezoic Ad Cleanup Error:', err);
            }
        };
    }, [placementId, isPremium]);

    if (isPremium) return null;

    // As per Ezoic docs: DO NOT add any styling to the actual placeholder div.
    return <div id={`ezoic-pub-ad-placeholder-${placementId}`}></div>;
};

export default EzoicAd;
