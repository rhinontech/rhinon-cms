import React, { useState } from 'react';
import { X } from 'lucide-react';
import './Campaigns.scss';
import {
  trackCampaignClick,
  trackCampaignClose,
} from '@/services/campaign';
import type { Campaign, ButtonElement, CampaignsProps } from '@/types';

/**
 * Phones get a one-line teaser beside the launcher instead of the full card.
 * The card (image included) covered a third of the first screen, often the
 * site's own call to action, which Google counts as an intrusive dialog.
 */
const isPhoneScreen = () =>
  typeof window !== 'undefined' && Boolean(window.matchMedia?.('(max-width: 640px)').matches);

export const Campaigns: React.FC<CampaignsProps & { appId?: string }> = ({
  setIsOpen,
  activeCampaign,
  appId = '',
}) => {
  // The view is counted once, where the campaign is chosen (useCampaignLogic).
  const [expanded, setExpanded] = useState(() => !isPhoneScreen());

  const handleButtonClick = async (btn: ButtonElement) => {
    // Track click
    trackCampaignClick(
      activeCampaign.id,
      btn.id,
      appId,
      btn.url,
      btn.actionType || 'open-url',
    );

    // Perform action based on actionType
    const actionType = btn.actionType || 'open-url';

    if (actionType === 'open-chat') {
      // Opens the chat window (Campaign → chat hand-off).
      setIsOpen(true);
    } else if (actionType === 'open-url') {
      const url = btn.url?.trim();

      if (!url) return;

      // If external link → open in new tab
      if (url.startsWith('http://') || url.startsWith('https://')) {
        window.open(url, '_blank', 'noopener');
      }
      // mailto: / tel: — hand to the browser as-is
      else if (/^(mailto|tel):/i.test(url)) {
        window.location.href = url;
      }
      // If internal route → navigate inside site
      else {
        window.location.href = '/' + url.replace(/^\/+/, ''); // ensures no double slashes
      }
    } else if (actionType === 'phone-call') {
      // Initiate phone call
      window.location.href = `tel:${btn.url}`;
    } else if (actionType === 'send-message') {
      // Open messaging (could be SMS, WhatsApp, etc.)
      // For SMS:
      window.location.href = `sms:${btn.url}`;
      // For WhatsApp, use: window.open(`https://wa.me/${btn.url}`, '_blank');
    } else if (actionType === 'copy-coupon') {
      // Copy coupon code to clipboard
      navigator.clipboard
        .writeText(btn.url)
        .then(() => {
          alert(`Coupon code "${btn.url}" copied to clipboard!`);
        })
        .catch(() => {
          // Fallback for older browsers
          const textArea = document.createElement('textarea');
          textArea.value = btn.url;
          document.body.appendChild(textArea);
          textArea.select();
          document.execCommand('copy');
          document.body.removeChild(textArea);
          alert(`Coupon code "${btn.url}" copied to clipboard!`);
        });
    } else if (actionType === 'open-moment') {
      // Open specific moment/page
      // Assuming moment ID is in btn.url
      window.location.href = `/moments/${btn.url}`;
    } else if (actionType === 'dismiss') {
      // Just close the campaign
      handleClose();
    } else {
      console.warn(`Unknown action type: ${actionType}`);
    }
  };

  const handleClose = async () => {
    // Track close
    trackCampaignClose(activeCampaign.id, appId);

    // Hide the campaign popup
    setIsOpen(false);
  };

  const { content } = activeCampaign;

  if (!expanded) {
    return (
      <div
        className='campaign-card campaign-peek'
        role='button'
        tabIndex={0}
        aria-label={`${content.heading} — show more`}
        onClick={() => setExpanded(true)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setExpanded(true);
          }
        }}
      >
        <button
          type='button'
          className='campaign-peek-close'
          aria-label='Dismiss'
          onClick={(e) => {
            e.stopPropagation();
            handleClose();
          }}
        >
          <X size={14} />
        </button>
        <p className='campaign-peek-text'>{content.heading}</p>
      </div>
    );
  }

  return (
    <>
      {/* Campaign Content */}
      <div className='campaign-card'>
        <div className='campaign-card-inner'>
          {/* Close Button */}
          <button type='button' className='campaign-close-btn' aria-label='Dismiss' onClick={handleClose}>
            <X size={18} />
          </button>

          {/* Image Section */}
          {content.hasImage && content.media && (
            <div className='campaign-image'>
              <img
                src={content.media.src}
                alt={content.media.alt || ''}
                width={300}
                height={160}
                decoding='async'
              />
            </div>
          )}

          {/* Content Section. A <p>, not a heading: Google reads the widget's
              text as part of the host page, and a sitewide <h3> muddles its outline. */}
          <div className='campaign-content'>
            <div className='campaign-text'>
              <p className='campaign-heading'>{content.heading}</p>
              {(content.layout.includes('subheading') || content.subheading) && (
                <p className='campaign-subheading'>{content.subheading}</p>
              )}
            </div>

            {/* Buttons */}
            <div className='campaign-buttons'>
              {content.buttons.map((btn) => (
                <button
                  type='button'
                  key={btn.id}
                  className={`campaign-btn ${btn.style === 'primary'
                    ? 'primary'
                    : btn.style === 'danger'
                      ? 'danger'
                      : 'secondary'
                    }`}
                  onClick={() => handleButtonClick(btn)}
                >
                  {btn.text}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
